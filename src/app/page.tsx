"use client";

import ConfiguratorSection from "@/components/ConfiguratorSection";
import EngineeringSection from "@/components/EngineeringSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import InteractiveLab from "@/components/InteractiveLab";
import Navbar from "@/components/Navbar";
import SpecsSection from "@/components/SpecsSection";
import { useState } from "react";

export default function HomePage() {
  const [dbEngine, setDbEngine] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#07080b] text-[#f3f5f8]">
      <Navbar dbEngine={dbEngine} startingPrice={1399} />
      <main>
        <HeroSection />
        <EngineeringSection />
        <InteractiveLab />
        <ConfiguratorSection onDbEngineDetected={setDbEngine} />
        <SpecsSection />
      </main>
      <Footer />
    </div>
  );
}
