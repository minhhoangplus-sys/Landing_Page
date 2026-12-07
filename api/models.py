from datetime import datetime, timezone
from typing import List, Optional

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from api.database import Base


class Laptop(Base):
    __tablename__ = "laptops"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True, nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(140), nullable=False)
    series: Mapped[str] = mapped_column(String(80), nullable=False)
    edition: Mapped[str] = mapped_column(String(120), nullable=False)
    tagline: Mapped[str] = mapped_column(String(240), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    base_price: Mapped[int] = mapped_column(Integer, nullable=False)
    base_weight_kg: Mapped[float] = mapped_column(Float, nullable=False, default=2.5)
    battery_wh: Mapped[int] = mapped_column(Integer, nullable=False, default=90)
    image_url: Mapped[str] = mapped_column(String(255), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    options: Mapped[List["ConfigOption"]] = relationship(
        "ConfigOption",
        back_populates="laptop",
        cascade="all, delete-orphan",
        order_by="ConfigOption.sort_order",
    )
    saved_builds: Mapped[List["SavedBuild"]] = relationship(
        "SavedBuild",
        back_populates="laptop",
        cascade="all, delete-orphan",
    )


class ConfigOption(Base):
    __tablename__ = "config_options"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    laptop_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("laptops.id", ondelete="CASCADE"), nullable=False, index=True
    )
    category: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    code: Mapped[str] = mapped_column(String(80), unique=True, nullable=False, index=True)
    label: Mapped[str] = mapped_column(String(160), nullable=False)
    short_label: Mapped[str] = mapped_column(String(64), nullable=False)
    spec_detail: Mapped[str] = mapped_column(String(240), nullable=False)
    price_delta: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    perf_score: Mapped[int] = mapped_column(Integer, nullable=False, default=50)
    tdp_watts: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    badge: Mapped[Optional[str]] = mapped_column(String(40), nullable=True)
    is_default: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    in_stock: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)

    laptop: Mapped["Laptop"] = relationship("Laptop", back_populates="options")


class SavedBuild(Base):
    __tablename__ = "saved_builds"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    build_code: Mapped[str] = mapped_column(String(24), unique=True, nullable=False, index=True)
    laptop_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("laptops.id", ondelete="CASCADE"), nullable=False, index=True
    )
    cpu_code: Mapped[str] = mapped_column(String(80), nullable=False)
    gpu_code: Mapped[str] = mapped_column(String(80), nullable=False)
    ram_code: Mapped[str] = mapped_column(String(80), nullable=False)
    storage_code: Mapped[str] = mapped_column(String(80), nullable=False)
    display_code: Mapped[str] = mapped_column(String(80), nullable=False)
    total_price: Mapped[int] = mapped_column(Integer, nullable=False)
    performance_index: Mapped[int] = mapped_column(Integer, nullable=False)
    estimated_fps_cyberpunk: Mapped[int] = mapped_column(Integer, nullable=False)
    estimated_fps_valorant: Mapped[int] = mapped_column(Integer, nullable=False)
    customer_name: Mapped[Optional[str]] = mapped_column(String(120), nullable=True)
    customer_email: Mapped[Optional[str]] = mapped_column(String(160), nullable=True)
    notes: Mapped[Optional[str]] = mapped_column(String(320), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    laptop: Mapped["Laptop"] = relationship("Laptop", back_populates="saved_builds")
