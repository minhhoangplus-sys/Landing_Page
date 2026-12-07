import { Cable, Fan, Keyboard, MonitorPlay, ShieldCheck, Wind } from "lucide-react";

const PILLARS = [
  {
    eyebrow: "ROG INTELLIGENT COOLING",
    title: "Full-Width Rear Heatsink & Tri-Fan Power",
    description:
      "The entire back edge of the Strix G16 is dedicated to high-density 0.1mm copper fins paired with three precision Arc Flow fans and Thermal Grizzly Conductonaut Extreme liquid metal — slashing CPU temps by up to 15°C while keeping hot air away from your mouse hand.",
    metrics: [
      { label: "Heatsink Surface", value: "174,183 mm²" },
      { label: "Temp Reduction", value: "Up to -15°C" },
      { label: "Thermal Compound", value: "Liquid Metal" },
    ],
    accent: "from-[#ff004c]/20 to-transparent",
    borderAccent: "hover:border-[#ff004c]/50",
    iconColor: "text-[#ff004c]",
    Icon: Fan,
  },
  {
    eyebrow: "ROG NEBULA DISPLAY",
    title: "240Hz QHD+ Clarity Built for Esports",
    description:
      "A 16:10 anti-glare panel with 90% screen-to-body ratio delivers buttery-smooth 240Hz motion, 3ms gray-to-gray response time, 500 nits brightness, and 100% DCI-P3 Pantone-validated color accuracy with NVIDIA G-SYNC & Dolby Vision.",
    metrics: [
      { label: "Refresh / Response", value: "240Hz / 3ms" },
      { label: "Color Gamut", value: "100% DCI-P3" },
      { label: "Peak Brightness", value: "500 Nits" },
    ],
    accent: "from-[#00e5ff]/20 to-transparent",
    borderAccent: "hover:border-[#00e5ff]/50",
    iconColor: "text-[#00e5ff]",
    Icon: MonitorPlay,
  },
  {
    eyebrow: "ESPORTS COMMAND DECK",
    title: "Translucent WASD + Built-In NumberPad",
    description:
      "Overstroke key actuation registers inputs earlier for faster combos, highlighted by frosted translucent WASD & Spacebar keys and 5 dedicated macro hotkeys. Tap NUMLK on the oversized glass trackpad to illuminate a full capacitive NumberPad.",
    metrics: [
      { label: "Key Durability", value: "20M+ Presses" },
      { label: "Lighting", value: "Per-Key Aura RGB" },
      { label: "Trackpad Tech", value: "Glass NumberPad" },
    ],
    accent: "from-[#8b5cf6]/20 to-transparent",
    borderAccent: "hover:border-[#8b5cf6]/50",
    iconColor: "text-[#8b5cf6]",
    Icon: Keyboard,
  },
  {
    eyebrow: "PRO CONNECTIVITY & ENDURANCE",
    title: "Battle-Station I/O & 90Wh All-Day Battery",
    description:
      "Hook up dual 4K displays, wired 2.5G esports ethernet, and studio peripherals without a dongle. When you unplug, a 90Wh battery with 100W USB-C Power Delivery charges from 0% to 50% in just 30 minutes.",
    metrics: [
      { label: "High-Speed Ports", value: "Thunderbolt 4" },
      { label: "Video Output", value: "HDMI 2.1 FRL" },
      { label: "Fast Charge", value: "50% in 30 min" },
    ],
    accent: "from-[#a3ff12]/20 to-transparent",
    borderAccent: "hover:border-[#a3ff12]/50",
    iconColor: "text-[#a3ff12]",
    Icon: Cable,
  },
];

export default function EngineeringSection() {
  return (
    <section
      id="engineering"
      className="rog-slash-overlay relative border-t border-white/10 bg-[#090b10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00e5ff]">
              // HARDWARE ARCHITECTURE
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Engineered to Stay Cool Under{" "}
              <span className="text-[#a3ff12]">Maximum Load</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono">
              <Wind className="h-3.5 w-3.5 text-[#00e5ff]" />
              0dB Ambient Mode
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono">
              <ShieldCheck className="h-3.5 w-3.5 text-[#a3ff12]" />
              MUX + Adv. Optimus
            </span>
          </div>
        </div>

        {/* 2x2 Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar) => {
            const Icon = pillar.Icon;
            return (
              <article
                key={pillar.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e121a] p-6 transition-all duration-300 sm:p-8 ${pillar.borderAccent}`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${pillar.accent} opacity-70 transition-opacity group-hover:opacity-100`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      {pillar.eyebrow}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/50">
                      <Icon className={`h-5 w-5 ${pillar.iconColor}`} />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                    {pillar.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-mono text-xs font-bold text-white sm:text-sm">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-500">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
