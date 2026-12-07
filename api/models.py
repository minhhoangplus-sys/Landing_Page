from datetime import datetime, timezone
from typing import List, Optional

from sqlalchemy import DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from api.database import Base


class Product(Base):
    """Single-model product catalog table exclusively for ROG Strix G16 (2025) G615JMX-0071C14900HX."""

    __tablename__ = "products"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    sku: Mapped[str] = mapped_column(String(64), unique=True, nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(160), nullable=False)
    year: Mapped[int] = mapped_column(Integer, nullable=False, default=2025)
    edition: Mapped[str] = mapped_column(String(120), nullable=False)
    os: Mapped[str] = mapped_column(String(80), nullable=False)
    cpu: Mapped[str] = mapped_column(String(180), nullable=False)
    gpu: Mapped[str] = mapped_column(String(180), nullable=False)
    gpu_tgp_watts: Mapped[int] = mapped_column(Integer, nullable=False)
    display: Mapped[str] = mapped_column(String(220), nullable=False)
    ram: Mapped[str] = mapped_column(String(160), nullable=False)
    storage: Mapped[str] = mapped_column(String(180), nullable=False)
    cooling: Mapped[str] = mapped_column(String(220), nullable=False)
    audio: Mapped[str] = mapped_column(String(180), nullable=False)
    battery_wh: Mapped[int] = mapped_column(Integer, nullable=False)
    wireless: Mapped[str] = mapped_column(String(160), nullable=False)
    weight_kg: Mapped[float] = mapped_column(Float, nullable=False)
    dimensions_cm: Mapped[str] = mapped_column(String(100), nullable=False)
    image_url: Mapped[str] = mapped_column(String(255), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    benchmarks: Mapped[List["GameBenchmark"]] = relationship(
        "GameBenchmark",
        back_populates="product",
        cascade="all, delete-orphan",
        order_by="GameBenchmark.sort_order",
    )
    inquiries: Mapped[List["ProductInquiry"]] = relationship(
        "ProductInquiry",
        back_populates="product",
        cascade="all, delete-orphan",
    )


class GameBenchmark(Base):
    """Real-world FPS benchmark proof points for G615JMX-0071C14900HX (i9-14900HX + RTX 5060 115W)."""

    __tablename__ = "game_benchmarks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    product_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True
    )
    game_title: Mapped[str] = mapped_column(String(120), nullable=False)
    genre: Mapped[str] = mapped_column(String(60), nullable=False)
    fps_1080p_competitive: Mapped[int] = mapped_column(Integer, nullable=False)
    fps_1600p_ultra_rt: Mapped[int] = mapped_column(Integer, nullable=False)
    settings_1080p: Mapped[str] = mapped_column(String(140), nullable=False)
    settings_1600p: Mapped[str] = mapped_column(String(160), nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)

    product: Mapped["Product"] = relationship("Product", back_populates="benchmarks")


class ProductInquiry(Base):
    """Pre-order reservations & priority stock notifications exclusively for G615JMX-0071C14900HX."""

    __tablename__ = "product_inquiries"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    ticket_code: Mapped[str] = mapped_column(String(24), unique=True, nullable=False, index=True)
    product_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True
    )
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(160), nullable=False)
    use_case: Mapped[str] = mapped_column(String(80), nullable=False)
    notes: Mapped[Optional[str]] = mapped_column(String(360), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    product: Mapped["Product"] = relationship("Product", back_populates="inquiries")
