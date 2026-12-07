"use client";

import { useEffect, useRef, useState } from "react";

const SECTION_LINKS = [
  { id: "hero", href: "#hero", label: "Overview" },
  { id: "performance", href: "#performance", label: "Performance" },
  { id: "screen", href: "#screen", label: "Screen" },
  { id: "cooling", href: "#cooling", label: "Cooling" },
  { id: "audio", href: "#audio", label: "Audio" },
  { id: "battery", href: "#battery", label: "Battery" },
  { id: "software", href: "#software", label: "Software" },
  { id: "ports", href: "#ports", label: "Ports" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const isProgrammaticScrollRef = useRef(false);
  const scrollIdleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const sectionIds = [...SECTION_LINKS.map((l) => l.id), "reserve"];

    const updateActiveFromScrollPosition = () => {
      const scrollMarker = window.scrollY + 140;
      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const unlockProgrammaticScroll = () => {
      isProgrammaticScrollRef.current = false;
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
        scrollIdleTimerRef.current = null;
      }
    };

    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) {
        if (scrollIdleTimerRef.current !== null) {
          window.clearTimeout(scrollIdleTimerRef.current);
        }
        scrollIdleTimerRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
          scrollIdleTimerRef.current = null;
        }, 160);
        return;
      }
      updateActiveFromScrollPosition();
    };

    const handleManualInput = () => {
      if (isProgrammaticScrollRef.current) {
        unlockProgrammaticScroll();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(
          e.key
        )
      ) {
        handleManualInput();
      }
    };

    updateActiveFromScrollPosition();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", unlockProgrammaticScroll, { passive: true });
    window.addEventListener("wheel", handleManualInput, { passive: true });
    window.addEventListener("touchstart", handleManualInput, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", unlockProgrammaticScroll);
      window.removeEventListener("wheel", handleManualInput);
      window.removeEventListener("touchstart", handleManualInput);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (id: string) => {
    isProgrammaticScrollRef.current = true;
    if (scrollIdleTimerRef.current !== null) {
      window.clearTimeout(scrollIdleTimerRef.current);
    }
    scrollIdleTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      scrollIdleTimerRef.current = null;
    }, 900);
    setActiveId(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0F1115]/90 backdrop-blur-xl">
      <div className="aura-rgb-bar h-[2px] w-full" />

      {/* Main Top Bar */}
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={() => handleNavClick("hero")}
          className="shrink-0 font-display text-sm font-black tracking-[0.16em] text-white transition-opacity hover:opacity-90 sm:text-base"
        >
          ROG STRIX G16 <span className="text-[#FF004C]">(2025)</span>
        </a>

        {/* Anchor Navigation (Wide Desktop) */}
        <nav
          aria-label="Section navigation"
          className="hidden items-center gap-1.5 xl:flex"
        >
          {SECTION_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "bg-[#FF004C]/15 text-[#FF004C] ring-1 ring-[#FF004C]/50"
                    : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Persistent Reserve CTA */}
        <a
          href="#reserve"
          onClick={() => handleNavClick("reserve")}
          className={`rog-clip-sm shrink-0 whitespace-nowrap px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white transition ${
            activeId === "reserve"
              ? "bg-[#ff2b6b] shadow-[0_0_32px_rgba(255,0,76,0.75)] ring-1 ring-white/40"
              : "bg-[#FF004C] shadow-[0_0_24px_rgba(255,0,76,0.4)] hover:bg-[#ff1f62] hover:shadow-[0_0_32px_rgba(255,0,76,0.65)]"
          }`}
        >
          Reserve &amp; Specs
        </a>
      </div>

      {/* Slim Sub-Nav Strip for Tablet / Smaller Viewports */}
      <div className="border-t border-white/[0.06] bg-[#14171D]/90 xl:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-x-auto px-4 py-2 sm:px-6">
          {SECTION_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "bg-[#FF004C]/15 text-[#FF004C] ring-1 ring-[#FF004C]/50"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
