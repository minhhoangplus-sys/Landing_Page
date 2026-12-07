import secrets
import threading
from typing import Dict, List

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from api.database import Base, DB_ENGINE_KIND, SessionLocal, engine, get_db
from api.models import ConfigOption, Laptop, SavedBuild
from api.schemas import (
    BenchmarkEstimate,
    ConfigOptionOut,
    ConfigureRequest,
    ConfigureResponse,
    HealthResponse,
    LaptopCatalogResponse,
    LaptopOut,
    PriceLineItem,
    SaveBuildRequest,
    SavedBuildOut,
)
from api.seed import LAPTOP_SLUG, seed_database

app = FastAPI(
    title="ASUS ROG Strix G16 API",
    version="1.0.0",
    description="FastAPI + PostgreSQL backend powering the ASUS ROG Strix G16 interactive configurator.",
    docs_url="/api/py/docs",
    openapi_url="/api/py/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_init_lock = threading.Lock()
_initialized = False

REQUIRED_CATEGORIES = ("cpu", "gpu", "ram", "storage", "display")


def ensure_initialized() -> None:
    """Thread-safe idempotent schema creation & seeding (works locally and on Vercel serverless)."""
    global _initialized
    if _initialized:
        return
    with _init_lock:
        if _initialized:
            return
        Base.metadata.create_all(bind=engine)
        db = SessionLocal()
        try:
            seed_database(db)
            _initialized = True
        finally:
            db.close()


def _db_ready(db: Session = Depends(get_db)) -> Session:
    ensure_initialized()
    return db


def _compute_configuration(
    db: Session, payload: ConfigureRequest
) -> tuple[Laptop, Dict[str, ConfigOption], ConfigureResponse]:
    laptop = db.query(Laptop).filter(Laptop.slug == LAPTOP_SLUG).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop catalog record not found.")

    requested_codes = {
        "cpu": payload.cpu_code,
        "gpu": payload.gpu_code,
        "ram": payload.ram_code,
        "storage": payload.storage_code,
        "display": payload.display_code,
    }

    rows = (
        db.query(ConfigOption)
        .filter(
            ConfigOption.laptop_id == laptop.id,
            ConfigOption.code.in_(list(requested_codes.values())),
        )
        .all()
    )
    by_code = {row.code: row for row in rows}

    selected: Dict[str, ConfigOption] = {}
    for category, code in requested_codes.items():
        option = by_code.get(code)
        if not option or option.category != category:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid {category} option code: '{code}'",
            )
        selected[category] = option

    upgrades_total = sum(opt.price_delta for opt in selected.values())
    total_price = laptop.base_price + upgrades_total
    monthly_estimate = round(total_price / 12.0, 2)

    # Weighted performance index (GPU 42%, CPU 30%, RAM 13%, Display 8%, Storage 7%)
    perf_index = round(
        selected["gpu"].perf_score * 0.42
        + selected["cpu"].perf_score * 0.30
        + selected["ram"].perf_score * 0.13
        + selected["display"].perf_score * 0.08
        + selected["storage"].perf_score * 0.07
    )

    gpu_fps_base = {
        "gpu-rtx-4060": (86, 355, 2950),
        "gpu-rtx-4070": (112, 415, 3780),
        "gpu-rtx-4080": (158, 495, 5620),
    }.get(selected["gpu"].code, (95, 380, 3200))

    cpu_mult = {
        "cpu-i7-13650hx": 0.96,
        "cpu-i9-14900hx": 1.04,
        "cpu-ultra9-275hx": 1.08,
    }.get(selected["cpu"].code, 1.0)

    ram_bonus = 4 if selected["ram"].code != "ram-16gb-ddr5" else 0
    cyberpunk_fps = round(gpu_fps_base[0] * (0.65 + 0.35 * cpu_mult)) + ram_bonus
    valorant_fps = round(gpu_fps_base[1] * cpu_mult)
    blender_score = round(gpu_fps_base[2] * (0.7 + 0.3 * cpu_mult))

    total_tdp = selected["cpu"].tdp_watts + selected["gpu"].tdp_watts
    if total_tdp >= 230:
        thermal_tier = "Tri-Fan + Conductonaut Extreme · Turbo 240W Headroom"
    elif total_tdp >= 200:
        thermal_tier = "Tri-Fan Full-Width Heatsink · Optimal Sustained Boost"
    else:
        thermal_tier = "Tri-Fan Whisper-Balanced · Ultra-Cool Operation"

    line_items = [
        PriceLineItem(
            category=cat,
            code=selected[cat].code,
            label=selected[cat].label,
            short_label=selected[cat].short_label,
            price_delta=selected[cat].price_delta,
        )
        for cat in REQUIRED_CATEGORIES
    ]

    result = ConfigureResponse(
        base_price=laptop.base_price,
        upgrades_total=upgrades_total,
        total_price=total_price,
        monthly_estimate_12m=monthly_estimate,
        performance_index=perf_index,
        benchmarks=BenchmarkEstimate(
            cyberpunk_1440p_ultra_fps=cyberpunk_fps,
            valorant_1440p_fps=valorant_fps,
            blender_render_score=blender_score,
            total_system_tdp_watts=total_tdp,
            thermal_tier=thermal_tier,
        ),
        line_items=line_items,
    )
    return laptop, selected, result


def _hydrate_build(build: SavedBuild, label_map: Dict[str, str]) -> SavedBuildOut:
    return SavedBuildOut(
        id=build.id,
        build_code=build.build_code,
        cpu_code=build.cpu_code,
        gpu_code=build.gpu_code,
        ram_code=build.ram_code,
        storage_code=build.storage_code,
        display_code=build.display_code,
        cpu_label=label_map.get(build.cpu_code, build.cpu_code),
        gpu_label=label_map.get(build.gpu_code, build.gpu_code),
        ram_label=label_map.get(build.ram_code, build.ram_code),
        storage_label=label_map.get(build.storage_code, build.storage_code),
        display_label=label_map.get(build.display_code, build.display_code),
        total_price=build.total_price,
        performance_index=build.performance_index,
        estimated_fps_cyberpunk=build.estimated_fps_cyberpunk,
        estimated_fps_valorant=build.estimated_fps_valorant,
        customer_name=build.customer_name,
        notes=build.notes,
        created_at=build.created_at,
    )


@app.get("/api/py/health", response_model=HealthResponse)
def health_check(db: Session = Depends(_db_ready)) -> HealthResponse:
    return HealthResponse(
        status="ok",
        service="rog-strix-g16-fastapi",
        db_engine=DB_ENGINE_KIND,
        laptop_count=db.query(Laptop).count(),
        option_count=db.query(ConfigOption).count(),
        saved_build_count=db.query(SavedBuild).count(),
    )


@app.get("/api/py/laptop", response_model=LaptopCatalogResponse)
def get_laptop_catalog(db: Session = Depends(_db_ready)) -> LaptopCatalogResponse:
    laptop = db.query(Laptop).filter(Laptop.slug == LAPTOP_SLUG).first()
    if not laptop:
        raise HTTPException(status_code=404, detail="Laptop not found.")

    grouped: Dict[str, List[ConfigOptionOut]] = {cat: [] for cat in REQUIRED_CATEGORIES}
    default_selection: Dict[str, str] = {}

    for opt in sorted(laptop.options, key=lambda o: o.sort_order):
        if opt.category in grouped:
            grouped[opt.category].append(ConfigOptionOut.model_validate(opt))
            if opt.is_default or opt.category not in default_selection:
                default_selection[opt.category] = opt.code

    return LaptopCatalogResponse(
        laptop=LaptopOut.model_validate(laptop),
        options_by_category=grouped,
        default_selection=default_selection,
        db_engine=DB_ENGINE_KIND,
    )


@app.post("/api/py/configure", response_model=ConfigureResponse)
def calculate_configuration(
    payload: ConfigureRequest, db: Session = Depends(_db_ready)
) -> ConfigureResponse:
    _, _, result = _compute_configuration(db, payload)
    return result


@app.post(
    "/api/py/builds",
    response_model=SavedBuildOut,
    status_code=status.HTTP_201_CREATED,
)
def save_custom_build(
    payload: SaveBuildRequest, db: Session = Depends(_db_ready)
) -> SavedBuildOut:
    laptop, selected, result = _compute_configuration(db, payload)
    build_code = f"STRIX-{secrets.token_hex(3).upper()}"

    record = SavedBuild(
        build_code=build_code,
        laptop_id=laptop.id,
        cpu_code=selected["cpu"].code,
        gpu_code=selected["gpu"].code,
        ram_code=selected["ram"].code,
        storage_code=selected["storage"].code,
        display_code=selected["display"].code,
        total_price=result.total_price,
        performance_index=result.performance_index,
        estimated_fps_cyberpunk=result.benchmarks.cyberpunk_1440p_ultra_fps,
        estimated_fps_valorant=result.benchmarks.valorant_1440p_fps,
        customer_name=(payload.customer_name or "").strip() or "Anonymous Gamer",
        customer_email=(payload.customer_email or "").strip() or None,
        notes=(payload.notes or "").strip() or None,
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    label_map = {opt.code: opt.short_label for opt in selected.values()}
    return _hydrate_build(record, label_map)


@app.get("/api/py/builds", response_model=List[SavedBuildOut])
def list_saved_builds(
    limit: int = 6, db: Session = Depends(_db_ready)
) -> List[SavedBuildOut]:
    safe_limit = max(1, min(limit, 20))
    builds = (
        db.query(SavedBuild)
        .order_by(SavedBuild.created_at.desc())
        .limit(safe_limit)
        .all()
    )
    all_opts = db.query(ConfigOption.code, ConfigOption.short_label).all()
    label_map = {code: short_label for code, short_label in all_opts}
    return [_hydrate_build(b, label_map) for b in builds]


@app.get("/api/py/builds/{build_code}", response_model=SavedBuildOut)
def get_saved_build(
    build_code: str, db: Session = Depends(_db_ready)
) -> SavedBuildOut:
    build = (
        db.query(SavedBuild)
        .filter(SavedBuild.build_code == build_code.strip().upper())
        .first()
    )
    if not build:
        raise HTTPException(status_code=404, detail="Saved build code not found.")
    all_opts = db.query(ConfigOption.code, ConfigOption.short_label).all()
    label_map = {code: short_label for code, short_label in all_opts}
    return _hydrate_build(build, label_map)
