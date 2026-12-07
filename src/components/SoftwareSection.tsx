"use client";

import { Cpu, Fan, Gamepad2, Palette, Sliders, Sparkles } from "lucide-react";
import { useState } from "react";

type TabKey = "performance" | "fancurve" | "rgbsync";

const PERF_MODES = [
  {
    id: "silent",
    name: "Silent",
    cpuWatts: "45W",
    gpuWatts: "65W",
    temp: "62°C",
    noise: "32 dB",
    desc: "Quiet everyday study, coding, and light esports.",
  },
  {
    id: "performance",
    name: "Performance",
    cpuWatts: "65W",
    gpuWatts: "100W",
    temp: "74°C",
    noise: "41 dB",
    desc: "Balanced acoustics and high frame rates for long sessions.",
  },
  {
    id: "turbo",
    name: "Turbo",
    cpuWatts: "80W",
    gpuWatts: "115W",
    temp: "81°C",
    noise: "49 dB",
    desc: "Full ROG Boost OC (1610MHz @ 115W) + max Tri-Fan cooling.",
  },
];

const FAN_PRESETS = {
  quiet: {
    label: "Quiet Studio Curve",
    path: "M 40 165 L 150 160 L 260 135 L 370 100 L 480 72",
    points: [
      { x: 40, y: 165, label: "40°C · 0%" },
      { x: 150, y: 160, label: "55°C · 15%" },
      { x: 260, y: 135, label: "70°C · 40%" },
      { x: 370, y: 100, label: "80°C · 62%" },
      { x: 480, y: 72, label: "90°C · 78%" },
    ],
  },
  balanced: {
    label: "Esports Balanced Curve",
    path: "M 40 162 L 150 142 L 260 105 L 370 65 L 480 42",
    points: [
      { x: 40, y: 162, label: "40°C · 5%" },
      { x: 150, y: 142, label: "55°C · 30%" },
      { x: 260, y: 105, label: "70°C · 58%" },
      { x: 370, y: 65, label: "80°C · 82%" },
      { x: 480, y: 42, label: "90°C · 94%" },
    ],
  },
  max: {
    label: "Turbo Max Cooling",
    path: "M 40 140 L 150 102 L 260 66 L 370 40 L 480 28",
    points: [
      { x: 40, y: 140, label: "40°C · 30%" },
      { x: 150, y: 102, label: "55°C · 58%" },
      { x: 260, y: 66, label: "70°C · 80%" },
      { x: 370, y: 40, label: "80°C · 95%" },
      { x: 480, y: 28, label: "90°C · 100%" },
    ],
  },
};

const RGB_THEMES = [
  {
    id: "crimson",
    name: "ROG Crimson",
    bar: "linear-gradient(90deg, #FF004C, #ff3d77, #FF004C)",
    glow: "0 0 28px rgba(255,0,76,0.55)",
    hex: "#FF004C",
  },
  {
    id: "volt",
    name: "Volt Green",
    bar: "linear-gradient(90deg, #A3FF12, #22c55e, #A3FF12)",
    glow: "0 0 28px rgba(163,255,18,0.45)",
    hex: "#A3FF12",
  },
  {
    id: "cyber",
    name: "Aura Spectrum",
    bar: "linear-gradient(90deg, #FF004C, #8b5cf6, #00e5ff)",
    glow: "0 0 28px rgba(139,92,246,0.5)",
    hex: "#00E5FF",
  },
  {
    id: "stealth",
    name: "Stealth Off",
    bar: "linear-gradient(90deg, #272c38, #3b4252, #272c38)",
    glow: "none",
    hex: "#64748b",
  },
];

export default function SoftwareSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("performance");
  const [perfMode, setPerfMode] = useState(PERF_MODES[2]);
  const [fanPresetKey, setFanPresetKey] = useState<keyof typeof FAN_PRESETS>("balanced");
  const [rgbTheme, setRgbTheme] = useState(RGB_THEMES[0]);
  const [autoProfiles, setAutoProfiles] = useState({
    valorant: true,
    cyberpunk: true,
    premiere: true,
  });

  const activeCurve = FAN_PRESETS[fanPresetKey];

  return (
    <section
      id="software"
      className="rog-slash-overlay relative border-t border-white/10 bg-[#0F1115] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
              06 // SOFTWARE · ROG ARMOURY CRATE &amp; AURA SYNC
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Your Rig. Tuned to Your{" "}
              <span className="text-[#FF004C]">Exact Playstyle.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Clean, centralized control over wattage, custom Tri-Fan curves, per-key Aura RGB,
              and automatic per-game Scenario Profiles—zero bloat, instant precision.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["One-Click Turbo Modes", "Custom Fan Curves", "Auto Per-Game Profiles"].map(
              (pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/10 bg-[#181B22] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-200"
                >
                  {pill}
                </span>
              )
            )}
          </div>
        </div>

        {/* Interactive Control Center Mockup + 3 Feature Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive ROG Armoury Crate UI Mockup */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#14171D] shadow-[0_24px_70px_rgba(0,0,0,0.55)] lg:col-span-7">
            {/* Mockup Titlebar & Clickable Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0F1115] px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-white">
                <span className="h-2 w-2 rounded-full bg-[#FF004C]" />
                ROG ARMOURY CRATE // G615JMX
              </div>

              <div className="inline-flex rounded-lg border border-white/10 bg-[#181B22] p-1">
                {(
                  [
                    { key: "performance", label: "Performance", Icon: Sliders },
                    { key: "fancurve", label: "Fan Curve", Icon: Fan },
                    { key: "rgbsync", label: "RGB Sync", Icon: Palette },
                  ] as const
                ).map(({ key, label, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] font-bold transition ${
                      activeTab === key
                        ? "bg-[#FF004C] text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Panels */}
            <div className="p-6">
              {activeTab === "performance" && (
                <div>
                  <div className="grid grid-cols-3 gap-3">
                    {PERF_MODES.map((m) => {
                      const selected = m.id === perfMode.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPerfMode(m)}
                          className={`rounded-xl border p-3.5 text-left transition ${
                            selected
                              ? "border-[#FF004C] bg-[#FF004C]/15 text-white"
                              : "border-white/10 bg-[#181B22] text-zinc-400 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          <p className="font-display text-xs font-bold uppercase sm:text-sm">
                            {m.name}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-zinc-300">
                            GPU {m.gpuWatts}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Telemetry Readout */}
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#0F1115] p-4 sm:grid-cols-4">
                    <div>
                      <span className="font-mono text-[10px] text-zinc-500">CPU PACKAGE</span>
                      <p className="font-mono text-base font-bold text-white">
                        {perfMode.cpuWatts}
                      </p>
                      <span className="font-mono text-[10px] text-zinc-400">i9-14900HX</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-zinc-500">GPU TGP</span>
                      <p className="font-mono text-base font-bold text-[#FF004C]">
                        {perfMode.gpuWatts}
                      </p>
                      <span className="font-mono text-[10px] text-zinc-400">RTX 5060</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-zinc-500">THERMAL</span>
                      <p className="font-mono text-base font-bold text-white">
                        {perfMode.temp}
                      </p>
                      <span className="font-mono text-[10px] text-zinc-400">Vapor Chamber</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-zinc-500">ACOUSTICS</span>
                      <p className="font-mono text-base font-bold text-zinc-200">
                        {perfMode.noise}
                      </p>
                      <span className="font-mono text-[10px] text-zinc-400">Tri-Fan</span>
                    </div>
                  </div>

                  {/* Auto Game Profile Switches */}
                  <div className="mt-5 rounded-xl border border-white/10 bg-[#181B22] p-4">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-300">
                      Automated Scenario Profiles (Triggers on Launch)
                    </p>
                    <div className="mt-3 space-y-2">
                      {(
                        [
                          [
                            "valorant",
                            "Valorant.exe",
                            "Turbo 115W · 300Hz Overdrive · FPS Display Preset",
                          ],
                          [
                            "cyberpunk",
                            "Cyberpunk2077.exe",
                            "Turbo 115W · Dolby Vision HDR · Crimson Aura",
                          ],
                          [
                            "premiere",
                            "Adobe Premiere Pro",
                            "Performance · 100% DCI-P3 · Quiet Fan Curve",
                          ],
                        ] as const
                      ).map(([key, appName, rule]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setAutoProfiles((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="flex w-full items-center justify-between gap-3 rounded-lg border border-white/5 bg-[#0F1115] px-3 py-2 text-left transition hover:border-white/20"
                        >
                          <div>
                            <span className="font-mono text-xs font-bold text-white">
                              {appName}
                            </span>
                            <p className="text-[11px] text-zinc-400">{rule}</p>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                              autoProfiles[key]
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-zinc-800 text-zinc-500"
                            }`}
                          >
                            {autoProfiles[key] ? "AUTO ON" : "OFF"}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "fancurve" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-white">
                      MANUAL TRI-FAN CURVE // {activeCurve.label.toUpperCase()}
                    </span>
                    <div className="flex gap-1.5">
                      {(["quiet", "balanced", "max"] as const).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setFanPresetKey(key)}
                          className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition ${
                            fanPresetKey === key
                              ? "border-[#FF004C] bg-[#FF004C]/15 text-white"
                              : "border-white/10 bg-[#181B22] text-zinc-400 hover:text-white"
                          }`}
                        >
                          {key}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-white/10 bg-[#0F1115] p-4">
                    <svg viewBox="0 0 520 195" className="h-auto w-full">
                      {[35, 75, 115, 155].map((y) => (
                        <line
                          key={y}
                          x1="35"
                          y1={y}
                          x2="495"
                          y2={y}
                          stroke="rgba(255,255,255,0.08)"
                          strokeDasharray="4 4"
                        />
                      ))}
                      <path
                        d={activeCurve.path}
                        fill="none"
                        stroke="#FF004C"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      {activeCurve.points.map((pt) => (
                        <g key={pt.label}>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="6"
                            fill="#0F1115"
                            stroke="#FF004C"
                            strokeWidth="2.5"
                          />
                          <text
                            x={pt.x}
                            y={pt.y - 11}
                            textAnchor="middle"
                            fill="#d4d4d8"
                            fontSize="9"
                            fontFamily="monospace"
                          >
                            {pt.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                    <p className="mt-2 font-mono text-[11px] text-zinc-400">
                      Fine-tune CPU, GPU, and 3rd auxiliary system fan independently with
                      real-time RPM feedback.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "rgbsync" && (
                <div>
                  <p className="font-mono text-xs font-bold uppercase text-white">
                    AURA SYNC ECOSYSTEM · PER-KEY RGB + FULL-SURROUND LIGHTBAR
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Synchronize per-key keyboard backlighting, translucent WASD keys, chassis
                    lightbar, and compatible ROG mice, headsets, and monitors.
                  </p>

                  {/* Simulated RGB Deck & Lightbar */}
                  <div
                    className="mt-5 rounded-xl border border-white/10 bg-[#0F1115] p-5 transition-shadow duration-500"
                    style={{ boxShadow: rgbTheme.glow }}
                  >
                    <div className="grid grid-cols-10 gap-1.5">
                      {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((k) => {
                        const isWasd = k === "W";
                        return (
                          <div
                            key={k}
                            className="flex h-9 items-center justify-center rounded border font-mono text-xs font-bold"
                            style={{
                              borderColor: isWasd ? rgbTheme.hex : "rgba(255,255,255,0.12)",
                              color: isWasd ? "#ffffff" : "#d4d4d8",
                              backgroundColor: isWasd
                                ? `${rgbTheme.hex}33`
                                : "rgba(255,255,255,0.03)",
                            }}
                          >
                            {k}
                          </div>
                        );
                      })}
                    </div>

                    <div
                      className="mt-5 h-2.5 w-full rounded-full transition-all duration-500"
                      style={{ background: rgbTheme.bar, boxShadow: rgbTheme.glow }}
                    />
                    <div className="mt-2 flex justify-between font-mono text-[10px] text-zinc-400">
                      <span>PER-KEY KEYBOARD + MACRO HOTKEYS</span>
                      <span>SYNCED: MOUSE · HEADSET · MONITOR</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {RGB_THEMES.map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setRgbTheme(theme)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-bold transition ${
                          rgbTheme.id === theme.id
                            ? "border-white/50 bg-white/10 text-white"
                            : "border-white/10 bg-[#181B22] text-zinc-400 hover:text-white"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: theme.bar }}
                        />
                        {theme.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right 3 Software Value Pillars */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Unified Command Center
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Switch between <strong className="text-white">Silent, Performance, Turbo</strong>
                , and <strong className="text-white">Manual</strong> modes in one click, monitor
                real-time i9-14900HX &amp; RTX 5060 wattage, and draw custom Tri-Fan curves.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  RGB &amp; Peripheral Ecosystem
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Program per-key RGB effects, customize 5 dedicated macro hotkeys, and sync
                lighting seamlessly across compatible Aura Sync mice, headsets, and monitors.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Gamepad2 className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Automated Game Profiles
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Scenario Profiles detect when your favorite game launches—automatically
                engaging Turbo 115W, 300Hz overdrive, and your custom RGB theme, then reverting
                to Silent when you exit.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
