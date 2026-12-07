"use client";

import { Flame, Thermometer, Volume2, Wind } from "lucide-react";
import { useState } from "react";

interface ThermalProfile {
  id: string;
  label: string;
  db: string;
  cpuTemp: string;
  gpuTemp: string;
  wasdTemp: string;
  fanRpm: string;
  note: string;
}

const THERMAL_PROFILES: ThermalProfile[] = [
  {
    id: "ambient",
    label: "0dB Ambient",
    db: "0 dB",
    cpuTemp: "42°C",
    gpuTemp: "38°C",
    wasdTemp: "29°C",
    fanRpm: "0 RPM (Fans Off)",
    note: "Completely silent fan-stop operation during web browsing, docs, and streaming.",
  },
  {
    id: "silent",
    label: "Silent",
    db: "~32 dB",
    cpuTemp: "64°C",
    gpuTemp: "60°C",
    wasdTemp: "31°C",
    fanRpm: "2,200 RPM",
    note: "Library-quiet cooling curve for late-night indie games and office productivity.",
  },
  {
    id: "performance",
    label: "Performance",
    db: "~41 dB",
    cpuTemp: "75°C",
    gpuTemp: "71°C",
    wasdTemp: "34°C",
    fanRpm: "3,800 RPM",
    note: "Balanced acoustic-to-FPS profile keeping the i9-14900HX & RTX 5060 well below throttle.",
  },
  {
    id: "turbo",
    label: "Turbo 115W",
    db: "~49 dB",
    cpuTemp: "82°C",
    gpuTemp: "75°C",
    wasdTemp: "35.5°C",
    fanRpm: "5,400 RPM",
    note: "Unlocks full 115W RTX 5060 Dynamic Boost + sustained i9 turbo with Tri-Fan full-width exhaust.",
  },
];

export default function CoolingSection() {
  const [profile, setProfile] = useState<ThermalProfile>(THERMAL_PROFILES[3]);

  return (
    <section
      id="cooling"
      className="relative border-t border-white/10 bg-[#14171D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Sustained Peak Boost.{" "}
              <span className="text-[#FF004C]">Whisper-Quiet Control.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Redesigned for the 2025 G615 chassis with an End-to-End Vapor Chamber, sandwiched
              full-width rear heatsink, and Conductonaut Extreme liquid metal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              "End-to-End Vapor Chamber",
              "Conductonaut Liquid Metal",
              "Cool-Zone WASD Deck",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-white/10 bg-[#0F1115] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-200"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Thermal Cutaway + Acoustic Telemetry */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Thermal Airflow Video Showcase */}
          <div className="rounded-2xl border border-white/15 bg-[#0F1115] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
                <Wind className="h-4 w-4 text-sky-400" />
                ROG INTELLIGENT COOLING AIRFLOW
              </div>
              <div className="flex items-center gap-4 font-mono text-[11px]">
                <span className="flex items-center gap-1.5 text-sky-400">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  Cool Intake
                </span>
                <span className="flex items-center gap-1.5 text-[#FF004C]">
                  <span className="h-2 w-2 rounded-full bg-[#FF004C]" />
                  Full-Width Rear Exhaust
                </span>
              </div>
            </div>

            {/* Official G16 Thermal Airflow Video */}
            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-black">
              <video
                src="/videos/G_16_New_Flow_Green.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="block h-auto w-full object-cover"
              />
            </div>

            {/* Interactive Acoustic Mode Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {THERMAL_PROFILES.map((item) => {
                const active = item.id === profile.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProfile(item)}
                    className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-bold transition ${
                      active
                        ? "border-[#FF004C] bg-[#FF004C]/15 text-white"
                        : "border-white/10 bg-[#181B22] text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {item.label} · {item.db}
                  </button>
                );
              })}
            </div>

            {/* Live Mode Telemetry Strip */}
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#181B22] p-4 sm:grid-cols-4">
              <div>
                <span className="font-mono text-[10px] uppercase text-zinc-400">Acoustics</span>
                <p className="font-display text-lg font-black text-[#FF004C]">{profile.db}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-zinc-400">CPU / GPU</span>
                <p className="font-mono text-sm font-bold text-white">
                  {profile.cpuTemp} / {profile.gpuTemp}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-zinc-400">WASD Deck</span>
                <p className="font-mono text-sm font-bold text-sky-400">{profile.wasdTemp}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-zinc-400">Fan Speed</span>
                <p className="font-mono text-xs font-bold text-zinc-200">{profile.fanRpm}</p>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-zinc-400">{profile.note}</p>
          </div>

          {/* Right 3 Cooling Proof Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Flame className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Thermal Architecture
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                An <strong className="text-white">End-to-End Vapor Chamber</strong> spans the
                motherboard directly into a sandwiched full-width rear heatsink with 0.1mm copper
                fins. <strong className="text-white">Conductonaut Extreme Liquid Metal</strong>{" "}
                on both the i9-14900HX and RTX 5060 drops die temperatures by up to{" "}
                <strong className="text-[#FF004C]">15°C</strong> vs. conventional paste.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Thermometer className="h-5 w-5 text-sky-400" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Airflow &amp; Surface Comfort
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Cool air is drawn through keyboard-deck intake vents directly over the{" "}
                <strong className="text-white">Cool-Zone WASD cluster</strong>, while Tri-Fan
                exhaust pushes all hot air straight out the rear edge—never onto your mouse hand.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Volume2 className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Honest Acoustic Engineering
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Enjoy true <strong className="text-white">0dB Ambient Cooling</strong> when CPU
                and GPU stay under 50°C, whisper-soft <strong className="text-white">~32 dB</strong>{" "}
                in Silent mode, and full 115W sustained boost in Turbo without shrill pitch whine.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
