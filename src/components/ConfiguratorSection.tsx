"use client";

import type {
  ConfigCategory,
  ConfigSelection,
  ConfigureResponse,
  LaptopCatalogResponse,
  SavedBuild,
} from "@/types/laptop";
import {
  AlertCircle,
  BookmarkCheck,
  Check,
  Copy,
  Cpu,
  Database,
  Gauge,
  HardDrive,
  Loader2,
  MemoryStick,
  Monitor,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Zap,
} from "lucide-react";
import { FormEvent, useCallback, useEffect, useState } from "react";

interface ConfiguratorSectionProps {
  onDbEngineDetected?: (engine: string) => void;
}

const CATEGORY_META: {
  key: ConfigCategory;
  title: string;
  subtitle: string;
  Icon: typeof Cpu;
}[] = [
  {
    key: "cpu",
    title: "01. Processor (CPU)",
    subtitle: "Desktop-class Intel HX silicon",
    Icon: Cpu,
  },
  {
    key: "gpu",
    title: "02. Graphics (GPU)",
    subtitle: "NVIDIA GeForce RTX with MUX Switch & DLSS 3.5",
    Icon: Zap,
  },
  {
    key: "ram",
    title: "03. Memory (RAM)",
    subtitle: "Dual-channel DDR5-5600MHz SO-DIMM",
    Icon: MemoryStick,
  },
  {
    key: "storage",
    title: "04. NVMe Storage",
    subtitle: "PCIe Gen 4.0 solid-state speed",
    Icon: HardDrive,
  },
  {
    key: "display",
    title: "05. Display Panel",
    subtitle: "16:10 anti-glare high-refresh panel",
    Icon: Monitor,
  },
];

const SELECTION_KEY_MAP: Record<ConfigCategory, keyof ConfigSelection> = {
  cpu: "cpu_code",
  gpu: "gpu_code",
  ram: "ram_code",
  storage: "storage_code",
  display: "display_code",
};

function badgeStyle(badge: string | null): string {
  if (!badge) return "";
  const upper = badge.toUpperCase();
  if (upper.includes("FLAGSHIP") || upper.includes("MAX")) {
    return "border-[#ff004c]/50 bg-[#ff004c]/15 text-[#ff5c8a]";
  }
  if (upper.includes("NEBULA") || upper.includes("CREATOR")) {
    return "border-[#00e5ff]/50 bg-[#00e5ff]/15 text-[#00e5ff]";
  }
  if (upper.includes("RECOMMENDED") || upper.includes("BEST")) {
    return "border-[#a3ff12]/50 bg-[#a3ff12]/15 text-[#a3ff12]";
  }
  return "border-white/15 bg-white/5 text-zinc-400";
}

export default function ConfiguratorSection({
  onDbEngineDetected,
}: ConfiguratorSectionProps) {
  const [catalog, setCatalog] = useState<LaptopCatalogResponse | null>(null);
  const [selection, setSelection] = useState<ConfigSelection | null>(null);
  const [quote, setQuote] = useState<ConfigureResponse | null>(null);
  const [savedBuilds, setSavedBuilds] = useState<SavedBuild[]>([]);

  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Save build form state
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState<SavedBuild | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const loadCatalogAndBuilds = useCallback(async () => {
    setLoadingCatalog(true);
    setError(null);
    try {
      const [catRes, buildsRes] = await Promise.all([
        fetch("/api/py/laptop", { cache: "no-store" }),
        fetch("/api/py/builds?limit=6", { cache: "no-store" }),
      ]);
      if (!catRes.ok) {
        throw new Error(`API returned ${catRes.status}`);
      }
      const catData: LaptopCatalogResponse = await catRes.json();
      setCatalog(catData);
      onDbEngineDetected?.(catData.db_engine);

      const defaults = catData.default_selection;
      setSelection({
        cpu_code: defaults.cpu,
        gpu_code: defaults.gpu,
        ram_code: defaults.ram,
        storage_code: defaults.storage,
        display_code: defaults.display,
      });

      if (buildsRes.ok) {
        const buildsData: SavedBuild[] = await buildsRes.json();
        setSavedBuilds(buildsData);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? `Could not connect to FastAPI backend (${err.message}). Make sure uvicorn is running on port 8000.`
          : "Could not reach the FastAPI backend."
      );
    } finally {
      setLoadingCatalog(false);
    }
  }, [onDbEngineDetected]);

  useEffect(() => {
    loadCatalogAndBuilds();
  }, [loadCatalogAndBuilds]);

  // Recalculate live authoritative pricing & benchmarks from FastAPI + Postgres on every change
  useEffect(() => {
    if (!selection) return;
    let cancelled = false;

    async function computePrice() {
      setCalculating(true);
      try {
        const res = await fetch("/api/py/configure", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(selection),
        });
        if (!res.ok) throw new Error(`Configure failed (${res.status})`);
        const data: ConfigureResponse = await res.json();
        if (!cancelled) {
          setQuote(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to calculate configuration"
          );
        }
      } finally {
        if (!cancelled) {
          setCalculating(false);
        }
      }
    }

    computePrice();
    return () => {
      cancelled = true;
    };
  }, [selection]);

  const handleSelectOption = (category: ConfigCategory, code: string) => {
    setJustSaved(null);
    setSelection((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        [SELECTION_KEY_MAP[category]]: code,
      };
    });
  };

  const handleResetToRecommended = () => {
    if (!catalog) return;
    setJustSaved(null);
    const d = catalog.default_selection;
    setSelection({
      cpu_code: d.cpu,
      gpu_code: d.gpu,
      ram_code: d.ram,
      storage_code: d.storage,
      display_code: d.display,
    });
  };

  const handleLoadSavedBuild = (build: SavedBuild) => {
    setJustSaved(null);
    setSelection({
      cpu_code: build.cpu_code,
      gpu_code: build.gpu_code,
      ram_code: build.ram_code,
      storage_code: build.storage_code,
      display_code: build.display_code,
    });
    const el = document.getElementById("configurator-top");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSaveBuild = async (e: FormEvent) => {
    e.preventDefault();
    if (!selection) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/py/builds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...selection,
          customer_name: customerName || undefined,
          customer_email: customerEmail || undefined,
          notes: notes || undefined,
        }),
      });
      if (!res.ok) {
        throw new Error(`Could not save build (${res.status})`);
      }
      const created: SavedBuild = await res.json();
      setJustSaved(created);
      setSavedBuilds((prev) => [created, ...prev.slice(0, 5)]);
      setCustomerName("");
      setCustomerEmail("");
      setNotes("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save build");
    } finally {
      setSaving(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section
      id="configurator"
      className="rog-grid-bg relative border-t border-white/10 bg-[#090c12] py-20 sm:py-28"
    >
      <div
        id="configurator-top"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#ff004c]">
              <Database className="h-3.5 w-3.5" />
              LIVE FULL-STACK CONFIGURATOR
            </div>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Build Your <span className="text-[#00e5ff]">ROG Strix G16</span>
            </h2>
            <p className="mt-3 text-sm text-zinc-400 sm:text-base">
              Every hardware tier, live price, FPS estimate, and saved build code is computed
              in real time by <span className="font-mono text-zinc-200">Python FastAPI</span>{" "}
              and stored in{" "}
              <span className="font-mono text-zinc-200">
                {catalog?.db_engine === "postgresql"
                  ? "PostgreSQL"
                  : "SQLAlchemy (PostgreSQL-ready)"}
              </span>
              .
            </p>
          </div>

          {catalog && (
            <button
              type="button"
              onClick={handleResetToRecommended}
              className="inline-flex items-center gap-2 self-start rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-semibold text-zinc-300 transition hover:border-[#a3ff12]/60 hover:text-[#a3ff12]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Recommended Spec
            </button>
          )}
        </div>

        {/* Error banner */}
        {error && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#ff004c]/50 bg-[#ff004c]/10 p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff004c]" />
              <div>
                <p className="text-sm font-semibold text-white">Backend Connection Notice</p>
                <p className="mt-0.5 text-xs text-zinc-300">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={loadCatalogAndBuilds}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#ff004c] px-3.5 py-2 font-mono text-xs font-bold text-white hover:bg-[#ff1f62]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry API
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loadingCatalog && !catalog && (
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-36 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
                />
              ))}
            </div>
            <div className="h-[480px] animate-pulse rounded-2xl border border-white/10 bg-white/[0.03] lg:col-span-5" />
          </div>
        )}

        {/* Main Configurator Grid */}
        {catalog && selection && (
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Option Pickers */}
            <div className="space-y-8 lg:col-span-7">
              {CATEGORY_META.map(({ key, title, subtitle, Icon }) => {
                const options = catalog.options_by_category[key] || [];
                const selectedCode = selection[SELECTION_KEY_MAP[key]];

                return (
                  <div
                    key={key}
                    className="rounded-2xl border border-white/10 bg-[#0d1118]/90 p-5 sm:p-6"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                          <Icon className="h-4 w-4 text-[#00e5ff]" />
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white sm:text-base">
                            {title}
                          </h3>
                          <p className="text-xs text-zinc-400">{subtitle}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3">
                      {options.map((opt) => {
                        const isSelected = selectedCode === opt.code;
                        return (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() => handleSelectOption(key, opt.code)}
                            className={`group relative flex w-full flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-all sm:flex-row sm:items-center ${
                              isSelected
                                ? "border-[#ff004c] bg-gradient-to-r from-[#ff004c]/15 via-[#ff004c]/5 to-transparent shadow-[0_0_24px_rgba(255,0,76,0.18)]"
                                : "border-white/10 bg-[#121722]/75 hover:border-white/25 hover:bg-[#171d2b]"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                                  isSelected
                                    ? "border-[#ff004c] bg-[#ff004c] text-white"
                                    : "border-zinc-600 bg-black/40"
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                              </span>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-bold text-white">
                                    {opt.label}
                                  </span>
                                  {opt.badge && (
                                    <span
                                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${badgeStyle(
                                        opt.badge
                                      )}`}
                                    >
                                      {opt.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-xs text-zinc-400">{opt.spec_detail}</p>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center justify-between gap-2 pl-8 sm:flex-col sm:items-end sm:pl-0">
                              <span
                                className={`font-mono text-sm font-bold ${
                                  opt.price_delta === 0
                                    ? "text-[#a3ff12]"
                                    : isSelected
                                      ? "text-white"
                                      : "text-zinc-200"
                                }`}
                              >
                                {opt.price_delta === 0
                                  ? "Included"
                                  : `+$${opt.price_delta.toLocaleString("en-US")}`}
                              </span>
                              {opt.tdp_watts > 0 && (
                                <span className="font-mono text-[10px] text-zinc-500">
                                  {opt.tdp_watts}W TDP
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Sticky Column: Live Pricing, Benchmarks & Save to DB */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0e121a] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                <div className="aura-rgb-bar h-1 w-full" />

                <div className="p-6">
                  {/* Price Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                        YOUR CUSTOM STRIX G16
                      </p>
                      <div className="mt-1 flex items-baseline gap-2.5">
                        <span className="font-display text-3xl font-black text-white sm:text-4xl">
                          $
                          {quote
                            ? quote.total_price.toLocaleString("en-US")
                            : catalog.laptop.base_price.toLocaleString("en-US")}
                        </span>
                        {calculating && (
                          <Loader2 className="h-4 w-4 animate-spin text-[#00e5ff]" />
                        )}
                      </div>
                      {quote && (
                        <p className="mt-1 font-mono text-xs text-zinc-400">
                          Est.{" "}
                          <span className="text-[#a3ff12]">
                            ${quote.monthly_estimate_12m.toFixed(2)}/mo
                          </span>{" "}
                          for 12 mos · Base ${quote.base_price.toLocaleString("en-US")} + $
                          {quote.upgrades_total.toLocaleString("en-US")} upgrades
                        </p>
                      )}
                    </div>

                    {quote && (
                      <div className="rounded-xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3 py-2 text-center">
                        <span className="font-mono block text-[10px] uppercase tracking-wider text-[#00e5ff]">
                          ROG INDEX
                        </span>
                        <span className="font-display text-2xl font-black text-white">
                          {quote.performance_index}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-400">/100</span>
                      </div>
                    )}
                  </div>

                  {/* Live Benchmarks from FastAPI */}
                  {quote && (
                    <div className="mt-6 rounded-xl border border-white/10 bg-black/45 p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                          <Gauge className="h-3.5 w-3.5 text-[#ff004c]" />
                          Estimated 1440p Benchmarks
                        </span>
                        <span className="font-mono text-[10px] text-[#a3ff12]">
                          {quote.benchmarks.total_system_tdp_watts}W Combined TDP
                        </span>
                      </div>

                      <div className="space-y-3">
                        {/* Cyberpunk 2077 */}
                        <div>
                          <div className="flex justify-between font-mono text-xs">
                            <span className="text-zinc-300">Cyberpunk 2077 (QHD+ Ultra DLSS)</span>
                            <span className="font-bold text-[#ff004c]">
                              {quote.benchmarks.cyberpunk_1440p_ultra_fps} FPS
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#ff004c] to-[#f43f5e] transition-all duration-500"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.round((quote.benchmarks.cyberpunk_1440p_ultra_fps / 180) * 100)
                                )}%`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Valorant */}
                        <div>
                          <div className="flex justify-between font-mono text-xs">
                            <span className="text-zinc-300">Valorant (QHD+ Competitive)</span>
                            <span className="font-bold text-[#00e5ff]">
                              {quote.benchmarks.valorant_1440p_fps} FPS
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#00e5ff] to-[#3b82f6] transition-all duration-500"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.round((quote.benchmarks.valorant_1440p_fps / 560) * 100)
                                )}%`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Blender */}
                        <div>
                          <div className="flex justify-between font-mono text-xs">
                            <span className="text-zinc-300">Blender 3D GPU Render Score</span>
                            <span className="font-bold text-[#a3ff12]">
                              {quote.benchmarks.blender_render_score.toLocaleString("en-US")} pts
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#a3ff12] to-[#22c55e] transition-all duration-500"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.round((quote.benchmarks.blender_render_score / 6200) * 100)
                                )}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[10px] text-zinc-400">
                        Thermal Profile: {quote.benchmarks.thermal_tier}
                      </p>
                    </div>
                  )}

                  {/* Selected Specs Summary */}
                  {quote && (
                    <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                      {quote.line_items.map((item) => (
                        <div
                          key={item.code}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-zinc-400">
                            <span className="font-mono uppercase text-zinc-500">
                              {item.category}:
                            </span>{" "}
                            <span className="text-zinc-200">{item.short_label}</span>
                          </span>
                          <span className="font-mono text-zinc-300">
                            {item.price_delta === 0
                              ? "Incl."
                              : `+$${item.price_delta.toLocaleString("en-US")}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Save / Reserve Custom Build Form (Writes to PostgreSQL via FastAPI) */}
                  <form
                    onSubmit={handleSaveBuild}
                    className="mt-6 space-y-3 border-t border-white/10 pt-5"
                  >
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a3ff12]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Save & Reserve Custom Build
                    </p>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your name or gamertag"
                        maxLength={120}
                        className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-[#00e5ff] focus:outline-none"
                      />
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="Email (optional)"
                        maxLength={160}
                        className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>

                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Build note (e.g., Valorant 240Hz tournament rig)"
                      maxLength={320}
                      className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-[#00e5ff] focus:outline-none"
                    />

                    <button
                      type="submit"
                      disabled={saving || calculating}
                      className="rog-clip flex w-full items-center justify-center gap-2 bg-[#ff004c] px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_28px_rgba(255,0,76,0.45)] transition hover:bg-[#ff1f62] disabled:opacity-60"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Saving Build to Database...
                        </>
                      ) : (
                        <>
                          <BookmarkCheck className="h-4 w-4" />
                          Save Custom Build · $
                          {quote
                            ? quote.total_price.toLocaleString("en-US")
                            : catalog.laptop.base_price.toLocaleString("en-US")}
                        </>
                      )}
                    </button>
                  </form>

                  {/* Success confirmation card */}
                  {justSaved && (
                    <div className="mt-4 rounded-xl border border-[#a3ff12]/40 bg-[#a3ff12]/10 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#a3ff12]">
                          BUILD SAVED TO DATABASE
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(justSaved.build_code)}
                          className="inline-flex items-center gap-1 rounded border border-[#a3ff12]/40 bg-black/40 px-2 py-1 font-mono text-[11px] font-bold text-white hover:bg-black/70"
                        >
                          {copiedCode === justSaved.build_code ? (
                            <>
                              <Check className="h-3 w-3 text-[#a3ff12]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              {justSaved.build_code}
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-zinc-200">
                        {justSaved.cpu_label} · {justSaved.gpu_label} · {justSaved.ram_label} ·{" "}
                        {justSaved.storage_label}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Saved Builds from PostgreSQL */}
        {savedBuilds.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00e5ff]">
                  // LIVE DATABASE RECORDS
                </p>
                <h3 className="mt-1 font-display text-xl font-bold uppercase text-white">
                  Recent Saved Configurations
                </h3>
              </div>
              <span className="font-mono text-xs text-zinc-400">
                Click any build to load it
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {savedBuilds.map((build) => (
                <div
                  key={build.build_code}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0d1118] p-4 transition hover:border-[#00e5ff]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] font-bold text-[#a3ff12]">
                        {build.build_code}
                      </span>
                      <span className="font-display text-base font-extrabold text-white">
                        ${build.total_price.toLocaleString("en-US")}
                      </span>
                    </div>

                    <p className="mt-2 text-xs font-semibold text-zinc-200">
                      {build.customer_name || "Community Build"}
                    </p>
                    {build.notes && (
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-400">
                        “{build.notes}”
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-300">
                      <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5">
                        {build.cpu_label}
                      </span>
                      <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5">
                        {build.gpu_label}
                      </span>
                      <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5">
                        {build.ram_label}
                      </span>
                      <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5">
                        {build.storage_label}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="font-mono text-[11px] text-zinc-400">
                      Index <strong className="text-white">{build.performance_index}</strong> ·{" "}
                      {build.estimated_fps_cyberpunk} FPS
                    </span>
                    <button
                      type="button"
                      onClick={() => handleLoadSavedBuild(build)}
                      className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#00e5ff] hover:text-[#a3ff12]"
                    >
                      Load Build →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
