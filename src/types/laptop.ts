export type ConfigCategory = "cpu" | "gpu" | "ram" | "storage" | "display";

export interface ConfigOption {
  id: number;
  category: ConfigCategory;
  code: string;
  label: string;
  short_label: string;
  spec_detail: string;
  price_delta: number;
  perf_score: number;
  tdp_watts: number;
  badge: string | null;
  is_default: boolean;
  in_stock: boolean;
  sort_order: number;
}

export interface LaptopInfo {
  id: number;
  slug: string;
  name: string;
  series: string;
  edition: string;
  tagline: string;
  description: string;
  base_price: number;
  base_weight_kg: number;
  battery_wh: number;
  image_url: string;
}

export interface LaptopCatalogResponse {
  laptop: LaptopInfo;
  options_by_category: Record<ConfigCategory, ConfigOption[]>;
  default_selection: Record<ConfigCategory, string>;
  db_engine: string;
}

export interface ConfigSelection {
  cpu_code: string;
  gpu_code: string;
  ram_code: string;
  storage_code: string;
  display_code: string;
}

export interface PriceLineItem {
  category: ConfigCategory;
  code: string;
  label: string;
  short_label: string;
  price_delta: number;
}

export interface BenchmarkEstimate {
  cyberpunk_1440p_ultra_fps: number;
  valorant_1440p_fps: number;
  blender_render_score: number;
  total_system_tdp_watts: number;
  thermal_tier: string;
}

export interface ConfigureResponse {
  base_price: number;
  upgrades_total: number;
  total_price: number;
  monthly_estimate_12m: number;
  performance_index: number;
  benchmarks: BenchmarkEstimate;
  line_items: PriceLineItem[];
}

export interface SavedBuild {
  id: number;
  build_code: string;
  cpu_code: string;
  gpu_code: string;
  ram_code: string;
  storage_code: string;
  display_code: string;
  cpu_label: string;
  gpu_label: string;
  ram_label: string;
  storage_label: string;
  display_label: string;
  total_price: number;
  performance_index: number;
  estimated_fps_cyberpunk: number;
  estimated_fps_valorant: number;
  customer_name: string | null;
  notes: string | null;
  created_at: string;
}

export interface HealthResponse {
  status: string;
  service: string;
  db_engine: string;
  laptop_count: number;
  option_count: number;
  saved_build_count: number;
}
