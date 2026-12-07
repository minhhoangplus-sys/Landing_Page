"use client";

import { Eye, Monitor, MoveHorizontal, Sparkles } from "lucide-react";
import { useState } from "react";

const SCREEN_STATS = [
  { value: "300Hz 2.5K", label: "2560×1600 ROG Nebula" },
  { value: "3ms G2G", label: "NVIDIA G-SYNC Ready" },
  { value: "100% DCI-P3", label: "Pantone® · 500 Nits" },
  { value: "16:10 AGLR", label: "Anti-Glare Low-Reflection" },
];

export default function ScreenSection() {
  const [compareMode, setCompareMode] = useState<"refresh" | "hdr">("refresh");
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      id="screen"
      className="rog-slash-overlay relative border-t border-white/10 bg-[#0F1115] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
              02 // SCREEN · 16&quot; ROG NEBULA DISPLAY
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              See Every Frame{" "}
              <span className="text-[#FF004C]">Before Your Rivals Do.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Esports-caliber 300Hz motion clarity meets cinema-grade 2.5K color precision on a
              16:10 anti-glare low-reflection ROG Nebula panel.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {SCREEN_STATS.map((item) => (
              <div
                key={item.value}
                className="rounded-xl border border-white/10 bg-[#181B22] px-3 py-2.5"
              >
                <p className="font-mono text-xs font-bold text-white">{item.value}</p>
                <p className="mt-0.5 text-[10px] text-zinc-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Split-Screen Slider */}
        <div className="mt-12 rounded-2xl border border-white/15 bg-[#14171D] p-4 sm:p-6">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
              <MoveHorizontal className="h-4 w-4 text-[#FF004C]" />
              <span>Drag slider to compare display fidelity</span>
            </div>

            <div className="inline-flex rounded-xl border border-white/10 bg-[#0F1115] p-1">
              <button
                type="button"
                onClick={() => setCompareMode("refresh")}
                className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition ${
                  compareMode === "refresh"
                    ? "bg-[#FF004C] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                60Hz Blur vs. 300Hz Nebula
              </button>
              <button
                type="button"
                onClick={() => setCompareMode("hdr")}
                className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition ${
                  compareMode === "hdr"
                    ? "bg-[#FF004C] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                SDR vs. Dolby Vision HDR
              </button>
            </div>
          </div>

          {/* Visual Split Viewport */}
          <div className="relative h-72 w-full overflow-hidden rounded-xl border border-white/15 bg-black select-none sm:h-[400px]">
            {/* RIGHT / FULL LAYER: 300Hz Crisp or HDR Vivid */}
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rog-strix-g16.jpg"
                alt="300Hz ROG Nebula Display clarity"
                className={`h-full w-full object-cover object-center transition-all duration-300 ${
                  compareMode === "hdr"
                    ? "contrast-125 saturate-150 brightness-105"
                    : "contrast-110 saturate-115"
                }`}
              />
              {/* Crisp targeting overlay on right side */}
              <div className="pointer-events-none absolute right-4 top-4 rounded-lg border border-[#FF004C]/60 bg-black/80 px-3 py-1.5 font-mono text-[11px] font-bold text-white backdrop-blur">
                {compareMode === "refresh"
                  ? "ROG NEBULA · 300Hz / 3ms · RAZOR SHARP"
                  : "DOLBY VISION HDR · 100% DCI-P3 · 500 NITS"}
              </div>
            </div>

            {/* LEFT CLIPPED LAYER: 60Hz Motion Blur or Flat SDR */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rog-strix-g16.jpg"
                alt="Standard 60Hz or SDR comparison"
                className={`h-full w-full object-cover object-center transition-all duration-200 ${
                  compareMode === "refresh"
                    ? "blur-[3.5px] scale-[1.015] opacity-90"
                    : "saturate-50 contrast-75 brightness-90"
                }`}
              />
              {compareMode === "refresh" && (
                /* Simulated ghosting trails on 60Hz side */
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent backdrop-blur-[1.5px]" />
              )}
              <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-white/25 bg-black/80 px-3 py-1.5 font-mono text-[11px] font-semibold text-zinc-300 backdrop-blur">
                {compareMode === "refresh"
                  ? "STANDARD 60Hz · 16.7ms FRAME TIME · MOTION BLUR"
                  : "STANDARD SDR · 62% sRGB · WASHED CONTRAST"}
              </div>
            </div>

            {/* Vertical Divider Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#FF004C] shadow-[0_0_18px_rgba(255,0,76,0.9)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FF004C] text-white shadow-[0_0_24px_rgba(255,0,76,0.85)]">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Accessible Range Control Overlay */}
            <input
              type="range"
              min={10}
              max={90}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Compare display quality slider"
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
            <span>{compareMode === "refresh" ? "← 60Hz Standard" : "← Standard SDR"}</span>
            <span className="text-zinc-200">Split Position: {sliderPos}%</span>
            <span className="text-[#FF004C]">
              {compareMode === "refresh" ? "300Hz ROG Nebula →" : "Dolby Vision HDR →"}
            </span>
          </div>
        </div>

        {/* 3 Screen Pillars from docx */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
            <Monitor className="h-5 w-5 text-[#FF004C]" />
            <h3 className="mt-4 font-display text-base font-bold uppercase text-white">
              Speed &amp; Motion Clarity
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              A blistering <strong className="text-white">300Hz refresh rate</strong> and{" "}
              <strong className="text-white">3ms gray-to-gray</strong> response with{" "}
              <strong className="text-white">NVIDIA® G-SYNC®</strong> eliminates tearing,
              stutter, and ghosting during snap flick shots.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
            <Sparkles className="h-5 w-5 text-[#FF004C]" />
            <h3 className="mt-4 font-display text-base font-bold uppercase text-white">
              Panel Quality &amp; Color Accuracy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              2.5K WQXGA (<strong className="text-white">2560×1600</strong>) IPS-level ROG
              Nebula panel with <strong className="text-white">500 nits</strong> peak
              brightness, <strong className="text-white">100% DCI-P3</strong> gamut,{" "}
              <strong className="text-white">Pantone® Validation</strong>, and Dolby Vision HDR.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
            <Eye className="h-5 w-5 text-[#FF004C]" />
            <h3 className="mt-4 font-display text-base font-bold uppercase text-white">
              Ergonomics &amp; 16:10 View
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Tall <strong className="text-white">16:10 aspect ratio</strong> gives extra
              vertical HUD and timeline space inside ultra-thin bezels, backed by{" "}
              <strong className="text-white">AGLR Anti-Glare Low-Reflection</strong> film to cut
              ambient glare in marathon sessions.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
