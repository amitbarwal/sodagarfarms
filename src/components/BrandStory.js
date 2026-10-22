"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Trees, Shield, Sparkles, ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EB] text-[#063A23] relative overflow-hidden border-b border-[#063A23]/10">
      {/* Anchor for existing links targeting #story */}
      <div id="story" className="absolute -top-24" />

      {/* Decorative Warm Ambient Glow with mobile performance class */}
      <div className="ambient-glow top-1/3 -right-16 sm:-right-20 w-64 sm:w-80 h-64 sm:h-80 bg-[#C69214]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Visual: Honeycomb Feature */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#063A23]/10 shadow-xl sm:shadow-2xl group">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/comb-honey.jpg"
                  alt="Raw Honeycomb Fresh From Hive - Sodagar Farms"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Floating Story Card */}
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-[#C69214]/30 shadow-lg">
                <div className="flex items-center gap-3 sm:gap-3.5">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FAF8F5] text-[#8B6407] border border-[#C69214]/40 flex items-center justify-center font-bold text-base sm:text-lg shadow-xs shrink-0">
                    🍯
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-serif font-bold text-[#063A23]">
                      Virgin Comb Honey
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-[#4E6558]">
                      Chew the pure beeswax comb just as harvested from the hive
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Brand Narrative */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-sm backdrop-blur-sm">
              <Trees className="w-3.5 h-3.5 text-[#146338]" />
              <span>About Sodagar Farms</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#063A23] leading-tight tracking-tight">
              A Love Letter to the Honeybee &amp; Untamed Earth
            </h2>

            <div className="space-y-3 sm:space-y-4 text-[#4E6558] text-xs sm:text-sm md:text-base leading-relaxed">
              <p>
                <strong className="text-[#063A23] font-semibold">Sodagar Farms</strong> is a Haryana-based farm initiative dedicated to producing pure, natural honey and carefully sourced farm products through ethical and traditional practices. Our work is guided by a simple principle &mdash; purity, honesty, and respect for nature should always come first.
              </p>
              <p>
                Located in the heart of Haryana, we follow responsible beekeeping methods that protect bees, preserve natural floral sources, and maintain the original taste, aroma, and nutritional value of honey. Each variety we offer, including Sheesham, Safeda, Mustard, Multiflora, and Barseen honey, reflects the region it comes from and the care taken during harvesting.
              </p>
              <p>
                We harvest by hand, gently decant by gravity, and pour straight into lead-free glass jars. No blending. No thermal destruction. Just pure living honey with its soul intact.
              </p>
            </div>

            {/* Three Brand Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 sm:pt-4">
              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-[#063A23]/10 hover:border-[#C69214]/40 hover:-translate-y-1 transition-all">
                <Heart className="w-5 h-5 text-[#C69214] mb-2 sm:mb-2.5" />
                <h4 className="text-xs sm:text-sm font-semibold text-[#063A23]">Bee First Ethics</h4>
                <p className="text-xs text-[#4E6558] mt-1 leading-relaxed">Colonies are never starved or fed artificial glucose syrups.</p>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-[#063A23]/10 hover:border-[#C69214]/40 hover:-translate-y-1 transition-all">
                <Shield className="w-5 h-5 text-[#146338] mb-2 sm:mb-2.5" />
                <h4 className="text-xs sm:text-sm font-semibold text-[#063A23]">Zero Antibiotics</h4>
                <p className="text-xs text-[#4E6558] mt-1 leading-relaxed">Hives maintained with natural herbs and botanical oils.</p>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-[#063A23]/10 hover:border-[#C69214]/40 hover:-translate-y-1 transition-all">
                <Sparkles className="w-5 h-5 text-[#C69214] mb-2 sm:mb-2.5" />
                <h4 className="text-xs sm:text-sm font-semibold text-[#063A23]">Living Enzymes</h4>
                <p className="text-xs text-[#4E6558] mt-1 leading-relaxed">Retains every natural pollen granule and bio-active nutrient.</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#8B6407] hover:text-[#063A23] transition-colors py-1"
              >
                <span>Read more about our farm &amp; beekeeping mission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
