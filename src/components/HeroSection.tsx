"use client";

import { ArrowRight, BatteryCharging, Cpu, Flame, Monitor, Sparkles } from "lucide-react";
import { useState } from "react";

interface Hotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  x: string;
  y: string;
  accent: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "nebula",
    label: "01",
    title: '16" ROG Nebula 240Hz Display',
    detail: "16:10 QHD+ (2560×1600), 3ms response, 500 nits, 100% DCI-P3, G-SYNC & Dolby Vision.",
    x: "28%",
    y: "26%",
    accent: "#ff004c",
  },
  {
    id: "wasd",
    label: "02",
    title: "Translucent WASD + Per-Key RGB",
    detail: "Esports-grade Overstroke switches, 5 dedicated gaming hotkeys, and frosted keycaps.",
    x: "26%",
    y: "62%",
    accent: "#00e5ff",
  },
  {
    id: "numpad",
    label: "03",
    title: "Glass Touchpad w/ ROG NumberPad",
    detail: "One-tap capacitive LED numeric keypad built directly into an enlarged glass trackpad.",
    x: "34%",
    y: "81%",
    accent: "#8b5cf6",
  },
  {
    id: "exhaust",
    label: "04",
    title: "Full-Width Rear Heatsink + Aura Bar",
    detail: "Tri-Fan architecture pushes heat out the full-span rear vents while glowing in Aura RGB.",
    x: "77%",
    y: "55%",
    accent: "#a3ff12",
  },
  {
    id: "lid",
    label: "05",
    title: "Eclipse Gray Armor + Volt Green Accent",
    detail: "Stealth matte aluminum lid with diagonal slash engraving and signature Volt Green edge detail.",
    x: "74%",
    y: "26%",
    accent: "#a3ff12",
  },
];

const HERO_STATS = [
  { icon: Cpu, value: "RTX 4080 · 175W", label: "Max TGP + MUX Switch" },
  { icon: Monitor, value: "240Hz / 3ms", label: "16:10 ROG Nebula QHD+" },
  { icon: Flame, value: "Tri-Fan + LM", label: "Conductonaut Extreme" },
  { icon: BatteryCharging, value: "90Wh · 100W", label: "USB-C Fast Charge" },
];

export default function HeroSection() {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(HOTSPOTS[0]);

  return (
    <section
      id="overview"
      className="rog-grid-bg relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28"
    >
      {/* Ambient RGB Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-[#ff004c]/18 blur-[130px]" />
      <div className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#00e5ff]/14 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[520px] -translate-x-1/2 rounded-full bg-[#a3ff12]/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#a3ff12]/30 bg-[#a3ff12]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a3ff12]">
              <Sparkles className="h-3.5 w-3.5" />
              Eclipse Gray · Volt Green Edition
            </div>

            <h1 className="font-display text-4xl font-black uppercase leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[54px]">
              Raise Your Game.{" "}
              <span className="bg-gradient-to-r from-[#ff004c] via-[#d946ef] to-[#00e5ff] bg-clip-text text-transparent">
                Own Every Frame.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Meet the <strong className="text-white">ASUS ROG Strix G16</strong> — a 16-inch
              esports powerhouse engineered with up to an Intel Core Ultra 9 / i9 HX processor,
              NVIDIA GeForce RTX 4080 graphics, Tri-Fan liquid metal cooling, and an illuminated
              touchpad NumberPad.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#configurator"
                className="rog-clip group inline-flex items-center gap-2.5 bg-[#ff004c] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_30px_rgba(255,0,76,0.45)] transition hover:bg-[#ff1f62] hover:shadow-[0_0_40px_rgba(255,0,76,0.7)]"
              >
                Configure Your Build
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#engineering"
                className="rog-clip inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-zinc-200 transition hover:border-[#00e5ff]/60 hover:bg-white/[0.08] hover:text-white"
              >
                Explore Hardware
              </a>
            </div>

            {/* Compact Hardware Stat Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-[#0d1016]/85 p-3.5 backdrop-blur-md transition hover:border-white/20"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#00e5ff]" />
                      <span className="font-mono text-xs font-bold text-white">{stat.value}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-400">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Product Showcase Column */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-[#161b24]/90 to-[#0a0c11]/95 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
              {/* Top telemetry header */}
              <div className="mb-3 flex items-center justify-between px-2 font-mono text-[11px] text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#ff004c]" />
                  MODEL // ROG STRIX G16 (G614)
                </span>
                <span className="hidden text-[#a3ff12] sm:inline">
                  CLICK HOTSPOTS TO INSPECT HARDWARE
                </span>
              </div>

              {/* Actual Laptop Image + Interactive Hotspots */}
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rog-strix-g16.jpg"
                  alt="ASUS ROG Strix G16 Eclipse Gray gaming laptop front keyboard, illuminated NumberPad, and rear full-width RGB exhaust vent"
                  className="block h-auto w-full object-cover"
                />

                {/* Subtle bottom gradient for hotspot legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* Interactive Callout Pins */}
                {HOTSPOTS.map((spot) => {
                  const isActive = activeHotspot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(spot)}
                      style={{ left: spot.x, top: spot.y }}
                      aria-label={spot.title}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[10px] font-bold transition-all duration-200 sm:h-8 sm:w-8 ${
                        isActive
                          ? "scale-115 border-white bg-[#ff004c] text-white shadow-[0_0_20px_rgba(255,0,76,0.9)]"
                          : "border-white/50 bg-black/75 text-white hover:scale-110 hover:border-[#a3ff12] hover:text-[#a3ff12]"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inset-0 animate-ping rounded-full bg-[#ff004c]/60" />
                      )}
                      <span className="relative">{spot.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Hotspot Inspection Readout */}
              <div className="mt-3 flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#0d1016] p-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: activeHotspot.accent }}
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      Feature {activeHotspot.label} / 05
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                    {activeHotspot.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {activeHotspot.detail}
                  </p>
                </div>

                <div className="flex shrink-0 gap-1.5">
                  {HOTSPOTS.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(spot)}
                      className={`h-2 rounded-full transition-all ${
                        activeHotspot.id === spot.id
                          ? "w-7 bg-[#ff004c]"
                          : "w-2 bg-zinc-700 hover:bg-zinc-500"
                      }`}
                      aria-label={`Select ${spot.title}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
