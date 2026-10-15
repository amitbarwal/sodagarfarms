"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Tag, ArrowRight, Check, Gift } from "lucide-react";

export default function AdBanner() {
  const [banner, setBanner] = useState({
    isActive: true,
    badge: "Festival Harvest Special",
    title: "Festive Season Nectar: Flat 15% OFF On All Single-Origin Honeys!",
    description: "Experience 100% pure, unpasteurized honey harvested straight from ethical apiaries. Use code SODAGAR15 at order request or WhatsApp checkout.",
    couponCode: "SODAGAR15",
    buttonText: "Claim 15% OFF Honey",
    buttonLink: "#products",
    bannerStyle: "gold-festive",
  });
  const [copied, setCopied] = useState(false);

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

  const handleCopyCode = (e) => {
    e.preventDefault();
    if (banner.couponCode) {
      navigator.clipboard.writeText(banner.couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section className="relative overflow-hidden z-20">
      {/* Background Gradient & Pattern */}
      <div className="bg-gradient-to-r from-[#063A23] via-[#0E5131] to-[#063A23] border-y border-[#C69214]/30 shadow-lg text-white py-5 px-4 sm:px-6 lg:px-8 relative">
        {/* Shimmer Glow Overlays */}
        <div className="absolute -top-10 left-1/4 w-80 h-32 bg-[#C69214]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 right-1/4 w-80 h-32 bg-[#E5B842]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-5 relative z-10">
          
          {/* Left Text & Badge Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#C69214]/40 flex items-center justify-center shrink-0 shadow-sm">
              <Gift className="w-6 h-6 text-[#F5D77F] animate-bounce" />
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#C69214]/25 border border-[#F5D77F]/40 text-[#F5D77F] text-[11px] font-bold uppercase tracking-widest shadow-2xs">
                <Sparkles className="w-3 h-3 text-[#F5D77F]" />
                <span>{banner.badge || "Festive Offer"}</span>
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-serif font-bold text-white tracking-tight">
                {banner.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#D3E4D9] max-w-2xl font-light leading-relaxed">
                {banner.description}
              </p>
            </div>
          </div>

          {/* Right Coupon Code & CTA Button */}
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            {banner.couponCode && (
              <button
                onClick={handleCopyCode}
                type="button"
                className="group inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-dashed border-[#F5D77F]/60 text-xs font-mono font-bold tracking-wider text-[#F5D77F] transition-all cursor-pointer shadow-xs active:scale-95"
                title="Click to copy coupon code"
              >
                <Tag className="w-3.5 h-3.5 text-[#F5D77F]" />
                <span>{banner.couponCode}</span>
                {copied ? (
                  <span className="text-[10px] bg-green-500 text-white font-sans px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                    <Check className="w-2.5 h-2.5" /> Copied!
                  </span>
                ) : (
                  <span className="text-[10px] text-white/60 font-sans group-hover:text-white transition-colors">
                    Copy Code
                  </span>
                )}
              </button>
            )}

            <Link
              href={banner.buttonLink || "#products"}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider text-[#063A23] shadow-md shadow-[#C69214]/30 active:scale-95 transition-all"
            >
              <span>{banner.buttonText || "Shop Offer"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
