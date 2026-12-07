import { ArrowUpRight, Cpu, Terminal } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0C10] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="rog-clip-sm flex h-8 w-8 items-center justify-center bg-[#FF004C]">
                <Cpu className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-sm font-black tracking-[0.16em] text-white">
                ASUS ROG STRIX G16 <span className="text-[#FF004C]">(2025)</span>
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              Dedicated showcase for model <strong className="text-zinc-200">G615JMX-0071C14900HX</strong> ·
              Next.js 15 · Python FastAPI · PostgreSQL
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <a
              href="/api/py/docs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-zinc-300 transition hover:border-[#FF004C]/60 hover:text-white"
            >
              <Terminal className="h-3.5 w-3.5 text-[#FF004C]" />
              FastAPI Swagger
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/api/py/product"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-zinc-300 transition hover:border-[#FF004C]/60 hover:text-white"
            >
              Product JSON
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 font-mono text-[11px] text-zinc-500 sm:flex-row">
          <span>ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX Product Landing Page</span>
          <span>7-Section Architecture · Ready for Vercel + PostgreSQL</span>
        </div>
      </div>
    </footer>
  );
}
