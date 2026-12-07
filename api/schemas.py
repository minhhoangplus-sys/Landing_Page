from datetime import datetime
from typing import Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field


class ConfigOptionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    category: str
    code: str
    label: str
    short_label: str
    spec_detail: str
    price_delta: int
    perf_score: int
    tdp_watts: int
    badge: Optional[str] = None
    is_default: bool
    in_stock: bool
    sort_order: int


class LaptopOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    slug: str
    name: str
    series: str
    edition: str
    tagline: str
    description: str
    base_price: int
    base_weight_kg: float
    battery_wh: int
    image_url: str


class LaptopCatalogResponse(BaseModel):
    laptop: LaptopOut
    options_by_category: Dict[str, List[ConfigOptionOut]]
    default_selection: Dict[str, str]
    db_engine: str


class ConfigureRequest(BaseModel):
    cpu_code: str = Field(..., min_length=2, max_length=80)
    gpu_code: str = Field(..., min_length=2, max_length=80)
    ram_code: str = Field(..., min_length=2, max_length=80)
    storage_code: str = Field(..., min_length=2, max_length=80)
    display_code: str = Field(..., min_length=2, max_length=80)


class PriceLineItem(BaseModel):
    category: str
    code: str
    label: str
    short_label: str
    price_delta: int


class BenchmarkEstimate(BaseModel):
    cyberpunk_1440p_ultra_fps: int
    valorant_1440p_fps: int
    blender_render_score: int
    total_system_tdp_watts: int
    thermal_tier: str


class ConfigureResponse(BaseModel):
    base_price: int
    upgrades_total: int
    total_price: int
    monthly_estimate_12m: float
    performance_index: int
    benchmarks: BenchmarkEstimate
    line_items: List[PriceLineItem]


class SaveBuildRequest(ConfigureRequest):
    customer_name: Optional[str] = Field(default=None, max_length=120)
    customer_email: Optional[str] = Field(default=None, max_length=160)
    notes: Optional[str] = Field(default=None, max_length=320)


class SavedBuildOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    build_code: str
    cpu_code: str
    gpu_code: str
    ram_code: str
    storage_code: str
    display_code: str
    cpu_label: str
    gpu_label: str
    ram_label: str
    storage_label: str
    display_label: str
    total_price: int
    performance_index: int
    estimated_fps_cyberpunk: int
    estimated_fps_valorant: int
    customer_name: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime


class HealthResponse(BaseModel):
    status: str
    service: str
    db_engine: str
    laptop_count: int
    option_count: int
    saved_build_count: int
