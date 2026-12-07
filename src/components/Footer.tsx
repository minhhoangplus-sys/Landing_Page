import { ArrowUpRight, Cpu, Terminal } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050608] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="rog-clip-sm flex h-8 w-8 items-center justify-center bg-[#ff004c]">
                <Cpu className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-base font-extrabold tracking-[0.18em] text-white">
                ROG STRIX <span className="text-[#ff004c]">G16</span>
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-400">
              Interactive product showcase & live hardware configurator built with Next.js,
              Tailwind CSS, Python FastAPI, and PostgreSQL — engineered for Vercel deployment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <a
              href="/api/py/docs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-zinc-300 transition hover:border-[#00e5ff]/60 hover:text-[#00e5ff]"
            >
              <Terminal className="h-3.5 w-3.5" />
              FastAPI Docs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/api/py/health"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-zinc-300 transition hover:border-[#a3ff12]/60 hover:text-[#a3ff12]"
            >
              API Health JSON
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row">
          <span>ASUS ROG Strix G16 Showcase · Eclipse Gray & Volt Green Edition</span>
          <span>Full-Stack Demo: Next.js + FastAPI + PostgreSQL</span>
        </div>
      </div>
    </footer>
  );
}
