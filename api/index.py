import secrets
import threading
from typing import List

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from api.database import Base, DB_ENGINE_KIND, SessionLocal, engine, get_db
from api.models import GameBenchmark, Product, ProductInquiry
from api.schemas import (
    GameBenchmarkOut,
    HealthResponse,
    InquiryCreateRequest,
    InquiryOut,
    ProductDetailResponse,
    ProductOut,
)
from api.seed import TARGET_SKU, seed_database

app = FastAPI(
    title="ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX API",
    version="2.0.0",
    description=(
        "FastAPI + PostgreSQL backend dedicated exclusively to the "
        "ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX product showcase."
    ),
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


def ensure_initialized() -> None:
    """Thread-safe idempotent schema creation & seeding for local and Vercel serverless."""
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


@app.get("/api/py/health", response_model=HealthResponse)
def health_check(db: Session = Depends(_db_ready)) -> HealthResponse:
    return HealthResponse(
        status="ok",
        service="rog-strix-g16-2025-g615jmx-api",
        sku=TARGET_SKU,
        db_engine=DB_ENGINE_KIND,
        benchmark_count=db.query(GameBenchmark).count(),
        reservation_count=db.query(ProductInquiry).count(),
    )


@app.get("/api/py/product", response_model=ProductDetailResponse)
def get_product(db: Session = Depends(_db_ready)) -> ProductDetailResponse:
    product = db.query(Product).filter(Product.sku == TARGET_SKU).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Model {TARGET_SKU} not found.")

    reservation_count = (
        db.query(ProductInquiry)
        .filter(ProductInquiry.product_id == product.id)
        .count()
    )

    return ProductDetailResponse(
        product=ProductOut.model_validate(product),
        benchmarks=[
            GameBenchmarkOut.model_validate(b)
            for b in sorted(product.benchmarks, key=lambda x: x.sort_order)
        ],
        reservation_count=reservation_count,
        db_engine=DB_ENGINE_KIND,
    )


@app.get("/api/py/benchmarks", response_model=List[GameBenchmarkOut])
def get_benchmarks(db: Session = Depends(_db_ready)) -> List[GameBenchmarkOut]:
    product = db.query(Product).filter(Product.sku == TARGET_SKU).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Model {TARGET_SKU} not found.")
    return [
        GameBenchmarkOut.model_validate(b)
        for b in sorted(product.benchmarks, key=lambda x: x.sort_order)
    ]


@app.post(
    "/api/py/inquiries",
    response_model=InquiryOut,
    status_code=status.HTTP_201_CREATED,
)
def create_inquiry(
    payload: InquiryCreateRequest, db: Session = Depends(_db_ready)
) -> InquiryOut:
    product = db.query(Product).filter(Product.sku == TARGET_SKU).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Model {TARGET_SKU} not found.")

    ticket_code = f"G615-{secrets.token_hex(3).upper()}"
    record = ProductInquiry(
        ticket_code=ticket_code,
        product_id=product.id,
        full_name=payload.full_name.strip(),
        email=payload.email.strip(),
        use_case=payload.use_case.strip(),
        notes=(payload.notes or "").strip() or None,
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    return InquiryOut(
        id=record.id,
        ticket_code=record.ticket_code,
        sku=product.sku,
        full_name=record.full_name,
        use_case=record.use_case,
        notes=record.notes,
        created_at=record.created_at,
    )


@app.get("/api/py/inquiries", response_model=List[InquiryOut])
def list_recent_inquiries(
    limit: int = 5, db: Session = Depends(_db_ready)
) -> List[InquiryOut]:
    safe_limit = max(1, min(limit, 20))
    rows = (
        db.query(ProductInquiry)
        .order_by(ProductInquiry.created_at.desc())
        .limit(safe_limit)
        .all()
    )
    return [
        InquiryOut(
            id=r.id,
            ticket_code=r.ticket_code,
            sku=TARGET_SKU,
            full_name=r.full_name,
            use_case=r.use_case,
            notes=r.notes,
            created_at=r.created_at,
        )
        for r in rows
    ]
