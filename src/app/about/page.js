"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Trees, Compass, ShieldCheck, Heart, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import gsap from "gsap";

export default function AboutPage() {
  const headerRef = useRef(null);
  const storyRef = useRef(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }
    if (storyRef.current) {
      gsap.fromTo(
        storyRef.current.querySelectorAll(".story-card"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out", delay: 0.2 }
      );
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#FAF8F5] text-[#063A23]">
      <Navbar />

      <main className="flex-1">
        {/* Header Hero */}
        <section className="pt-20 sm:pt-28 lg:pt-32 pb-10 sm:pb-16 bg-[#F5F2EB] border-b border-[#063A23]/10 relative overflow-hidden">
          <div className="ambient-glow top-1/4 -left-24 sm:-left-32 w-72 sm:w-96 h-72 sm:h-96 bg-[#C69214]/10 blur-3xl" />
          <div className="ambient-glow bottom-10 -right-24 sm:-right-32 w-72 sm:w-96 h-72 sm:h-96 bg-[#146338]/8 blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div ref={headerRef} className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/90 border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-xs">
                <Trees className="w-3.5 h-3.5 text-[#146338]" />
                <span>Our Heritage &amp; Beekeeping Ethos</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#063A23] tracking-tight leading-tight">
                Rooted in Reverence for the Honeybee
              </h1>
              <p className="text-[#4E6558] text-xs sm:text-sm md:text-base leading-relaxed px-2 max-w-2xl mx-auto">
                A Haryana-based farm initiative dedicated to producing pure, natural honey and carefully sourced farm products through ethical and traditional practices.
              </p>
            </div>
          </div>
        </section>

        {/* Narrative Section with Visuals */}
        <section className="py-20 bg-[#FAF8F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Image Collage */}
              <div className="lg:col-span-6 space-y-6">
                <div className="relative rounded-3xl overflow-hidden border border-[#063A23]/10 shadow-2xl aspect-[4/3]">
                  <Image
                    src="/images/apiary-farm.jpg"
                    alt="Sodagar Farms Apiaries in Blossom Valley"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-[#C69214]/30 shadow-md">
                    <p className="font-serif font-bold text-sm text-[#063A23]">Apiaries in Haryana &amp; Regional Floral Belts</p>
                    <p className="text-[11px] text-[#4E6558]">Ethical beekeeping across Mustard, Sheesham, Safeda, and Barseen floral blooms</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative rounded-2xl overflow-hidden border border-[#063A23]/10 shadow-md aspect-video">
                    <Image
                      src="/images/comb-honey.jpg"
                      alt="Raw comb cells"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden border border-[#063A23]/10 shadow-md aspect-video">
                    <Image
                      src="/images/acacia-honey.jpg"
                      alt="Pure acacia honey jar"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Story Narrative */}
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-bold text-[#8B6407] uppercase tracking-wider">
                  The Genesis of Sodagar Farms
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#063A23] leading-tight">
                  Restoring Pure, Living Honey to the Indian Table
                </h2>
                
                <div className="space-y-4 text-sm sm:text-base text-[#4E6558] leading-relaxed">
                  <p>
                    <strong className="text-[#063A23] font-semibold">Sodagar Farms</strong> is a Haryana-based farm initiative dedicated to producing pure, natural honey and carefully sourced farm products through ethical and traditional practices. Our work is guided by a simple principle &mdash; purity, honesty, and respect for nature should always come first.
                  </p>
                  <p>
                    Located in the heart of Haryana, we follow responsible beekeeping methods that protect bees, preserve natural floral sources, and maintain the original taste, aroma, and nutritional value of honey. Each variety we offer, including Sheesham, Safeda, Mustard, Multiflora, and Barseen honey, reflects the region it comes from and the care taken during harvesting.
                  </p>
                  <p>
                    For millennia, raw bee honey was revered in ancient Ayurveda as <em>Madhu</em> &mdash; a living, nectarous
                    substance infused with curative bio-enzymes, floral bioflavonoids, and sacred bee pollen. Commercial jars on supermarket shelves are often heated past 70&deg;C to destroy crystals, micro-filtered to remove all pollen, and mixed with syrups. At Sodagar Farms, we harvest gently by hand, extract cold, and ensure complete batch purity with its natural soul intact.
                  </p>
                </div>

                {/* Key Commitments */}
                <div className="pt-2 space-y-2.5 text-xs text-[#063A23] font-semibold">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#146338]" />
                    <span>Never fed sugar syrups or corn adulterants</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#146338]" />
                    <span>Cold-extracted strictly below 40°C hive temperature</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#146338]" />
                    <span>Every batch verified by Independent Lab Testing</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#146338]" />
                    <span>Lead-free, recyclable heavy glass jars — zero plastic leaching</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* 4 Pillars of Sodagar Farms */}
        <section ref={storyRef} className="py-20 bg-[#F5F2EB] border-t border-[#063A23]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold text-[#8B6407] uppercase tracking-wider">
                Our Guiding Philosophy
              </span>
              <h3 className="text-3xl font-serif font-bold text-[#063A23]">
                The Four Pillars of Sodagar Purity
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="story-card glass-panel p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#8B6407] flex items-center justify-center border border-[#C69214]/30 shadow-xs mb-4">
                    <Heart className="w-6 h-6 text-[#8B6407]" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#063A23] mb-2">Bee Colony First</h4>
                  <p className="text-xs text-[#4E6558] leading-relaxed">
                    We only harvest the surplus honey. The brood chamber is never stripped, ensuring honeybees maintain
                    robust natural nutrition throughout the winter.
                  </p>
                </div>
              </div>

              <div className="story-card glass-panel p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#146338] flex items-center justify-center border border-[#146338]/30 shadow-xs mb-4">
                    <Compass className="w-6 h-6 text-[#146338]" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#063A23] mb-2">Nomadic Harmony</h4>
                  <p className="text-xs text-[#4E6558] leading-relaxed">
                    We migrate our hives to follow seasonal blooms across remote, pesticide-free floral belts, creating
                    rich and distinct botanical terroir in every jar.
                  </p>
                </div>
              </div>

              <div className="story-card glass-panel p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#8B6407] flex items-center justify-center border border-[#C69214]/30 shadow-xs mb-4">
                    <ShieldCheck className="w-6 h-6 text-[#8B6407]" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#063A23] mb-2">Scientific Proof</h4>
                  <p className="text-xs text-[#4E6558] leading-relaxed">
                    Trust is earned through evidence. We publish comprehensive accredited laboratory reports
                    for every harvest batch.
                  </p>
                </div>
              </div>

              <div className="story-card glass-panel p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] text-[#C69214] flex items-center justify-center border border-[#C69214]/30 shadow-xs mb-4">
                    <Sparkles className="w-6 h-6 text-[#C69214]" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#063A23] mb-2">Living Nutrition</h4>
                  <p className="text-xs text-[#4E6558] leading-relaxed">
                    By keeping extraction cold and filtration gentle, we preserve every raw pollen granule, antioxidant
                    polyphenol, and natural digestive enzyme.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-14 text-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <span>Explore Our Single-Origin Harvests</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
