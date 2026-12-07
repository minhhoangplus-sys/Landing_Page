"use client";

import { Delete, Palette, Power, Sparkles } from "lucide-react";
import { useState } from "react";

interface AuraPreset {
  id: string;
  name: string;
  description: string;
  gradient: string;
  glow: string;
  accentHex: string;
}

const AURA_PRESETS: AuraPreset[] = [
  {
    id: "cyber",
    name: "Cyber Pulse",
    description: "Signature ROG magenta, electric violet & hyper cyan spectrum.",
    gradient: "linear-gradient(90deg, #ff004c, #8b5cf6, #00e5ff)",
    glow: "0 0 42px rgba(255, 0, 76, 0.55), 0 0 80px rgba(0, 229, 255, 0.3)",
    accentHex: "#ff004c",
  },
  {
    id: "volt",
    name: "Volt Green",
    description: "Matches the neon Volt Green armor cap accent on the Eclipse Gray chassis.",
    gradient: "linear-gradient(90deg, #a3ff12, #22c55e, #00e5ff)",
    glow: "0 0 42px rgba(163, 255, 18, 0.55), 0 0 70px rgba(34, 197, 94, 0.25)",
    accentHex: "#a3ff12",
  },
  {
    id: "crimson",
    name: "Crimson Overdrive",
    description: "Aggressive tournament red tuned for Turbo 175W GPU sessions.",
    gradient: "linear-gradient(90deg, #ff004c, #f97316, #ff004c)",
    glow: "0 0 45px rgba(255, 0, 76, 0.65)",
    accentHex: "#ff004c",
  },
  {
    id: "cyan",
    name: "Arctic Cryo",
    description: "Ice-cold cyan glow symbolizing Conductonaut liquid metal cooling.",
    gradient: "linear-gradient(90deg, #00e5ff, #3b82f6, #8b5cf6)",
    glow: "0 0 45px rgba(0, 229, 255, 0.55)",
    accentHex: "#00e5ff",
  },
  {
    id: "stealth",
    name: "Stealth Eclipse",
    description: "Minimal low-glare studio illumination for classrooms and dark rooms.",
    gradient: "linear-gradient(90deg, #3f4756, #64748b, #3f4756)",
    glow: "0 0 18px rgba(148, 163, 184, 0.22)",
    accentHex: "#94a3b8",
  },
];

const NUMPAD_KEYS = [
  ["7", "8", "9", "/"],
  ["4", "5", "6", "*"],
  ["1", "2", "3", "-"],
  ["0", ".", "=", "+"],
];

export default function InteractiveLab() {
  const [preset, setPreset] = useState<AuraPreset>(AURA_PRESETS[0]);
  const [numpadOn, setNumpadOn] = useState(true);
  const [displayValue, setDisplayValue] = useState("240");

  const handleNumpadPress = (key: string) => {
    if (!numpadOn) return;
    if (key === "=") {
      try {
        // Safe basic arithmetic evaluation limited to digits and +-*/.
        if (/^[0-9+\-*/.\s]+$/.test(displayValue)) {
          const result = Function(`"use strict"; return (${displayValue})`)();
          if (typeof result === "number" && Number.isFinite(result)) {
            setDisplayValue(String(Number(result.toFixed(4))));
          }
        }
      } catch {
        setDisplayValue("ERR");
      }
      return;
    }
    setDisplayValue((prev) => {
      if (prev === "0" || prev === "ERR") return key;
      return (prev + key).slice(0, 14);
    });
  };

  return (
    <section
      id="lab"
      className="relative border-t border-white/10 bg-[#07080b] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3ff12]">
            // INTERACTIVE HARDWARE LAB
          </p>
          <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            Test the Signature Strix G16 Details
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Experience the two signature visual touches visible right on the chassis: the
            wraparound Aura Sync RGB lightbar and the glass touchpad with built-in LED NumberPad.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Aura Sync RGB Underglow Lab */}
          <div className="rounded-2xl border border-white/10 bg-[#0d1016] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Palette className="h-5 w-5 text-[#ff004c]" />
                <h3 className="font-display text-lg font-bold uppercase text-white">
                  Aura Sync Rear Lightbar Simulator
                </h3>
              </div>
              <span
                className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-black"
                style={{ backgroundColor: preset.accentHex }}
              >
                {preset.name}
              </span>
            </div>

            <p className="mt-2 text-sm text-zinc-400">{preset.description}</p>

            {/* Live Simulated Chassis Rear Vent + Wraparound RGB Lightbar */}
            <div className="relative mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#06070a] p-6">
              {/* Simulated laptop image tinted with active Aura ambient glow */}
              <div
                className="relative overflow-hidden rounded-lg border border-white/10 transition-shadow duration-500"
                style={{ boxShadow: preset.glow }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rog-strix-g16.jpg"
                  alt="ROG Strix G16 Aura Sync RGB preview"
                  className="h-52 w-full object-cover object-bottom sm:h-64"
                />
                {/* Dynamic Rear Underglow Lightbar Strip */}
                <div
                  className="absolute inset-x-0 bottom-0 h-2 transition-all duration-500"
                  style={{
                    background: preset.gradient,
                    boxShadow: preset.glow,
                  }}
                />
              </div>

              {/* Stylized Exhaust Vent Bar */}
              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  REAR EXHAUST LIGHTBAR
                </span>
                <div
                  className="h-2.5 flex-1 rounded-full transition-all duration-500"
                  style={{
                    background: preset.gradient,
                    boxShadow: preset.glow,
                  }}
                />
                <span className="font-mono text-[10px] text-zinc-400">AURA SYNC</span>
              </div>
            </div>

            {/* Mode Buttons */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {AURA_PRESETS.map((item) => {
                const active = preset.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreset(item)}
                    className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-white/50 bg-white/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: item.gradient }}
                    />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive ROG Glass NumberPad Simulator */}
          <div className="rounded-2xl border border-white/10 bg-[#0d1016] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#00e5ff]" />
                <h3 className="font-display text-lg font-bold uppercase text-white">
                  ROG NumberPad Demo
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNumpadOn((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition ${
                  numpadOn
                    ? "border-[#00e5ff]/50 bg-[#00e5ff]/15 text-[#00e5ff]"
                    : "border-white/15 bg-white/5 text-zinc-400"
                }`}
              >
                <Power className="h-3 w-3" />
                NUMLK {numpadOn ? "ON" : "OFF"}
              </button>
            </div>

            <p className="mt-2 text-sm text-zinc-400">
              Try clicking the capacitive glass touchpad below — toggle{" "}
              <span className="font-mono text-zinc-200">NUMLK</span> just like on the Strix G16.
            </p>

            {/* Mini Calculator Output Bar */}
            <div className="mt-5 flex items-center justify-between rounded-lg border border-white/10 bg-black/70 px-4 py-2.5 font-mono">
              <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                INPUT
              </span>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold tracking-wider text-[#00e5ff]">
                  {numpadOn ? displayValue : "TRACKPAD MODE"}
                </span>
                {numpadOn && (
                  <button
                    type="button"
                    onClick={() => setDisplayValue("0")}
                    title="Clear"
                    className="rounded p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                  >
                    <Delete className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Simulated Glass Touchpad Surface */}
            <div
              className={`mt-4 rounded-xl border p-4 transition-all duration-300 ${
                numpadOn
                  ? "border-[#00e5ff]/35 bg-gradient-to-b from-[#1a202c] to-[#12161f] shadow-[inset_0_0_25px_rgba(0,229,255,0.08)]"
                  : "border-white/10 bg-[#151820]"
              }`}
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                <span className="text-zinc-500">GLASS PRECISION SURFACE</span>
                <span className={numpadOn ? "text-[#00e5ff]" : "text-zinc-600"}>
                  NUMLK ●
                </span>
              </div>

              <div
                className={`grid grid-cols-4 gap-2 transition-opacity duration-300 ${
                  numpadOn ? "opacity-100" : "opacity-15 pointer-events-none"
                }`}
              >
                {NUMPAD_KEYS.flat().map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleNumpadPress(key)}
                    className={`flex h-11 items-center justify-center rounded-md border font-mono text-sm font-semibold transition active:scale-95 ${
                      key === "="
                        ? "border-[#ff004c]/50 bg-[#ff004c]/20 text-white hover:bg-[#ff004c]/35"
                        : "border-white/10 bg-white/[0.04] text-zinc-100 hover:border-[#00e5ff]/60 hover:bg-[#00e5ff]/15 hover:text-[#00e5ff]"
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
