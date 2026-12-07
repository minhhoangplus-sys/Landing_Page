from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, Field


class GameBenchmarkOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    game_title: str
    genre: str
    fps_1080p_competitive: int
    fps_1600p_ultra_rt: int
    settings_1080p: str
    settings_1600p: str


class ProductOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    sku: str
    name: str
    year: int
    edition: str
    os: str
    cpu: str
    gpu: str
    gpu_tgp_watts: int
    display: str
    ram: str
    storage: str
    cooling: str
    audio: str
    battery_wh: int
    wireless: str
    weight_kg: float
    dimensions_cm: str
    image_url: str
    summary: str


class ProductDetailResponse(BaseModel):
    product: ProductOut
    benchmarks: List[GameBenchmarkOut]
    reservation_count: int
    db_engine: str


class InquiryCreateRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: str = Field(..., min_length=5, max_length=160)
    use_case: str = Field(default="Competitive Esports", min_length=2, max_length=80)
    notes: Optional[str] = Field(default=None, max_length=360)


class InquiryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    ticket_code: str
    sku: str
    full_name: str
    use_case: str
    notes: Optional[str] = None
    created_at: datetime


class HealthResponse(BaseModel):
    status: str
    service: str
    sku: str
    db_engine: str
    benchmark_count: int
    reservation_count: int
