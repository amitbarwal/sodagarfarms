"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Award, ArrowRight, Droplets, CheckCircle2, Sparkles } from "lucide-react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const imageCardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth initial reveal animation
      gsap.from(titleRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(descRef.current, {
        y: 15,
        opacity: 0,
        duration: 0.7,
        delay: 0.1,
        ease: "power3.out",
      });

      gsap.from(ctaRef.current, {
        y: 15,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        ease: "power2.out",
      });

      gsap.from(imageCardRef.current, {
        scale: 0.96,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-[#FAF8F5] text-[#063A23] py-12 sm:py-16 lg:py-24 border-b border-[#063A23]/10">
      {/* Light Theme Ambient Gradients with mobile performance class */}
      <div className="ambient-glow top-0 right-1/4 w-72 sm:w-[450px] lg:w-[500px] h-72 sm:h-[450px] lg:h-[500px] bg-[#E5B842]/15 blur-[60px] sm:blur-[120px]" />
      <div className="ambient-glow -bottom-10 left-6 sm:left-10 w-64 sm:w-[400px] lg:w-[450px] h-64 sm:h-[400px] lg:h-[450px] bg-[#0E633C]/10 blur-[60px] sm:blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white border border-[#C69214]/30 text-[#063A23] text-xs sm:text-sm font-semibold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#C69214] animate-pulse" />
              <span>Pure • Natural • Organic • Direct From Apiary</span>
            </div>

            {/* Main Headline with Fluid Typography */}
            <h1
              ref={titleRef}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#063A23] tracking-tight leading-[1.18] sm:leading-[1.14]"
            >
              Living, Raw &amp; Unheated <br className="hidden sm:inline" />
              <span className="gold-text-gradient font-serif">
                Artisanal Bee Honey
              </span>
            </h1>

            {/* Sub-headline description */}
            <p
              ref={descRef}
              className="text-sm sm:text-base lg:text-lg text-[#2C4236] max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              Experience honey in its truest botanical form. Harvested by nomad beekeepers at <strong className="text-[#063A23] font-semibold">Sodagar Farms</strong>,
              our honey is gently cold-extracted below natural hive temperatures (<span className="text-[#C69214] font-medium">&lt; 40°C</span>) to protect living diastase, invertase enzymes, and untouched native pollen.
            </p>

            {/* Key Purity Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2C4236] font-medium bg-white/70 sm:bg-transparent p-2 sm:p-0 rounded-lg sm:rounded-none border sm:border-0 border-[#063A23]/5">
                <CheckCircle2 className="w-4 h-4 text-[#22703D] shrink-0" />
                <span>Cold-Extracted &lt; 40°C</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2C4236] font-medium bg-white/70 sm:bg-transparent p-2 sm:p-0 rounded-lg sm:rounded-none border sm:border-0 border-[#063A23]/5">
                <CheckCircle2 className="w-4 h-4 text-[#22703D] shrink-0" />
                <span>Lab Tested Pure</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2C4236] font-medium bg-white/70 sm:bg-transparent p-2 sm:p-0 rounded-lg sm:rounded-none border sm:border-0 border-[#063A23]/5">
                <CheckCircle2 className="w-4 h-4 text-[#22703D] shrink-0" />
                <span>Zero Sugar Syrups</span>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl btn-gold shadow-md sm:shadow-lg shadow-[#C69214]/25 text-xs sm:text-sm font-bold tracking-wide min-h-[48px]"
              >
                <span>Explore Honey Harvest</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-[#063A23] font-semibold bg-white hover:bg-[#F4EFE6] border border-[#063A23]/15 hover:border-[#C69214] shadow-xs transition-all text-xs sm:text-sm min-h-[48px]"
              >
                <Droplets className="w-4 h-4 text-[#C69214]" />
                <span>Our Hive-to-Jar Story</span>
              </Link>
            </div>

            {/* Metrics Bar with responsive font size hierarchy */}
            <div className="pt-6 sm:pt-8 border-t border-[#063A23]/10 grid grid-cols-3 gap-2 sm:gap-4 text-center lg:text-left">
              <div>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#C69214]">100%</p>
                <p className="text-[10px] sm:text-xs text-[#5B7265] uppercase tracking-wider mt-0.5 font-semibold">Raw &amp; Unheated</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#063A23]">0%</p>
                <p className="text-[10px] sm:text-xs text-[#5B7265] uppercase tracking-wider mt-0.5 font-semibold">Added Syrups</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#C69214]">100%</p>
                <p className="text-[10px] sm:text-xs text-[#5B7265] uppercase tracking-wider mt-0.5 font-semibold">Lab Tested</p>
              </div>
            </div>
          </div>

          {/* Right Hero Image Card with Frosted Glass Overlay */}
          <div className="lg:col-span-5 relative pt-4 lg:pt-0">
            <div ref={imageCardRef} className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none group animate-float-gentle">
              {/* Outer Golden Glow Border */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#E5B842]/40 via-[#22703D]/25 to-[#C69214]/40 rounded-3xl blur-md opacity-60 group-hover:opacity-90 transition duration-700" />
              
              <div className="relative overflow-hidden rounded-2xl glass-panel-gold bg-white p-2 sm:p-2.5 shadow-xl sm:shadow-2xl">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden">
                  <Image
                    src="/images/products/himalayan-multi-flora-honey-full.jpg"
                    alt="Sodagar Farms Pure Raw Bee Honey Bottle"
                    fill
                    priority
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 450px, 500px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Floating Authenticity Badge on Image */}
                <div className="mt-3 p-3.5 rounded-xl glass-panel bg-white/95 border border-[#C69214]/30 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#E6F0EA] text-[#063A23] border border-[#22703D]/30 flex items-center justify-center font-bold">
                      <ShieldCheck className="w-5 h-5 text-[#22703D]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#063A23]">Lab Tested &amp; Verified</p>
                      <p className="text-[11px] text-[#5B7265]">Zero C4 cane or rice syrups detected</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-white bg-[#063A23] px-2.5 py-1 rounded-full shadow-xs">
                    Verified
                  </span>
                </div>
              </div>

              {/* Floating Top Tag */}
              <div className="absolute -top-3 -right-3 btn-gold font-bold text-xs px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-white" />
                <span>Single-Origin Reserve</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
