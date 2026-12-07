"use client";

import { Cpu, Database, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  dbEngine: string | null;
}

const SECTION_LINKS = [
  { href: "#performance", num: "01", label: "Performance" },
  { href: "#screen", num: "02", label: "Screen" },
  { href: "#cooling", num: "03", label: "Cooling" },
  { href: "#audio", num: "04", label: "Audio" },
  { href: "#battery", num: "05", label: "Battery" },
  { href: "#software", num: "06", label: "Software" },
  { href: "#ports", num: "07", label: "Ports" },
];

export default function Navbar({ dbEngine }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0F1115]/90 backdrop-blur-xl">
      <div className="aura-rgb-bar h-[2px] w-full" />

      {/* Main Top Bar */}
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="group flex shrink-0 items-center gap-3">
          <div className="rog-clip-sm flex h-9 w-9 items-center justify-center bg-[#FF004C] shadow-[0_0_20px_rgba(255,0,76,0.45)] transition-transform group-hover:scale-105">
            <Cpu className="h-4 w-4 text-white" />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-xs font-black tracking-[0.16em] text-white sm:text-sm">
              ROG STRIX G16 <span className="text-[#FF004C]">(2025)</span>
            </span>
            <span className="font-mono block text-[10px] tracking-[0.12em] text-zinc-400">
              G615JMX-0071C14900HX
            </span>
          </div>
        </a>

        {/* Slim 7-Section Anchor Navigation (Desktop) */}
        <nav
          aria-label="Section navigation"
          className="hidden items-center gap-4 xl:flex"
        >
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:text-white"
            >
              <span className="font-mono text-[10px] text-[#FF004C] opacity-80 group-hover:opacity-100">
                {item.num}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right Status + Persistent Reserve CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {dbEngine && (
            <div
              title="FastAPI + Database live status"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 2xl:flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <Database className="h-3 w-3 text-[#FF004C]" />
              <span>
                {dbEngine === "postgresql" ? "PostgreSQL" : "FastAPI Live"}
              </span>
            </div>
          )}

          <a
            href="#reserve"
            className="rog-clip-sm whitespace-nowrap bg-[#FF004C] px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(255,0,76,0.4)] transition hover:bg-[#ff1f62] hover:shadow-[0_0_32px_rgba(255,0,76,0.65)]"
          >
            Reserve &amp; Specs
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle section menu"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-zinc-300 hover:bg-white/5 xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-zinc-300 hover:bg-white/5 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Slim Sub-Nav Strip for Tablet/Laptop widths (md..xl) */}
      <div className="hidden border-t border-white/[0.06] bg-[#14171D]/90 md:block xl:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between overflow-x-auto px-6 py-2">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex shrink-0 items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-300 hover:text-[#FF004C]"
            >
              <span className="font-mono text-[10px] text-[#FF004C]">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#14171D]/98 px-4 py-4 backdrop-blur-xl xl:hidden">
          <div className="grid grid-cols-2 gap-2">
            {SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:border-[#FF004C]/50 hover:text-white"
              >
                <span className="font-mono text-[10px] text-[#FF004C]">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <a
            href="#reserve"
            onClick={() => setMobileOpen(false)}
            className="rog-clip-sm mt-3 block bg-[#FF004C] px-4 py-2.5 text-center font-display text-xs font-bold uppercase tracking-[0.14em] text-white"
          >
            Reserve G615JMX-0071C14900HX
          </a>
        </div>
      )}
    </header>
  );
}
