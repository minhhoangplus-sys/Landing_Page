-- PostgreSQL Schema for ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX
-- Tables are created and seeded automatically by SQLAlchemy on first API startup.

CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    sku VARCHAR(64) UNIQUE NOT NULL,
    name VARCHAR(160) NOT NULL,
    year INTEGER NOT NULL DEFAULT 2025,
    edition VARCHAR(120) NOT NULL,
    os VARCHAR(80) NOT NULL,
    cpu VARCHAR(180) NOT NULL,
    gpu VARCHAR(180) NOT NULL,
    gpu_tgp_watts INTEGER NOT NULL,
    display VARCHAR(220) NOT NULL,
    ram VARCHAR(160) NOT NULL,
    storage VARCHAR(180) NOT NULL,
    cooling VARCHAR(220) NOT NULL,
    audio VARCHAR(180) NOT NULL,
    battery_wh INTEGER NOT NULL,
    wireless VARCHAR(160) NOT NULL,
    weight_kg DOUBLE PRECISION NOT NULL,
    dimensions_cm VARCHAR(100) NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    summary TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS game_benchmarks (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    game_title VARCHAR(120) NOT NULL,
    genre VARCHAR(60) NOT NULL,
    fps_1080p_competitive INTEGER NOT NULL,
    fps_1600p_ultra_rt INTEGER NOT NULL,
    settings_1080p VARCHAR(140) NOT NULL,
    settings_1600p VARCHAR(160) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product_inquiries (
    id SERIAL PRIMARY KEY,
    ticket_code VARCHAR(24) UNIQUE NOT NULL,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    use_case VARCHAR(80) NOT NULL,
    notes VARCHAR(360),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
