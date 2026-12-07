import { Layers } from "lucide-react";

const SPECS = [
  {
    group: "Processor & Graphics",
    items: [
      ["CPU", "Up to Intel Core Ultra 9 275HX / Intel Core i9-14900HX (24 Cores)"],
      ["GPU", "Up to NVIDIA GeForce RTX 4080 Laptop GPU (12GB GDDR6, 175W TGP)"],
      ["Graphics Switching", "MUX Switch + NVIDIA Advanced Optimus + DLSS 3.5"],
    ],
  },
  {
    group: "Display & Audio",
    items: [
      ["Panel", '16" 16:10 ROG Nebula QHD+ (2560×1600) 240Hz / 3ms, 500 nits'],
      ["Color & Sync", "100% DCI-P3, Pantone Validated, G-SYNC, Dolby Vision"],
      ["Audio", "Dual Smart Amp Speakers w/ Dolby Atmos + Two-Way AI Noise Cancelation"],
    ],
  },
  {
    group: "Thermal & Chassis",
    items: [
      ["Cooling System", "Tri-Fan Technology, Full-Width Rear Heatsink, 7 Heatpipes"],
      ["Thermal Compound", "Thermal Grizzly Conductonaut Extreme Liquid Metal"],
      ["Finish & Weight", "Eclipse Gray w/ Volt Green Accent · 2.50 kg (5.51 lbs)"],
    ],
  },
  {
    group: "Ports, Wireless & Battery",
    items: [
      ["I/O Ports", "1× Thunderbolt 4, 1× USB-C 3.2 Gen 2 (DP/100W PD), 2× USB-A 3.2 Gen 2, HDMI 2.1 FRL, RJ45 2.5G LAN, 3.5mm Audio"],
      ["Wireless", "Wi-Fi 6E (802.11ax) Triple Band 2×2 + Bluetooth 5.3"],
      ["Battery", "90Wh 4-Cell Li-ion · 100W USB-C Fast Charge (50% in 30 mins)"],
    ],
  },
];

export default function SpecsSection() {
  return (
    <section
      id="specs"
      className="relative border-t border-white/10 bg-[#07080b] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#ff004c]">
              // FULL SPECIFICATIONS
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Technical Matrix
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-[#a3ff12]" />
            Next.js 15 · Python FastAPI · PostgreSQL · Vercel Ready
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SPECS.map((section) => (
            <div
              key={section.group}
              className="rounded-2xl border border-white/10 bg-[#0d1016] p-6"
            >
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#00e5ff]">
                {section.group}
              </h3>
              <dl className="mt-4 divide-y divide-white/10">
                {section.items.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-3"
                  >
                    <dt className="font-mono text-xs font-semibold text-zinc-400 sm:col-span-4">
                      {label}
                    </dt>
                    <dd className="text-xs leading-relaxed text-zinc-200 sm:col-span-8">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
