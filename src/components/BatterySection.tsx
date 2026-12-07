"use client";

import { BatteryCharging, Cpu, Plane, PlugZap, RefreshCw, Zap } from "lucide-react";
import { useState } from "react";

const POWER_STATS = [
  {
    icon: Plane,
    value: "90Wh",
    title: "Flight-Safe Carry-On Battery",
    detail: "4-cell Li-ion under the 100Wh FAA/TSA limit · Up to 8–9 hrs video & productivity on Eco iGPU.",
  },
  {
    icon: Zap,
    value: "0–50% in 30 Min",
    title: "Rapid Fast-Charge Top-Ups",
    detail: "Plug in between classes or scrims and recover half your battery in half an hour.",
  },
  {
    icon: PlugZap,
    value: "100W USB-C PD",
    title: "Leave the Desk Brick at Home",
    detail: "Charge via Thunderbolt 4 or USB-C Gen 2 with a compact GaN travel charger.",
  },
];

export default function BatterySection() {
  const [gpuMode, setGpuMode] = useState<"eco" | "mux">("eco");

  return (
    <section
      id="battery"
      className="relative border-t border-white/10 bg-[#14171D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
            05 // BATTERY &amp; SMART POWER · 90Wh + ADVANCED OPTIMUS
          </p>
          <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            Unplug Without <span className="text-[#FF004C]">Anxiety.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Engineered to travel light: a flight-safe 90Wh battery, 100W USB-C Power Delivery,
            and reboot-free GPU switching so you get all-day productivity on the move and full
            115W gaming firepower at your desk.
          </p>
        </div>

        {/* 3-Stat Horizontal Power Strip */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {POWER_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.value}
                className="rounded-2xl border border-white/10 bg-[#181B22] p-6 transition hover:border-[#FF004C]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-black text-white sm:text-3xl">
                    {stat.value}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF004C]/30 bg-[#FF004C]/10">
                    <Icon className="h-5 w-5 text-[#FF004C]" />
                  </div>
                </div>
                <h3 className="mt-3 text-sm font-bold text-white">{stat.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{stat.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Visual Comparison: Desk Power Brick vs Pocket USB-C Charger + MUX Switch */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Charger Comparison Graphic */}
          <div className="rounded-2xl border border-white/15 bg-[#0F1115] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
              <BatteryCharging className="h-4 w-4 text-[#FF004C]" />
              DUAL CHARGING ECOSYSTEM
            </div>
            <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
              Keep full wattage docked at home and slip a pocket-sized USB-C adapter into your
              backpack for campus, coffee shops, or flights.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {/* Desk 280W Adapter */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#181B22] p-5">
                <div>
                  <span className="rounded bg-[#FF004C]/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#FF5C8A]">
                    BATTLE-STATION MODE
                  </span>
                  <div className="mt-4 flex h-24 items-center justify-center rounded-lg border border-white/10 bg-[#0F1115]">
                    <div className="flex h-14 w-28 flex-col items-center justify-center rounded-md border border-zinc-600 bg-zinc-800/90 shadow-inner">
                      <span className="font-mono text-xs font-bold text-white">280W AC</span>
                      <span className="font-mono text-[9px] text-zinc-400">DESK ADAPTER</span>
                    </div>
                  </div>
                  <h4 className="mt-4 font-display text-sm font-bold uppercase text-white">
                    Full-Power AC Brick
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Unlocks maximum <strong className="text-white">115W RTX 5060</strong> +
                    sustained <strong className="text-white">i9-14900HX</strong> Turbo clocks
                    plus 0–50% rapid charging in 30 minutes.
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-zinc-300">
                  Best for: AAA Gaming &amp; 3D Rendering
                </p>
              </div>

              {/* Pocket 100W USB-C Charger */}
              <div className="flex flex-col justify-between rounded-xl border border-emerald-500/30 bg-[#181B22] p-5">
                <div>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-400">
                    TRAVEL &amp; COMMUTE MODE
                  </span>
                  <div className="mt-4 flex h-24 items-center justify-center rounded-lg border border-white/10 bg-[#0F1115]">
                    <div className="flex h-12 w-14 flex-col items-center justify-center rounded-md border border-emerald-400/60 bg-emerald-950/50 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                      <span className="font-mono text-[11px] font-bold text-emerald-300">
                        100W
                      </span>
                      <span className="font-mono text-[8px] text-emerald-400">USB-C</span>
                    </div>
                  </div>
                  <h4 className="mt-4 font-display text-sm font-bold uppercase text-white">
                    Pocket USB-C PD Charger
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Powers coding, browsing, and 4K video playback via{" "}
                    <strong className="text-white">Thunderbolt 4 / USB-C</strong>—saving over
                    600g in your travel bag.
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-emerald-400">
                  Best for: Class, Flights &amp; Coffee Shops
                </p>
              </div>
            </div>
          </div>

          {/* Intelligent GPU Switching (MUX Switch + Advanced Optimus) */}
          <div className="rounded-2xl border border-white/15 bg-[#0F1115] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
                <RefreshCw className="h-4 w-4 text-[#FF004C]" />
                NVIDIA ADVANCED OPTIMUS
              </div>
              <span className="font-mono text-[10px] text-zinc-400">NO REBOOT NEEDED</span>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              A hardware <strong className="text-white">MUX Switch</strong> paired with{" "}
              <strong className="text-white">NVIDIA® Advanced Optimus</strong> automatically
              switches between integrated graphics for maximum battery endurance and direct RTX
              5060 output when you launch a game.
            </p>

            <div className="mt-5 inline-flex w-full rounded-xl border border-white/10 bg-[#181B22] p-1">
              <button
                type="button"
                onClick={() => setGpuMode("eco")}
                className={`flex-1 rounded-lg px-3 py-2 font-mono text-xs font-bold transition ${
                  gpuMode === "eco"
                    ? "bg-emerald-500 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Eco iGPU Mode
              </button>
              <button
                type="button"
                onClick={() => setGpuMode("mux")}
                className={`flex-1 rounded-lg px-3 py-2 font-mono text-xs font-bold transition ${
                  gpuMode === "mux"
                    ? "bg-[#FF004C] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Direct MUX dGPU
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#181B22] p-4">
              <div className="flex items-center gap-2">
                <Cpu
                  className={`h-4 w-4 ${
                    gpuMode === "eco" ? "text-emerald-400" : "text-[#FF004C]"
                  }`}
                />
                <span className="font-mono text-xs font-bold uppercase text-white">
                  {gpuMode === "eco"
                    ? "Intel UHD Integrated Path Active"
                    : "Direct RTX 5060 → 300Hz Panel"}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {gpuMode === "eco"
                  ? "Discrete RTX 5060 powers down completely to 0W, stretching the 90Wh battery across up to 8–9 hours of video playback or office work."
                  : "Bypasses integrated graphics completely for lowest latency, G-SYNC variable refresh, and up to +10% higher competitive FPS."}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px]">
                <span className="text-zinc-400">
                  {gpuMode === "eco" ? "EST. RUNTIME" : "LATENCY PATH"}
                </span>
                <span
                  className={`font-bold ${
                    gpuMode === "eco" ? "text-emerald-400" : "text-[#FF004C]"
                  }`}
                >
                  {gpuMode === "eco" ? "Up to 8–9 Hours" : "Direct DisplayPort · 300Hz"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
