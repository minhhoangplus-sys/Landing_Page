# ASUS ROG Strix G16 — Full-Stack Marketing & Interactive Configurator

A full-stack product landing page and live hardware configurator for the **ASUS ROG Strix G16 (Eclipse Gray · Volt Green Edition)** built with:

- **Frontend:** Next.js 15 (App Router, React 19, TypeScript) + Tailwind CSS v4
- **Backend:** Python FastAPI (deployed as a Vercel Serverless Function at `/api/py/*`)
- **Database:** PostgreSQL via SQLAlchemy 2.0 (`psycopg2-binary`), with automatic local SQLite fallback when `DATABASE_URL` is unset

---

## Features

1. **Interactive Hero Showcase** — Uses the ROG Strix G16 product visual with 5 clickable hardware inspection hotspots.
2. **Engineering Architecture Grid** — Tri-Fan Liquid Metal cooling, 240Hz ROG Nebula Display, Translucent WASD + NumberPad, and 90Wh / Thunderbolt 4 I/O.
3. **Interactive Hardware Lab** — Live Aura Sync RGB rear lightbar simulator + working capacitive ROG NumberPad touchpad demo.
4. **Live DB-Backed Configurator** — Configure CPU, GPU, RAM, NVMe Storage, and Display; every change calls `POST /api/py/configure` to compute authoritative pricing, monthly financing, ROG Performance Index, 1440p FPS benchmarks, and thermal headroom.
5. **Save & Load Custom Builds** — Persist builds to PostgreSQL via `POST /api/py/builds` with unique shareable build codes (e.g. `STRIX-A1B2C3`) and reload any saved build in one click.

---

## Project Structure

```text
Website_Intern/
├── api/
│   ├── database.py      # PostgreSQL / SQLAlchemy engine (NullPool on Vercel)
│   ├── models.py        # laptops, config_options, saved_builds ORM tables
│   ├── schemas.py       # Pydantic v2 request/response contracts
│   ├── seed.py          # Idempotent ROG Strix G16 catalog & option seeder
│   └── index.py         # FastAPI app entrypoint (/api/py/*)
├── public/images/
│   └── rog-strix-g16.jpg
├── sql/
│   └── schema.sql       # Reference PostgreSQL DDL
├── src/
│   ├── app/             # Next.js App Router (layout, globals, page)
│   ├── components/      # Navbar, Hero, Engineering, InteractiveLab, Configurator, Specs, Footer
│   └── types/           # TypeScript API types
├── next.config.ts       # Proxies /api/py/* -> http://127.0.0.1:8000 in dev
├── vercel.json          # Routes /api/py/* -> /api/index.py on Vercel
├── requirements.txt     # Python dependencies for local + Vercel Python runtime
└── package.json         # Next.js dependencies
```

---

## Run Locally

### 1. Start the FastAPI Backend (Terminal 1)
```powershell
.\.venv\Scripts\python.exe -m uvicorn api.index:app --reload --port 8000
```
- Swagger API Docs: `http://127.0.0.1:8000/api/py/docs`
- Health Check: `http://127.0.0.1:8000/api/py/health`

*(Optional)* To connect a local or cloud **PostgreSQL** database locally, copy `.env.example` to `.env.local` and set `DATABASE_URL`:
```env
DATABASE_URL=postgresql://user:password@host:5432/dbname?sslmode=require
```
Tables and seed data are created automatically on first request.

### 2. Start the Next.js Frontend (Terminal 2)
```powershell
npm.cmd run dev
```
Open `http://localhost:3000`.

---

## Deploy to Vercel with PostgreSQL

1. **Push this project to a GitHub repository.**
2. **Import the repo in Vercel** (`https://vercel.com/new`):
   - Framework Preset: **Next.js** (auto-detected).
   - `vercel.json` automatically deploys `api/index.py` as a Python Serverless Function and routes `/api/py/*` to FastAPI.
3. **Connect a Managed PostgreSQL Database:**
   - In your Vercel project dashboard, go to **Storage → Create Database → Neon (Serverless Postgres)** or **Supabase**.
   - Connect it to your project so `DATABASE_URL` (or `POSTGRES_URL`) is injected into Environment Variables automatically.
4. **Deploy / Redeploy** — FastAPI will automatically initialize the PostgreSQL tables, seed the ROG Strix G16 catalog, and show `FastAPI · PostgreSQL` in the live navbar badge!
