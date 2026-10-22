"use client";

import React, { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCatalog from "@/components/ProductCatalog";
import { Sparkles, ShieldCheck, Award, Truck } from "lucide-react";
import gsap from "gsap";

export default function ProductsPage() {
  const headerRef = useRef(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#FAF8F5] text-[#063A23]">
      <Navbar />

      <main className="flex-1">
        {/* Products Page Header Banner */}
        <section className="pt-20 sm:pt-28 lg:pt-32 pb-10 sm:pb-16 bg-[#F5F2EB] border-b border-[#063A23]/10 relative overflow-hidden">
          {/* Subtle Glows with mobile performance class */}
          <div className="ambient-glow top-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#C69214]/10 blur-3xl" />
          <div className="ambient-glow bottom-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#146338]/5 blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div ref={headerRef} className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/90 border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-xs backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
                <span>Single-Origin Farm Reserve &amp; Superfoods</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#063A23] tracking-tight leading-tight">
                Our Artisanal Farm Harvests
              </h1>
              <p className="text-[#4E6558] text-xs sm:text-sm md:text-base leading-relaxed px-2 max-w-2xl mx-auto">
                Explore 100% pure raw honey, traditional Vedic Bilona cow ghee, nutritious superfoods, and authentic ground spices handcrafted directly from our farm to your home.
              </p>

              {/* Guarantees Row */}
              <div className="pt-2 sm:pt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-[#063A23]">
                <span className="glass-panel px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xs text-[11px] sm:text-xs">
                  <ShieldCheck className="w-4 h-4 text-[#146338]" />
                  Zero Syrups / 100% Lab Tested
                </span>
                <span className="glass-panel px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xs text-[11px] sm:text-xs">
                  <Award className="w-4 h-4 text-[#C69214]" />
                  Cold-Extracted &lt; 40°C
                </span>
                <span className="glass-panel px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xs text-[11px] sm:text-xs">
                  <Truck className="w-4 h-4 text-[#146338]" />
                  Free Shipping Above ₹999
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Full Interactive Product Catalog with 4-Column Grid & Pagination */}
        <ProductCatalog showHeader={false} enablePagination={true} itemsPerPage={8} />

        {/* Informative Quality Note */}
        <section className="py-16 bg-[#FAF8F5] border-t border-[#063A23]/10">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
            <h3 className="font-serif font-bold text-2xl text-[#063A23]">
              Why Does Real Raw Honey Crystallize?
            </h3>
            <p className="text-xs sm:text-sm text-[#4E6558] leading-relaxed">
              Crystallization is the hallmark of genuine raw unpasteurized honey. Because our honey retains all natural
              bee pollen and living plant glucose, it will naturally form fine golden crystals over time or in cooler weather.
              To reliquify, simply place the glass jar in a warm water bath below 40°C to protect its living enzymes.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
