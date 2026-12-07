-- Reference PostgreSQL Schema for ASUS ROG Strix G16 Configurator
-- Note: SQLAlchemy automatically creates & seeds these tables on first API startup.
-- You can also execute this script directly in psql / Neon / Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS laptops (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(80) UNIQUE NOT NULL,
    name VARCHAR(140) NOT NULL,
    series VARCHAR(80) NOT NULL,
    edition VARCHAR(120) NOT NULL,
    tagline VARCHAR(240) NOT NULL,
    description TEXT NOT NULL,
    base_price INTEGER NOT NULL,
    base_weight_kg DOUBLE PRECISION NOT NULL DEFAULT 2.5,
    battery_wh INTEGER NOT NULL DEFAULT 90,
    image_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS config_options (
    id SERIAL PRIMARY KEY,
    laptop_id INTEGER NOT NULL REFERENCES laptops(id) ON DELETE CASCADE,
    category VARCHAR(32) NOT NULL,
    code VARCHAR(80) UNIQUE NOT NULL,
    label VARCHAR(160) NOT NULL,
    short_label VARCHAR(64) NOT NULL,
    spec_detail VARCHAR(240) NOT NULL,
    price_delta INTEGER NOT NULL DEFAULT 0,
    perf_score INTEGER NOT NULL DEFAULT 50,
    tdp_watts INTEGER NOT NULL DEFAULT 0,
    badge VARCHAR(40),
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    in_stock BOOLEAN NOT NULL DEFAULT TRUE,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_config_options_category ON config_options(category);

CREATE TABLE IF NOT EXISTS saved_builds (
    id SERIAL PRIMARY KEY,
    build_code VARCHAR(24) UNIQUE NOT NULL,
    laptop_id INTEGER NOT NULL REFERENCES laptops(id) ON DELETE CASCADE,
    cpu_code VARCHAR(80) NOT NULL,
    gpu_code VARCHAR(80) NOT NULL,
    ram_code VARCHAR(80) NOT NULL,
    storage_code VARCHAR(80) NOT NULL,
    display_code VARCHAR(80) NOT NULL,
    total_price INTEGER NOT NULL,
    performance_index INTEGER NOT NULL,
    estimated_fps_cyberpunk INTEGER NOT NULL,
    estimated_fps_valorant INTEGER NOT NULL,
    customer_name VARCHAR(120),
    customer_email VARCHAR(160),
    notes VARCHAR(320),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
