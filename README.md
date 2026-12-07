# ASUS ROG Strix G16 (2025) `G615JMX-0071C14900HX` — Full-Stack Landing Page

Dedicated marketing showcase for the **ASUS ROG Strix G16 (2025) — Model `G615JMX-0071C14900HX`** structured around the 7-section blueprint in `landing-page-content-structure.docx`.

- **Frontend:** Next.js 15 (App Router, React 19, TypeScript) + Tailwind CSS v4
- **Backend:** Python FastAPI (`/api/py/*`)
- **Database:** PostgreSQL via SQLAlchemy 2.0 (`psycopg2-binary`), with automatic local SQLite fallback when `DATABASE_URL` is unset

---

## Model Exclusivity (`G615JMX-0071C14900HX`)

- **CPU:** Intel® Core™ i9-14900HX (24 Cores / 32 Threads, up to 5.8 GHz, 36MB Cache)
- **GPU:** NVIDIA® GeForce RTX™ 5060 Laptop GPU (8GB GDDR7, 115W Max TGP w/ Dynamic Boost, DLSS 4)
- **Display:** 16" 2.5K WQXGA (2560×1600) 16:10 ROG Nebula Display · 300Hz · 3ms · 500 nits · 100% DCI-P3 · Pantone Validated · AGLR · G-SYNC
- **Storage:** 512GB – 2TB M.2 NVMe™ PCIe® 4.0 SSD (Up to 2TB Max · Dual M.2 Slots)
- **Memory:** Dual-channel DDR5-5600MHz SO-DIMM (2× Upgradeable Slots, up to 64GB)
- **Cooling:** End-to-End Vapor Chamber · Sandwiched Full-Width Rear Heatsink · Tri-Fan · Conductonaut Extreme Liquid Metal
- **Audio:** Dual Smart Amp w/ Dolby Atmos · Hi-Res Audio Certified · Two-Way AI Noise Cancelation
- **Battery:** 90Wh Flight-Safe Li-ion · 0–50% in 30 min · 100W USB-C PD · MUX Switch + NVIDIA Advanced Optimus
- **Ports & Wireless:** 1× Thunderbolt™ 4 (40Gbps), 1× USB-C 3.2 Gen 2 (DP/100W PD), 3× USB-A 3.2 Gen 2, 1× HDMI 2.1 FRL, 1× 2.5G RJ45 LAN, 1× 3.5mm Audio, Wi-Fi 7, Bluetooth® 5.4
- **OS:** Windows 11 Pro

---

## 7-Section Content Architecture

1. **01 Performance & Spec** — Interactive FPS Benchmark Toggle (`1080p Competitive` vs `2.5K Ultra + RT`) backed by PostgreSQL/FastAPI
2. **02 Screen** — Draggable Split-Screen Slider (`60Hz Blur vs. 300Hz Nebula` & `SDR vs. Dolby Vision HDR`)
3. **03 Cooling** — Interactive X-Ray Airflow Cutaway + Acoustic Mode Switcher (`0dB Ambient` / `Silent` / `Performance` / `Turbo 115W`)
4. **04 Audio** — Radiating Sound-Wave Visualizer + Live Web Audio API `Two-Way AI Noise Cancel: OFF vs. ON` Demo
5. **05 Battery** — 3-Stat Power Strip + 280W Desk Brick vs. Pocket 100W USB-C Charger + NVIDIA Advanced Optimus Switcher
6. **06 Software** — Interactive ROG Armoury Crate Control Center (`Performance`, `Fan Curve`, `RGB Sync`)
7. **07 Ports & Connectivity** — Interactive 3-Angle Chassis Diagram (`Left Edge`, `Right Edge`, `Rear Edge`) with clickable port specs
8. **Official Spec Sheet & Priority Reservation** — Single-SKU verification card + FastAPI/PostgreSQL priority reservation form (`POST /api/py/inquiries`)

---

## Run Locally

```powershell
# Terminal 1 — FastAPI Backend
.\.venv\Scripts\python.exe -m uvicorn api.index:app --reload --port 8000

# Terminal 2 — Next.js Frontend
npm.cmd run dev
```

## Deploy to Vercel + PostgreSQL

1. Push to GitHub and import into Vercel.
2. Connect a managed PostgreSQL database (**Neon** or **Supabase**) via Vercel Storage so `DATABASE_URL` is injected automatically.
3. Deploy — `vercel.json` automatically deploys `api/index.py` at `/api/py/*` alongside the Next.js frontend.
