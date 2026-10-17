"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AdBanner from "@/components/AdBanner";
import ProductCatalog from "@/components/ProductCatalog";
import HarvestProcess from "@/components/HarvestProcess";
import PurityLabSection from "@/components/PurityLabSection";
import BrandStory from "@/components/BrandStory";
import BlogSection from "@/components/BlogSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col bg-[#FAF8F5] text-[#063A23]">
      {/* Main Navigation */}
      <Navbar />

      {/* Hero & Content Sections */}
      <main className="flex-1">
        <Hero />
        <AdBanner />
        <ProductCatalog limit={8} showViewAllButton={true} />
        <HarvestProcess />
        <PurityLabSection />
        <BrandStory />
        <BlogSection />
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
