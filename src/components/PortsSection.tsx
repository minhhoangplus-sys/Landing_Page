"use client";

import { Cable, Network, Usb, Wifi } from "lucide-react";
import { useState } from "react";

type ChassisAngle = "left" | "right" | "rear";

interface PortPin {
  id: string;
  label: string;
  short: string;
  bandwidth: string;
  details: string;
  posPct: number;
}

const CHASSIS_PORTS: Record<ChassisAngle, { title: string; subtitle: string; ports: PortPin[] }> = {
  left: {
    title: "Left Edge — Primary High-Speed Display, Power & Networking",
    subtitle: "Keeps power, HDMI, Ethernet, and Thunderbolt cables neatly off your mouse side.",
    ports: [
      {
        id: "dc",
        label: "DC Power Input (280W)",
        short: "DC IN",
        bandwidth: "280W Full-Power AC",
        details: "Delivers full 115W RTX 5060 + Intel Core i9-14900HX Turbo headroom with rapid 30-min 50% charge.",
        posPct: 12,
      },
      {
        id: "lan",
        label: "2.5G RJ-45 Ethernet LAN",
        short: "2.5G LAN",
        bandwidth: "2.5 Gbps Wired",
        details: "Full-size RJ45 gigabit-plus ethernet port for zero-jitter tournament play and ultra-fast NAS transfers.",
        posPct: 26,
      },
      {
        id: "hdmi",
        label: "HDMI 2.1 FRL Output",
        short: "HDMI 2.1",
        bandwidth: "48 Gbps · 4K@120Hz / 8K@60Hz",
        details: "Connect high-refresh external OLED gaming monitors or 4K/8K living room TVs without adapters.",
        posPct: 40,
      },
      {
        id: "tb4",
        label: "Thunderbolt™ 4 (Type-C)",
        short: "TB4 40G",
        bandwidth: "40 Gbps · DP · PD · G-SYNC",
        details: "Supports DisplayPort™ output, G-SYNC external displays, 100W Power Delivery, and high-speed external NVMe docks.",
        posPct: 55,
      },
      {
        id: "usbc",
        label: "USB 3.2 Gen 2 Type-C",
        short: "USB-C 10G",
        bandwidth: "10 Gbps · DP · 100W PD",
        details: "Secondary versatile USB-C port with DisplayPort video out and 100W USB-C travel charging support.",
        posPct: 69,
      },
      {
        id: "usba-l",
        label: "USB 3.2 Gen 2 Type-A",
        short: "USB-A #1",
        bandwidth: "10 Gbps SuperSpeed",
        details: "High-speed Type-A port for capture cards, external SSDs, or wired tournament keyboards.",
        posPct: 81,
      },
      {
        id: "audio",
        label: "3.5mm Combo Audio Jack",
        short: "3.5mm",
        bandwidth: "Hi-Res Audio Certified",
        details: "Drives studio-grade gaming headsets and IEMs with lossless Hi-Res audio output + mic input.",
        posPct: 91,
      },
    ],
  },
  right: {
    title: "Right Edge — Clean Peripheral Access (Zero Hot Exhaust)",
    subtitle: "Two fast USB-A ports positioned cleanly with zero side exhaust blowing onto your mouse hand.",
    ports: [
      {
        id: "usba-r1",
        label: "USB 3.2 Gen 2 Type-A (#2)",
        short: "USB-A #2",
        bandwidth: "10 Gbps SuperSpeed",
        details: "Ideal for low-latency 8KHz wireless gaming mouse receivers or wired esports mice.",
        posPct: 36,
      },
      {
        id: "usba-r2",
        label: "USB 3.2 Gen 2 Type-A (#3)",
        short: "USB-A #3",
        bandwidth: "10 Gbps SuperSpeed",
        details: "Connect USB microphones, stream decks, controllers, or flash storage without a USB hub.",
        posPct: 62,
      },
    ],
  },
  rear: {
    title: "Rear Edge — Full-Width Thermal Exhaust & Aura Lightbar",
    subtitle: "100% dedicated to sandwiched copper-fin cooling exhaust so your workspace stays cool and quiet.",
    ports: [
      {
        id: "exhaust-left",
        label: "Left Rear Copper Fin Exhaust",
        short: "EXHAUST L",
        bandwidth: "0.1mm Copper Fins",
        details: "Channels heated air from the End-to-End Vapor Chamber cleanly behind the display hinge.",
        posPct: 24,
      },
      {
        id: "exhaust-center",
        label: "Center Sandwiched Heatsink Vent",
        short: "FULL-SPAN VENT",
        bandwidth: "Tri-Fan Push-Through",
        details: "Full-width rear fin stack eliminates cramped side vents and maximizes sustained 115W boost.",
        posPct: 50,
      },
      {
        id: "exhaust-right",
        label: "Wraparound Aura Sync Lightbar",
        short: "AURA BAR",
        bandwidth: "Full-Surround RGB",
        details: "Iconic 2025 Strix chassis underglow synchronized via Armoury Crate Aura Sync.",
        posPct: 76,
      },
    ],
  },
};

export default function PortsSection() {
  const [angle, setAngle] = useState<ChassisAngle>("left");
  const [selectedPort, setSelectedPort] = useState<PortPin>(CHASSIS_PORTS.left.ports[3]);

  const handleAngleChange = (nextAngle: ChassisAngle) => {
    setAngle(nextAngle);
    setSelectedPort(CHASSIS_PORTS[nextAngle].ports[0]);
  };

  const currentView = CHASSIS_PORTS[angle];

  return (
    <section
      id="ports"
      className="relative border-t border-white/10 bg-[#14171D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
              07 // PORTS &amp; CONNECTIVITY · G615JMX-0071C14900HX I/O
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Ditch the Dongles.{" "}
              <span className="text-[#FF004C]">Plug Straight Into Victory.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Anchor a full multi-monitor battle station with Thunderbolt™ 4, HDMI 2.1 FRL,
              three 10Gbps USB-A ports, 2.5G Ethernet, and next-gen Wi-Fi 7—zero hubs required.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["HDMI 2.1 FRL", "Thunderbolt 4 (40Gbps)", "2.5G Ethernet", "Wi-Fi 7 & BT 5.4"].map(
              (pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/10 bg-[#0F1115] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-200"
                >
                  {pill}
                </span>
              )
            )}
          </div>
        </div>

        {/* Interactive 3-Angle Chassis I/O Diagram */}
        <div className="mt-12 rounded-2xl border border-white/15 bg-[#0F1115] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-base font-bold uppercase text-white sm:text-lg">
                {currentView.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-400">{currentView.subtitle}</p>
            </div>

            {/* 3-Angle Selector */}
            <div className="inline-flex shrink-0 rounded-xl border border-white/10 bg-[#181B22] p-1">
              {(
                [
                  { key: "left", label: "Left Edge (7)" },
                  { key: "right", label: "Right Edge (2)" },
                  { key: "rear", label: "Rear Edge" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleAngleChange(tab.key)}
                  className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                    angle === tab.key
                      ? "bg-[#FF004C] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Stylized Chassis Edge Strip */}
          <div className="mt-8 rounded-xl border border-white/10 bg-[#14171D] px-4 py-10 sm:px-8">
            <div className="relative mx-auto h-16 max-w-4xl rounded-xl border-2 border-zinc-700 bg-gradient-to-b from-[#232834] to-[#151820] shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
              {/* Subtle underside Aura accent */}
              <div className="aura-rgb-bar absolute inset-x-4 -bottom-0.5 h-1 rounded-full opacity-80" />

              {currentView.ports.map((port) => {
                const isSelected = selectedPort.id === port.id;
                return (
                  <button
                    key={port.id}
                    type="button"
                    onClick={() => setSelectedPort(port)}
                    style={{ left: `${port.posPct}%` }}
                    className={`group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border px-2 py-1.5 font-mono text-[10px] font-bold transition-all sm:px-3 ${
                      isSelected
                        ? "z-10 scale-110 border-white bg-[#FF004C] text-white shadow-[0_0_22px_rgba(255,0,76,0.85)]"
                        : "border-zinc-500 bg-[#0B0D11] text-zinc-200 hover:border-[#FF004C] hover:text-white"
                    }`}
                  >
                    {port.short}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Click any port hotspot on the chassis edge to inspect exact bandwidth &amp; capability
            </p>
          </div>

          {/* Selected Port Spec Detail Card */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#FF004C]/35 bg-[#181B22] p-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF004C]">
                {selectedPort.bandwidth}
              </span>
              <h4 className="mt-1 font-display text-lg font-bold text-white">
                {selectedPort.label}
              </h4>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {selectedPort.details}
              </p>
            </div>
            <div className="shrink-0 rounded-lg border border-white/10 bg-[#0F1115] px-4 py-2.5 font-mono text-xs text-zinc-300">
              POSITION: <strong className="uppercase text-white">{angle} edge</strong>
            </div>
          </div>
        </div>

        {/* 3 Connectivity Proof Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
            <Usb className="h-5 w-5 text-[#FF004C]" />
            <h3 className="mt-4 font-display text-base font-bold uppercase text-white">
              High-Speed Data &amp; Display I/O
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              <strong className="text-white">1× Thunderbolt™ 4</strong> (40Gbps, DP, PD,
              G-SYNC), <strong className="text-white">1× USB-C 3.2 Gen 2</strong> (DP + 100W
              PD), <strong className="text-white">1× HDMI 2.1 FRL</strong>, and{" "}
              <strong className="text-white">3× USB-A 3.2 Gen 2</strong> (10Gbps).
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
            <Wifi className="h-5 w-5 text-[#FF004C]" />
            <h3 className="mt-4 font-display text-base font-bold uppercase text-white">
              Wi-Fi 7 &amp; 2.5G Tournament LAN
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Next-generation <strong className="text-white">Wi-Fi 7 (802.11be)</strong>{" "}
              tri-band 2×2 wireless + <strong className="text-white">Bluetooth® 5.4</strong>{" "}
              alongside a dedicated <strong className="text-white">2.5GbE RJ-45</strong> wired
              port for ultra-low ping stability.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#181B22] p-6">
            <div className="flex items-center gap-2">
              <Cable className="h-5 w-5 text-[#FF004C]" />
              <Network className="h-4 w-4 text-zinc-500" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold uppercase text-white">
              Battle-Station Ergonomics
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Heavy cables (power, 2.5G LAN, HDMI 2.1, Thunderbolt 4) stay cleanly routed on the
              left side while the right mouse area stays unobstructed and cool.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
