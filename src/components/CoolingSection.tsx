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
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
              03 // COOLING · ROG INTELLIGENT COOLING (2025)
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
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
          {/* Cutaway X-Ray Airflow Diagram */}
          <div className="rounded-2xl border border-white/15 bg-[#0F1115] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
                <Wind className="h-4 w-4 text-sky-400" />
                X-RAY CHASSIS AIRFLOW CUTAWAY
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

            {/* SVG Internal Thermal Cutaway */}
            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0b0d11] p-4">
              <svg
                viewBox="0 0 680 320"
                className="h-auto w-full"
                role="img"
                aria-label="ROG Strix G16 2025 End-to-End Vapor Chamber and Tri-Fan Airflow Cutaway"
              >
                {/* Chassis Outline */}
                <rect
                  x="30"
                  y="40"
                  width="620"
                  height="250"
                  rx="16"
                  fill="#151922"
                  stroke="#2b3242"
                  strokeWidth="2"
                />

                {/* Full-Width Sandwiched Rear Heatsink */}
                <rect
                  x="65"
                  y="46"
                  width="550"
                  height="28"
                  rx="5"
                  fill="#29121a"
                  stroke="#FF004C"
                  strokeWidth="1.5"
                />
                <text
                  x="340"
                  y="64"
                  textAnchor="middle"
                  fill="#ff7aa1"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  SANDWICHED FULL-WIDTH REAR HEATSINK (0.1mm COPPER FINS · 169,388 mm²)
                </text>

                {/* End-to-End Vapor Chamber */}
                <path
                  d="M110 96 L570 96 L550 182 L130 182 Z"
                  fill="rgba(255,0,76,0.12)"
                  stroke="#FF004C"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x="340"
                  y="116"
                  textAnchor="middle"
                  fill="#f4f6f9"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  END-TO-END VAPOR CHAMBER
                </text>

                {/* CPU Die (Liquid Metal) */}
                <rect
                  x="195"
                  y="128"
                  width="110"
                  height="42"
                  rx="6"
                  fill="#1f2430"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                />
                <text
                  x="250"
                  y="147"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  i9-14900HX
                </text>
                <text
                  x="250"
                  y="162"
                  textAnchor="middle"
                  fill="#38bdf8"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  LIQUID METAL (-15°C)
                </text>

                {/* GPU Die (Liquid Metal) */}
                <rect
                  x="375"
                  y="128"
                  width="115"
                  height="42"
                  rx="6"
                  fill="#1f2430"
                  stroke="#FF004C"
                  strokeWidth="1.5"
                />
                <text
                  x="432"
                  y="147"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  RTX 5060 · 115W
                </text>
                <text
                  x="432"
                  y="162"
                  textAnchor="middle"
                  fill="#ff7aa1"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  LIQUID METAL
                </text>

                {/* Tri-Fan Rings */}
                {[
                  { cx: 115, cy: 148, label: "ARC FAN 1" },
                  { cx: 340, cy: 204, label: "AUX FAN 3" },
                  { cx: 565, cy: 148, label: "ARC FAN 2" },
                ].map((fan) => (
                  <g key={fan.label}>
                    <circle
                      cx={fan.cx}
                      cy={fan.cy}
                      r="34"
                      fill="#0d1118"
                      stroke="#38bdf8"
                      strokeWidth="2"
                      strokeDasharray={profile.id === "ambient" ? "none" : "6 4"}
                    />
                    <circle cx={fan.cx} cy={fan.cy} r="10" fill="#1e293b" />
                    <text
                      x={fan.cx}
                      y={fan.cy + 47}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {fan.label}
                    </text>
                  </g>
                ))}

                {/* Cool-Zone WASD Region */}
                <rect
                  x="130"
                  y="236"
                  width="135"
                  height="36"
                  rx="6"
                  fill="rgba(56,189,248,0.12)"
                  stroke="#38bdf8"
                  strokeWidth="1"
                />
                <text
                  x="197"
                  y="258"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  COOL-ZONE WASD ({profile.wasdTemp})
                </text>

                {/* Animated Cool Intake Paths (Blue) */}
                {profile.id !== "ambient" && (
                  <>
                    <path
                      d="M115 288 L115 186"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      fill="none"
                      className="animate-airflow"
                    />
                    <path
                      d="M340 288 L340 242"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      fill="none"
                      className="animate-airflow"
                    />
                    <path
                      d="M565 288 L565 186"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      fill="none"
                      className="animate-airflow"
                    />

                    {/* Animated Hot Exhaust Paths out Full-Width Rear (Crimson) */}
                    {[120, 230, 340, 450, 560].map((x) => (
                      <path
                        key={x}
                        d={`M${x} 46 L${x} 12`}
                        stroke="#FF004C"
                        strokeWidth="2.5"
                        fill="none"
                        className="animate-airflow"
                      />
                    ))}
                  </>
                )}
              </svg>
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
