"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HoneyStreamLine from "@/components/HoneyStreamLine";
import AdBanner from "@/components/AdBanner";
import ProductCatalog from "@/components/ProductCatalog";
import HarvestProcess from "@/components/HarvestProcess";
import PurityLabSection from "@/components/PurityLabSection";
import BrandStory from "@/components/BrandStory";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col bg-[#FAF8F5] text-[#063A23] relative min-h-screen">
      {/* Main Navigation */}
      <Navbar />

      {/* Global Line of Honey flowing from Jar Mouth to Footer */}
      <HoneyStreamLine />

      {/* Hero & Content Sections */}
      <main className="flex-1 relative z-10">
        <Hero />
        <AdBanner />
        <ProductCatalog limit={4} showViewAllButton={true} />
        <HarvestProcess />
        <PurityLabSection />
        <BrandStory />
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
