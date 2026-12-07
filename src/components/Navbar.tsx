"use client";

import { Cpu, Database, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  dbEngine: string | null;
  startingPrice?: number;
}

const NAV_LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#engineering", label: "Engineering" },
  { href: "#lab", label: "Interactive Lab" },
  { href: "#configurator", label: "Configure" },
  { href: "#specs", label: "Specs" },
];

export default function Navbar({ dbEngine, startingPrice = 1399 }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#07080b]/80 backdrop-blur-xl">
      <div className="aura-rgb-bar h-[2px] w-full opacity-90" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#overview" className="group flex items-center gap-3">
          <div className="rog-clip-sm flex h-9 w-9 items-center justify-center bg-gradient-to-br from-[#ff004c] via-[#b4005e] to-[#7c3aed] shadow-[0_0_20px_rgba(255,0,76,0.45)] transition-transform group-hover:scale-105">
            <Cpu className="h-4 w-4 text-white" />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-sm font-extrabold tracking-[0.18em] text-white">
              ROG STRIX <span className="text-[#ff004c]">G16</span>
            </span>
            <span className="font-mono block text-[10px] tracking-[0.14em] text-zinc-400">
              REPUBLIC OF GAMERS
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] text-zinc-300 transition-colors hover:text-[#a3ff12]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Status + CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          {dbEngine && (
            <div
              title="Live backend connection status"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300 xl:flex"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a3ff12] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#a3ff12]" />
              </span>
              <Database className="h-3 w-3 shrink-0 text-[#00e5ff]" />
              <span>
                FastAPI · {dbEngine === "postgresql" ? "PostgreSQL" : "SQLite Dev"}
              </span>
            </div>
          )}

          <a
            href="#configurator"
            className="rog-clip-sm whitespace-nowrap bg-[#ff004c] px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(255,0,76,0.4)] transition hover:bg-[#ff1f62] hover:shadow-[0_0_32px_rgba(255,0,76,0.65)]"
          >
            Configure · ${startingPrice.toLocaleString("en-US")}+
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-zinc-300 hover:bg-white/5 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0d1016]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 hover:bg-white/5 hover:text-[#a3ff12]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#configurator"
              onClick={() => setMobileOpen(false)}
              className="rog-clip-sm mt-2 bg-[#ff004c] px-4 py-2.5 text-center font-display text-xs font-bold uppercase tracking-[0.14em] text-white"
            >
              Configure Yours · ${startingPrice.toLocaleString("en-US")}+
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
