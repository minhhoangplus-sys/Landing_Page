"use client";

import type { GameBenchmark } from "@/types/laptop";
import { Cpu, Gauge, HardDrive, Layers, Sparkles, Zap } from "lucide-react";
import { useState } from "react";

interface PerformanceSectionProps {
  benchmarks: GameBenchmark[];
}

const FALLBACK_BENCHMARKS: GameBenchmark[] = [
  {
    id: 1,
    game_title: "Valorant",
    genre: "Competitive Esports",
    fps_1080p_competitive: 465,
    fps_1600p_ultra_rt: 345,
    settings_1080p: "1920×1200 · Competitive Low · Reflex On",
    settings_1600p: "2560×1600 (2.5K) · High · Reflex On",
  },
  {
    id: 2,
    game_title: "Counter-Strike 2",
    genre: "Tactical FPS",
    fps_1080p_competitive: 335,
    fps_1600p_ultra_rt: 228,
    settings_1080p: "1920×1200 · Competitive Medium · Reflex On",
    settings_1600p: "2560×1600 (2.5K) · Very High · Native",
  },
  {
    id: 3,
    game_title: "Cyberpunk 2077",
    genre: "AAA Ray Tracing",
    fps_1080p_competitive: 168,
    fps_1600p_ultra_rt: 118,
    settings_1080p: "1920×1200 · High · DLSS 4 Balanced + Frame Gen",
    settings_1600p: "2560×1600 (2.5K) · Ultra + RT · DLSS 4 MFG",
  },
  {
    id: 4,
    game_title: "Black Myth: Wukong",
    genre: "Unreal Engine 5 AAA",
    fps_1080p_competitive: 142,
    fps_1600p_ultra_rt: 96,
    settings_1080p: "1920×1200 · High · DLSS Quality + Frame Gen",
    settings_1600p: "2560×1600 (2.5K) · Very High + RT · DLSS 4 MFG",
  },
];

const STAT_CALLOUTS = [
  { value: "115W Max TGP", label: "RTX 5060 · 100W + 15W Boost" },
  { value: "2TB + Dual M.2", label: "PCIe 4.0 NVMe · Easy Upgrade" },
  { value: "300+ FPS", label: "Esports-Ready Frame Pacing" },
];

export default function PerformanceSection({ benchmarks }: PerformanceSectionProps) {
  const [mode, setMode] = useState<"1080p" | "1600p">("1600p");
  const rows = benchmarks.length > 0 ? benchmarks : FALLBACK_BENCHMARKS;
  const maxFps = mode === "1080p" ? 500 : 380;

  return (
    <section
      id="performance"
      className="relative border-t border-white/10 bg-[#14171D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow & Headline */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
              01 // PERFORMANCE &amp; SPEC · G615JMX-0071C14900HX
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Full-Wattage Firepower.{" "}
              <span className="text-[#FF004C]">Zero Compromise.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Built to crush modern AAA releases, 300Hz competitive esports, and heavy 4K
              creative pipelines with zero power throttling.
            </p>
          </div>

          {/* Stat Callouts Strip */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {STAT_CALLOUTS.map((stat) => (
              <div
                key={stat.value}
                className="rounded-xl border border-white/10 bg-[#0F1115] px-3.5 py-3"
              >
                <p className="font-mono text-xs font-bold text-[#FF004C] sm:text-sm">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[10px] text-zinc-400 sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Split: Hardware Proof Cards + Interactive FPS Benchmark Toggle */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left 4 Hardware Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-5">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-sm font-bold uppercase text-white">
                  Core Hardware &amp; Wattage
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                <strong className="text-white">Intel® Core™ i9-14900HX</strong> (24 cores / 32
                threads, up to 5.8 GHz, 36MB cache) paired with a full-power{" "}
                <strong className="text-white">NVIDIA® GeForce RTX™ 5060 (8GB GDDR7)</strong>{" "}
                running at <strong className="text-[#FF004C]">115W Max TGP</strong> (100W base +
                15W Dynamic Boost) with ROG Boost OC.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-5">
              <div className="flex items-center gap-2.5">
                <HardDrive className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-sm font-bold uppercase text-white">
                  Memory &amp; Storage Architecture
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Ships with a spacious{" "}
                <strong className="text-white">2TB PCIe® 4.0 NVMe™ M.2 SSD</strong> (up to 7,000
                MB/s) plus an open secondary M.2 slot and dual{" "}
                <strong className="text-white">DDR5-5600MHz SO-DIMM</strong> slots (upgradeable
                up to 64GB) behind the 2025 easy-access bottom panel.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-5">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-sm font-bold uppercase text-white">
                  AI &amp; Creator Acceleration
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Blackwell 5th-Gen Tensor Cores accelerate{" "}
                <strong className="text-white">DLSS 4 Multi Frame Generation</strong>, local AI
                inference, Blender OptiX 3D ray tracing, and hardware-encoded 4K/8K AV1 video
                exports in Premiere Pro and DaVinci Resolve.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-5">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-sm font-bold uppercase text-white">
                  Zero-Bottleneck Signal Path
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                A dedicated hardware <strong className="text-white">MUX Switch</strong> with{" "}
                <strong className="text-white">NVIDIA® Advanced Optimus</strong> routes RTX 5060
                frames straight to the 300Hz panel, boosting competitive frame rates by up to
                5–10% automatically.
              </p>
            </article>
          </div>

          {/* Right Signature UX: Interactive FPS Benchmark Toggle */}
          <div className="rounded-2xl border border-white/15 bg-[#0F1115] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] lg:col-span-6">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF004C]">
                  <Gauge className="h-3.5 w-3.5" />
                  REAL-WORLD FPS BENCHMARKS
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  G615JMX-0071C14900HX · Turbo 115W · Live DB Proof Points
                </p>
              </div>

              {/* Interactive Resolution Toggle */}
              <div className="inline-flex rounded-xl border border-white/10 bg-[#181B22] p-1">
                <button
                  type="button"
                  onClick={() => setMode("1080p")}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition ${
                    mode === "1080p"
                      ? "bg-[#FF004C] text-white shadow-[0_0_16px_rgba(255,0,76,0.5)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  1080p Competitive
                </button>
                <button
                  type="button"
                  onClick={() => setMode("1600p")}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition ${
                    mode === "1600p"
                      ? "bg-[#FF004C] text-white shadow-[0_0_16px_rgba(255,0,76,0.5)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  2.5K Ultra + RT
                </button>
              </div>
            </div>

            {/* Dynamic FPS Bars */}
            <div className="mt-6 space-y-5">
              {rows.map((item) => {
                const fps =
                  mode === "1080p"
                    ? item.fps_1080p_competitive
                    : item.fps_1600p_ultra_rt;
                const settings =
                  mode === "1080p" ? item.settings_1080p : item.settings_1600p;
                const pct = Math.min(100, Math.max(18, Math.round((fps / maxFps) * 100)));

                return (
                  <div key={item.game_title}>
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-sm font-bold text-white">
                          {item.game_title}
                        </span>
                        <span className="ml-2 rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                          {item.genre}
                        </span>
                      </div>
                      <span className="font-display text-lg font-black text-white">
                        {fps} <span className="font-mono text-xs text-[#FF004C]">FPS</span>
                      </span>
                    </div>

                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#FF004C] via-[#ff2d6b] to-[#ff6b96] transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <p className="mt-1.5 font-mono text-[11px] text-zinc-400">{settings}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-[#FF004C]" />
                NVIDIA DLSS 4 + Reflex Enabled
              </span>
              <span>ROG Boost 1610MHz @ 115W</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
