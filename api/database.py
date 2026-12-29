import os
from pathlib import Path
from typing import Generator

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker
from sqlalchemy.pool import NullPool

# Load .env.local then .env if present (local development)
_ROOT = Path(__file__).resolve().parent.parent
load_dotenv(_ROOT / ".env.local", override=False)
load_dotenv(_ROOT / ".env", override=False)


def _resolve_database_url() -> tuple[str, str]:
    """
    Resolve the SQLAlchemy database URL.
    - Checks standard names (DATABASE_URL, POSTGRES_URL, POSTGRES_PRISMA_URL)
      as well as prefixed Vercel Marketplace / Neon names (e.g. LANDING_DATABASE_URL, *_DATABASE_URL).
    - Falls back to a local SQLite database for zero-config local preview if no Postgres URL is provided.
    """
    candidate_keys = [
        "DATABASE_URL",
        "POSTGRES_URL",
        "POSTGRES_PRISMA_URL",
        "LANDING_DATABASE_URL",
        "LANDING_POSTGRES_URL",
    ]

    raw_url = ""
    for key in candidate_keys:
        val = (os.getenv(key) or "").strip()
        if val:
            raw_url = val
            break

    # Fallback: detect any custom-prefixed Vercel/Neon Postgres URL (e.g. MYAPP_DATABASE_URL)
    if not raw_url:
        for key, val in sorted(os.environ.items()):
            upper = key.upper()
            cleaned = (val or "").strip()
            if (
                (upper.endswith("_DATABASE_URL") or upper.endswith("_POSTGRES_URL"))
                and not upper.endswith("_UNPOOLED")
                and not upper.endswith("_NO_SSL")
                and (cleaned.startswith("postgres://") or cleaned.startswith("postgresql://"))
            ):
                raw_url = cleaned
                break

    if raw_url:
        if raw_url.startswith("postgres://"):
            normalized = raw_url.replace("postgres://", "postgresql+psycopg2://", 1)
        elif raw_url.startswith("postgresql://"):
            normalized = raw_url.replace("postgresql://", "postgresql+psycopg2://", 1)
        else:
            normalized = raw_url
        kind = "postgresql" if "postgres" in normalized else "custom"
        return normalized, kind

    # Local fallback so `uvicorn` works immediately before Postgres is provisioned
    sqlite_path = (
        Path("/tmp/rog_strix_g16.db")
        if os.getenv("VERCEL")
        else _ROOT / "local_dev.db"
    )
    return f"sqlite:///{sqlite_path.as_posix()}", "sqlite"


DATABASE_URL, DB_ENGINE_KIND = _resolve_database_url()

_engine_kwargs: dict = {}
if DATABASE_URL.startswith("sqlite"):
    _engine_kwargs["connect_args"] = {"check_same_thread": False}
else:
    if os.getenv("VERCEL"):
        # Stateless serverless functions on Vercel should not hold idle pooled sockets
        _engine_kwargs["poolclass"] = NullPool
    else:
        _engine_kwargs["pool_pre_ping"] = True
        _engine_kwargs["pool_size"] = 5
        _engine_kwargs["max_overflow"] = 10

engine = create_engine(DATABASE_URL, **_engine_kwargs)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
