export interface GameBenchmark {
  id: number;
  game_title: string;
  genre: string;
  fps_1080p_competitive: number;
  fps_1600p_ultra_rt: number;
  settings_1080p: string;
  settings_1600p: string;
}

export interface ProductSpec {
  id: number;
  sku: string;
  name: string;
  year: number;
  edition: string;
  os: string;
  cpu: string;
  gpu: string;
  gpu_tgp_watts: number;
  display: string;
  ram: string;
  storage: string;
  cooling: string;
  audio: string;
  battery_wh: number;
  wireless: string;
  weight_kg: number;
  dimensions_cm: string;
  image_url: string;
  summary: string;
}

export interface ProductDetailResponse {
  product: ProductSpec;
  benchmarks: GameBenchmark[];
  reservation_count: number;
  db_engine: string;
}

export interface ProductInquiry {
  id: number;
  ticket_code: string;
  sku: string;
  full_name: string;
  use_case: string;
  notes: string | null;
  created_at: string;
}
