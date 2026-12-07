import { Eye, Monitor, Sparkles } from "lucide-react";

const SCREEN_STATS = [
  { value: "300Hz 2.5K", label: "2560×1600 ROG Nebula" },
  { value: "3ms G2G", label: "NVIDIA G-SYNC Ready" },
  { value: "100% DCI-P3", label: "Pantone® · 500 Nits" },
  { value: "16:10 ACR", label: "Anti-Glare Low-Reflection" },
];

export default function ScreenSection() {
  return (
    <section
      id="screen"
      className="rog-slash-overlay relative border-t border-white/10 bg-[#0F1115] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              See Every Frame{" "}
              <span className="text-[#FF004C]">Before Your Rivals Do.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Esports-caliber 300Hz motion clarity meets cinema-grade 2.5K color precision on a
              16:10 anti-glare low-reflection ROG Nebula panel with ACR technology.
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

        {/* Display Visual Showcase + 3 Screen Pillars */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          {/* Official ROG Display Visual */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_24px_70px_rgba(0,0,0,0.6)] lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/Screen_Rog.png"
              alt="ASUS ROG Strix G16 Dynamic Display with ACR Technology and NVIDIA G-SYNC"
              className="block h-auto w-full object-contain"
            />
          </div>

          {/* 3 Screen Pillars */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Monitor className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Speed &amp; Motion Clarity
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                A blistering <strong className="text-white">300Hz refresh rate</strong> and{" "}
                <strong className="text-white">3ms gray-to-gray</strong> response with{" "}
                <strong className="text-white">NVIDIA® G-SYNC®</strong> eliminates tearing,
                stutter, and ghosting during snap flick shots.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Panel Quality &amp; Color Accuracy
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                2.5K WQXGA (<strong className="text-white">2560×1600</strong>) IPS-level ROG
                Nebula panel with <strong className="text-white">500 nits</strong> peak
                brightness, <strong className="text-white">100% DCI-P3</strong> gamut,{" "}
                <strong className="text-white">Pantone® Validation</strong>, and Dolby Vision
                HDR.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
              <div className="flex items-center gap-2.5">
                <Eye className="h-5 w-5 text-[#FF004C]" />
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Ergonomics &amp; ACR Anti-Glare Film
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Tall <strong className="text-white">16:10 aspect ratio</strong> gives extra
                vertical HUD and timeline space inside ultra-thin bezels, backed by{" "}
                <strong className="text-white">Ambient Contrast Ratio (ACR)</strong> dual-layer
                film to cut ambient glare and boost contrast in marathon sessions.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
