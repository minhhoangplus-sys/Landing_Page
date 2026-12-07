"use client";

import AudioSection from "@/components/AudioSection";
import BatterySection from "@/components/BatterySection";
import CoolingSection from "@/components/CoolingSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PerformanceSection from "@/components/PerformanceSection";
import PortsSection from "@/components/PortsSection";
import ReserveSection from "@/components/ReserveSection";
import ScreenSection from "@/components/ScreenSection";
import SoftwareSection from "@/components/SoftwareSection";
import type { GameBenchmark, ProductDetailResponse, ProductSpec } from "@/types/laptop";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [product, setProduct] = useState<ProductSpec | null>(null);
  const [benchmarks, setBenchmarks] = useState<GameBenchmark[]>([]);
  const [reservationCount, setReservationCount] = useState<number>(2);
  const [dbEngine, setDbEngine] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProductData() {
      try {
        const res = await fetch("/api/py/product", { cache: "no-store" });
        if (!res.ok) return;
        const data: ProductDetailResponse = await res.json();
        if (!cancelled) {
          setProduct(data.product);
          setBenchmarks(data.benchmarks);
          setReservationCount(data.reservation_count);
          setDbEngine(data.db_engine);
        }
      } catch {
        // Fallback static specs keep page usable even if API is momentarily unavailable
      }
    }

    fetchProductData();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F4F6F9]">
      <Navbar dbEngine={dbEngine} />
      <main>
        <HeroSection />
        <PerformanceSection benchmarks={benchmarks} />
        <ScreenSection />
        <CoolingSection />
        <AudioSection />
        <BatterySection />
        <SoftwareSection />
        <PortsSection />
        <ReserveSection
          product={product}
          reservationCount={reservationCount}
          dbEngine={dbEngine}
          onReservationCreated={() => setReservationCount((c) => c + 1)}
        />
      </main>
      <Footer />
    </div>
  );
}
