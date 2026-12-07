export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0C10] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="font-display text-sm font-black tracking-[0.16em] text-white">
              ASUS ROG STRIX G16 <span className="text-[#FF004C]">(2025)</span>
            </span>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              Official Product Showcase ·{" "}
              <strong className="text-zinc-200">G615JMX-0071C14900HX</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-wider text-zinc-400">
            <a href="#hero" className="transition hover:text-[#FF004C]">
              Overview
            </a>
            <a href="#performance" className="transition hover:text-[#FF004C]">
              Performance
            </a>
            <a href="#screen" className="transition hover:text-[#FF004C]">
              Screen
            </a>
            <a href="#ports" className="transition hover:text-[#FF004C]">
              Ports
            </a>
            <a href="#reserve" className="transition hover:text-[#FF004C]">
              Reserve
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 font-mono text-[11px] text-zinc-500 sm:flex-row">
          <span>ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX</span>
          <span>Republic of Gamers · Eclipse Gray Edition</span>
        </div>
      </div>
    </footer>
  );
}
