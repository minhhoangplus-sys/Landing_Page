from sqlalchemy.orm import Session

from api.models import GameBenchmark, Product, ProductInquiry

TARGET_SKU = "G615JMX-0071C14900HX"


def seed_database(db: Session) -> None:
    """Idempotently seed ONLY the ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX."""
    existing = db.query(Product).filter(Product.sku == TARGET_SKU).first()
    if existing:
        return

    product = Product(
        sku=TARGET_SKU,
        name="ASUS ROG Strix G16 (2025)",
        year=2025,
        edition="Eclipse Gray · Volt Green Accent",
        os="Windows 11 Pro",
        cpu="Intel® Core™ i9-14900HX (24 Cores / 32 Threads, up to 5.8 GHz, 36MB Cache)",
        gpu="NVIDIA® GeForce RTX™ 5060 Laptop GPU (8GB GDDR7, 115W Max TGP w/ Dynamic Boost, DLSS 4)",
        gpu_tgp_watts=115,
        display='16" 2.5K WQXGA (2560×1600) 16:10 ROG Nebula Display · 300Hz · 3ms · 500 nits · 100% DCI-P3 · AGLR · G-SYNC',
        ram="DDR5-5600MHz SO-DIMM (2× Dual-Channel Upgradeable Slots, up to 64GB)",
        storage="512GB – 2TB M.2 NVMe™ PCIe® 4.0 SSD (Up to 2TB Max · Dual M.2 Slots)",
        cooling="End-to-End Vapor Chamber · Sandwiched Full-Width Rear Heatsink · Tri-Fan Tech · Conductonaut Extreme Liquid Metal",
        audio="Dual Smart Amp Speakers w/ Dolby Atmos · Hi-Res Audio Certified · Two-Way AI Noise Cancelation",
        battery_wh=90,
        wireless="Wi-Fi 7 (802.11be) Tri-Band 2×2 · Bluetooth® 5.4 · 2.5G RJ45 LAN",
        weight_kg=2.65,
        dimensions_cm="35.4 × 26.8 × 2.28 ~ 3.08 cm",
        image_url="/images/rog-strix-g16.jpg",
        summary=(
            "The ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX unites a 24-core Intel Core i9-14900HX, "
            "a full-wattage 115W NVIDIA GeForce RTX 5060 Laptop GPU with Blackwell DLSS 4 Multi Frame Generation, "
            "a blazing 300Hz 2.5K ROG Nebula Display, 512GB to 2TB PCIe 4.0 NVMe storage, and End-to-End Vapor Chamber "
            "liquid metal cooling inside a battle-ready 2025 G615 chassis."
        ),
    )
    db.add(product)
    db.flush()

    # Realistic hardware-grounded benchmarks for i9-14900HX + RTX 5060 Laptop GPU (115W TGP, GDDR7, DLSS 4)
    benchmarks = [
        GameBenchmark(
            product_id=product.id,
            game_title="Valorant",
            genre="Competitive Esports",
            fps_1080p_competitive=465,
            fps_1600p_ultra_rt=345,
            settings_1080p="1920×1200 · Competitive Low · Reflex On",
            settings_1600p="2560×1600 (2.5K) · High · Reflex On",
            sort_order=1,
        ),
        GameBenchmark(
            product_id=product.id,
            game_title="Counter-Strike 2",
            genre="Tactical FPS",
            fps_1080p_competitive=335,
            fps_1600p_ultra_rt=228,
            settings_1080p="1920×1200 · Competitive Medium · Reflex On",
            settings_1600p="2560×1600 (2.5K) · Very High · Native",
            sort_order=2,
        ),
        GameBenchmark(
            product_id=product.id,
            game_title="Cyberpunk 2077",
            genre="AAA Ray Tracing",
            fps_1080p_competitive=168,
            fps_1600p_ultra_rt=118,
            settings_1080p="1920×1200 · High · DLSS 4 Balanced + Frame Gen",
            settings_1600p="2560×1600 (2.5K) · Ultra + RT · DLSS 4 MFG",
            sort_order=3,
        ),
        GameBenchmark(
            product_id=product.id,
            game_title="Black Myth: Wukong",
            genre="Unreal Engine 5 AAA",
            fps_1080p_competitive=142,
            fps_1600p_ultra_rt=96,
            settings_1080p="1920×1200 · High · DLSS Quality + Frame Gen",
            settings_1600p="2560×1600 (2.5K) · Very High + RT · DLSS 4 MFG",
            sort_order=4,
        ),
    ]
    db.add_all(benchmarks)

    # Seed initial reservation interest entries
    sample_inquiries = [
        ProductInquiry(
            ticket_code="G615-ESPORT",
            product_id=product.id,
            full_name="Minh Tuan",
            email="minhtuan@example.com",
            use_case="300Hz Competitive Esports",
            notes="Waiting for local stock alert for G615JMX-0071C14900HX.",
        ),
        ProductInquiry(
            ticket_code="G615-STUDIO",
            product_id=product.id,
            full_name="Linh Nguyen",
            email="linh.creator@example.com",
            use_case="3D Rendering & 4K Editing",
            notes="Interested in the 2TB max SSD option + 2.5K 100% DCI-P3 Nebula panel.",
        ),
    ]
    db.add_all(sample_inquiries)
    db.commit()
