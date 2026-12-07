"use client";

import type { ProductInquiry, ProductSpec } from "@/types/laptop";
import {
  AlertCircle,
  BookmarkCheck,
  Check,
  Copy,
  Database,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { FormEvent, useState } from "react";

interface ReserveSectionProps {
  product: ProductSpec | null;
  reservationCount: number;
  dbEngine: string | null;
  onReservationCreated?: (inquiry: ProductInquiry) => void;
}

const USE_CASES = [
  "300Hz Competitive Esports",
  "AAA Ray Tracing & DLSS 4 Gaming",
  "3D Rendering & 4K Video Editing",
  "Engineering / AI Development",
];

export default function ReserveSection({
  product,
  reservationCount,
  dbEngine,
  onReservationCreated,
}: ReserveSectionProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [useCase, setUseCase] = useState(USE_CASES[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<ProductInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const specRows: [string, string][] = product
    ? [
        ["Model / SKU", product.sku],
        ["Operating System", product.os],
        ["Processor (CPU)", product.cpu],
        ["Graphics (GPU)", product.gpu],
        ["Display", product.display],
        ["Memory (RAM)", product.ram],
        ["Storage", product.storage],
        ["Cooling System", product.cooling],
        ["Audio", product.audio],
        ["Battery", `${product.battery_wh}Wh 4-Cell Li-ion · 100W USB-C PD · 0–50% in 30 min`],
        ["Wireless & LAN", product.wireless],
        ["Dimensions & Weight", `${product.dimensions_cm} · ~${product.weight_kg} kg`],
      ]
    : [
        ["Model / SKU", "G615JMX-0071C14900HX"],
        ["Operating System", "Windows 11 Pro"],
        ["Processor (CPU)", "Intel® Core™ i9-14900HX (24 Cores / 32 Threads, up to 5.8 GHz)"],
        ["Graphics (GPU)", "NVIDIA® GeForce RTX™ 5060 Laptop GPU (8GB GDDR7, 115W Max TGP)"],
        ["Display", '16" 2.5K WQXGA (2560×1600) 16:10 ROG Nebula · 300Hz · 3ms · 100% DCI-P3'],
        ["Memory (RAM)", "DDR5-5600MHz SO-DIMM (2× Dual-Channel Upgradeable Slots, up to 64GB)"],
        ["Storage", "2TB M.2 NVMe™ PCIe® 4.0 SSD (+ Open Secondary M.2 Bay)"],
        ["Cooling System", "End-to-End Vapor Chamber · Full-Width Sandwiched Heatsink · Tri-Fan · Liquid Metal"],
        ["Audio", "Dual Smart Amp w/ Dolby Atmos · Hi-Res Certified · Two-Way AI Noise Cancelation"],
        ["Battery", "90Wh 4-Cell Li-ion · 100W USB-C PD · 0–50% in 30 min"],
        ["Wireless & LAN", "Wi-Fi 7 (802.11be) Tri-Band 2×2 · Bluetooth® 5.4 · 2.5G RJ45 LAN"],
        ["Dimensions & Weight", "35.4 × 26.8 × 2.28 ~ 3.08 cm · ~2.65 kg"],
      ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/py/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          use_case: useCase,
          notes: notes || undefined,
        }),
      });
      if (!res.ok) {
        throw new Error(`API returned ${res.status}`);
      }
      const created: ProductInquiry = await res.json();
      setTicket(created);
      onReservationCreated?.(created);
      setFullName("");
      setEmail("");
      setNotes("");
    } catch (err) {
      setError(
        err instanceof Error
          ? `Could not submit reservation (${err.message}).`
          : "Could not reach backend API."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyTicket = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="reserve"
      className="rog-grid-bg relative border-t border-white/10 bg-[#0F1115] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF004C]">
              OFFICIAL FACTORY CONFIGURATION // G615JMX-0071C14900HX
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Verified Spec Sheet &amp;{" "}
              <span className="text-[#FF004C]">Priority Reservation</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#181B22] px-4 py-2 font-mono text-xs text-zinc-300">
            <Database className="h-3.5 w-3.5 text-[#FF004C]" />
            <span>
              <strong className="text-white">{reservationCount}</strong> priority requests logged
              {dbEngine ? ` (${dbEngine === "postgresql" ? "PostgreSQL" : "FastAPI DB"})` : ""}
            </span>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Official Single-Model Spec Table */}
          <div className="rounded-2xl border border-white/15 bg-[#14171D] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF004C]">
                  SINGLE-SKU SPECIFICATION
                </span>
                <h3 className="mt-1 font-display text-lg font-extrabold text-white">
                  ASUS ROG Strix G16 (2025) — G615JMX-0071C14900HX
                </h3>
              </div>
              <ShieldCheck className="hidden h-6 w-6 text-[#FF004C] sm:block" />
            </div>

            <dl className="mt-2 divide-y divide-white/[0.08]">
              {specRows.map(([label, val]) => (
                <div
                  key={label}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="font-mono text-xs font-semibold text-zinc-400 sm:col-span-4">
                    {label}
                  </dt>
                  <dd className="text-xs leading-relaxed text-zinc-100 sm:col-span-8">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Priority Pre-Order / Stock Alert Form (Backed by FastAPI + PostgreSQL) */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#14171D] shadow-[0_24px_65px_rgba(0,0,0,0.6)] lg:col-span-5">
            <div className="aura-rgb-bar h-1 w-full" />
            <div className="p-6 sm:p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF004C]">
                PRIORITY STOCK &amp; PRE-ORDER ALERT
              </span>
              <h3 className="mt-1.5 font-display text-xl font-black uppercase text-white">
                Reserve G615JMX-0071C14900HX
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Register for official regional pricing, authorized ASUS retailer availability,
                and priority pre-order allocation for this exact model.
              </p>

              {error && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#FF004C]/50 bg-[#FF004C]/10 p-3 text-xs text-zinc-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF004C]" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="full-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                  >
                    Full Name *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Nguyen"
                    className="w-full rounded-lg border border-white/15 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#FF004C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-lg border border-white/15 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#FF004C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="use-case"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                  >
                    Primary Workload
                  </label>
                  <select
                    id="use-case"
                    value={useCase}
                    onChange={(e) => setUseCase(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white focus:border-[#FF004C] focus:outline-none"
                  >
                    {USE_CASES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                  >
                    Notes / Questions (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    maxLength={360}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ask about warranty, regional retailer availability, or RAM upgrade bundles..."
                    className="w-full rounded-lg border border-white/15 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#FF004C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rog-clip flex w-full items-center justify-center gap-2 bg-[#FF004C] px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_28px_rgba(255,0,76,0.45)] transition hover:bg-[#ff1f62] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting to FastAPI...
                    </>
                  ) : (
                    <>
                      <BookmarkCheck className="h-4 w-4" />
                      Request Priority Allocation
                    </>
                  )}
                </button>
              </form>

              {ticket && (
                <div className="mt-5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-400">
                      RESERVATION LOGGED
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyTicket(ticket.ticket_code)}
                      className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-black/40 px-2.5 py-1 font-mono text-[11px] font-bold text-white hover:bg-black/70"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          {ticket.ticket_code}
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-200">
                    Thank you, <strong>{ticket.full_name}</strong>! Your inquiry for{" "}
                    <span className="font-mono text-white">{ticket.sku}</span> ({ticket.use_case}
                    ) is saved in the database.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
