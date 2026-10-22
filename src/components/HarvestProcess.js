"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, ThermometerSnowflake, Filter, Sparkles, HeartHandshake } from "lucide-react";

export default function HarvestProcess() {
  const steps = [
    {
      number: "01",
      title: "Ethical Nomad Beekeeping",
      description:
        "Our wooden bee hives journey across untouched valleys following seasonal wildflower flushes. We never feed bees artificial sugar syrups or antibiotics, leaving ample honey reserves for the colony.",
      icon: Compass,
      highlight: "Zero Artificial Feeds",
    },
    {
      number: "02",
      title: "Cold Unheated Extraction",
      description:
        "Commercial brands boil honey to speed up bottling, destroying delicate enzymes. Sodagar honey is extracted strictly at hive temperature (< 40°C) preserving living diastase, invertase, and antioxidant polyphenols.",
      icon: ThermometerSnowflake,
      highlight: "Raw Living Enzymes",
    },
    {
      number: "03",
      title: "Gravity Settling & Fine Mesh",
      description:
        "We avoid hyper-pressurized ultra-filtration that strips away natural bee pollen. Our honey is gently settled by gravity and strained through food-grade stainless mesh to preserve full pollen density.",
      icon: Filter,
      highlight: "Retains Bee Pollen & Propolis",
    },
    {
      number: "04",
      title: "Food-Grade Glass Bottling",
      description:
        "Honey is naturally acidic (pH 3.4 - 6.1) and can leach toxins from cheap plastics. Every harvest of Sodagar Farms is vacuum-sealed in lead-free recyclable glass jars to preserve botanical aroma.",
      icon: Sparkles,
      highlight: "100% Plastic-Free Storage",
    },
  ];

  return (
    <section id="process" className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EB] text-[#063A23] relative overflow-hidden border-b border-[#063A23]/10">
      {/* Decorative Warm Ambient Light Orbs with mobile performance class */}
      <div className="ambient-glow top-1/4 -left-24 sm:-left-32 w-72 sm:w-96 h-72 sm:h-96 bg-[#C69214]/10 blur-3xl" />
      <div className="ambient-glow bottom-10 -right-24 sm:-right-32 w-72 sm:w-96 h-72 sm:h-96 bg-[#146338]/8 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-sm backdrop-blur-sm">
            <HeartHandshake className="w-3.5 h-3.5 text-[#146338]" />
            <span>Honoring The Honeybee</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#063A23] tracking-tight leading-tight">
            The Hive to Jar Journey
          </h2>
          <p className="text-[#4E6558] text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Unlike industrial supermarket brands that homogenize, boil, and dilute with foreign syrups, Sodagar Farms
            respects the sacred rhythm of the hive from single flower to sealed glass jar.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-xl hover:border-[#C69214]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-[#C69214]/60 group-hover:text-[#C69214] transition-colors">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FAF8F5] text-[#063A23] flex items-center justify-center border border-[#063A23]/10 shadow-sm group-hover:bg-[#C69214] group-hover:text-white transition-all">
                      <Icon className="w-5 h-5 text-[#8B6407] group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#063A23] mb-2 group-hover:text-[#8B6407] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4E6558] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#063A23]/10">
                  <span className="inline-block text-[11px] sm:text-xs font-semibold text-[#8B6407] bg-[#FAF3DE] border border-[#C69214]/30 px-2.5 sm:px-3 py-1 rounded-md shadow-xs">
                    ✓ {step.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Apiary Visual Banner */}
        <div className="mt-10 sm:mt-14 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#063A23]/10 relative shadow-xl sm:shadow-2xl">
          <div className="relative min-h-[360px] sm:min-h-[300px] w-full flex items-center">
            <Image
              src="/images/apiary-farm.jpg"
              alt="Sodagar Farms Apiaries In Bloom"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#063A23]/95 via-[#063A23]/85 to-[#063A23]/50 flex items-center p-5 sm:p-8 lg:p-12">
              <div className="max-w-xl space-y-3 sm:space-y-3.5 text-white">
                <span className="text-[#F5D77F] text-xs uppercase font-bold tracking-widest inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5D77F]" />
                  Sustainable Apiculture
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#FAF8F5] leading-tight">
                  We Never Take More Than The Bees Can Spare
                </h3>
                <p className="text-xs sm:text-sm text-[#CADACE] leading-relaxed">
                  Every colony is tended with deep reverence. By planting pollinator corridors and practicing chemical-free hive care, we protect native bee species while producing unmatched single-origin honey.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl btn-gold text-xs sm:text-sm font-bold tracking-wide transition-all shadow-md min-h-[44px]"
                  >
                    Read Our Apiary Story
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
