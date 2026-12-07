import { ArrowDownRight, Cpu, HardDrive, Monitor, ShieldCheck, Zap } from "lucide-react";

const HERO_SPECS = [
  { icon: Cpu, value: "Core i9-14900HX", label: "24 Cores / 32 Threads · 5.8 GHz" },
  { icon: Zap, value: "RTX 5060 · 115W", label: "8GB GDDR7 · DLSS 4 Multi Frame Gen" },
  { icon: Monitor, value: '16" 2.5K 300Hz', label: "ROG Nebula · 3ms · 100% DCI-P3" },
  { icon: HardDrive, value: "512GB–2TB SSD", label: "PCIe 4.0 NVMe · Dual M.2 Slots" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="rog-grid-bg relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Signature single-accent radial glow */}
      <div className="pointer-events-none absolute -top-28 left-1/3 h-[440px] w-[520px] rounded-full bg-[#FF004C]/16 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[280px] w-[420px] rounded-full bg-[#FF004C]/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Identity & Value Proposition */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF004C]/40 bg-[#FF004C]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF5C8A]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FF004C]" />
              MODEL: G615JMX-0071C14900HX
            </div>

            <h1 className="mt-5 font-display text-4xl font-black uppercase leading-[1.06] tracking-tight text-white sm:text-5xl">
              ASUS ROG Strix G16{" "}
              <span className="text-[#FF004C]">(2025)</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Purpose-built around the{" "}
              <strong className="text-white">Intel® Core™ i9-14900HX</strong>, full-wattage{" "}
              <strong className="text-white">115W NVIDIA® GeForce RTX™ 5060</strong>, and a{" "}
              <strong className="text-white">300Hz 2.5K ROG Nebula Display</strong> with{" "}
              <strong className="text-white">512GB to 2TB NVMe Gen 4 storage</strong>. Every watt, vent,
              and port engineered to turn raw specs into in-game dominance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#performance"
                className="rog-clip group inline-flex items-center gap-2 bg-[#FF004C] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.15em] text-white shadow-[0_0_28px_rgba(255,0,76,0.45)] transition hover:bg-[#ff1f62] hover:shadow-[0_0_38px_rgba(255,0,76,0.65)]"
              >
                Explore Features
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#reserve"
                className="rog-clip inline-flex items-center gap-2 border border-white/15 bg-[#181B22] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.15em] text-zinc-200 transition hover:border-[#FF004C]/60 hover:text-white"
              >
                Reserve This Model
              </a>
            </div>

            {/* 4-Card Exact Factory Spec Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {HERO_SPECS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.value}
                    className="rounded-xl border border-white/10 bg-[#181B22]/90 p-3.5 transition hover:border-[#FF004C]/40"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0 text-[#FF004C]" />
                      <span className="font-mono text-xs font-bold text-white">{item.value}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-400">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Product Showcase Card */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#14171D] p-3 shadow-[0_28px_85px_rgba(0,0,0,0.7)]">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[11px] text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FF004C]" />
                  ASUS ROG STRIX G16 (2025) · G615JMX-0071C14900HX
                </span>
                <span className="text-zinc-300">WINDOWS 11 PRO · ECLIPSE GRAY</span>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rog-strix-g16.jpg"
                  alt="ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX Eclipse Gray gaming laptop"
                  className="block h-auto w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200">
                  <span className="rounded bg-black/75 px-2.5 py-1 backdrop-blur">
                    End-to-End Vapor Chamber · Tri-Fan
                  </span>
                  <span className="rounded bg-[#FF004C]/90 px-2.5 py-1 font-bold text-white">
                    300Hz 2.5K Nebula · Up to 2TB SSD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
