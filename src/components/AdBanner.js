"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export default function AdBanner() {
  const [banner, setBanner] = useState({
    isActive: true,
    badge: "Fresh Seasonal Harvest 2026",
    title: "100% Pure, Raw & Unheated Artisanal Honey — Direct From Our Apiaries",
    description: "Experience genuine single-origin honey cold-extracted below 40°C straight from ethical apiaries in Haryana. Zero sugar adulteration guaranteed.",
    buttonText: "Explore Pure Honey",
    buttonLink: "#products",
    bannerStyle: "gold-festive",
  });

  useEffect(() => {
    async function loadBanner() {
      try {
        const res = await fetch("/api/ad-banner");
        if (res.ok) {
          const data = await res.json();
          if (data.banner) {
            setBanner(data.banner);
          }
        }
      } catch {
        // Fallback default retained
      }
    }
    loadBanner();
  }, []);

  if (!banner.isActive) return null;

  return (
    <section className="relative overflow-hidden z-20">
      {/* Background Gradient & Pattern */}
      <div className="bg-gradient-to-r from-[#063A23] via-[#0E5131] to-[#063A23] border-y border-[#C69214]/30 shadow-lg text-white py-4 sm:py-5 px-4 sm:px-6 lg:px-8 relative">
        {/* Shimmer Glow Overlays with mobile performance class */}
        <div className="ambient-glow -top-10 left-1/4 w-60 sm:w-80 h-28 sm:h-32 bg-[#C69214]/20 blur-2xl" />
        <div className="ambient-glow -bottom-10 right-1/4 w-60 sm:w-80 h-28 sm:h-32 bg-[#E5B842]/20 blur-2xl" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-5 relative z-10">
          
          {/* Left Text & Badge Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center gap-3.5 sm:gap-4 text-center sm:text-left w-full lg:w-auto">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 border border-[#C69214]/40 flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#F5D77F]" />
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 rounded-full bg-[#C69214]/25 border border-[#F5D77F]/40 text-[#F5D77F] text-[10px] sm:text-[11px] font-bold uppercase tracking-widest shadow-2xs">
                <Sparkles className="w-3 h-3 text-[#F5D77F]" />
                <span>{banner.badge || "Farm Pure"}</span>
              </div>
              <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-serif font-bold text-white tracking-tight leading-snug">
                {banner.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#D3E4D9] max-w-2xl font-light leading-relaxed">
                {banner.description}
              </p>
            </div>
          </div>

          {/* Right CTA Button */}
          <div className="flex items-center justify-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href={banner.buttonLink || "#products"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider text-[#063A23] shadow-md shadow-[#C69214]/30 active:scale-95 transition-all min-h-[44px]"
            >
              <span>{banner.buttonText || "Explore Honey"}</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
