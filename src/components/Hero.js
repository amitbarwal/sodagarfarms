"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: 1,
    image: "/images/apiary-farm.jpg",
    alt: "Nomadic Beekeeping Wildflower Apiary at Sodagar Farms",
    title: (
      <>
        Living, Raw &amp; Unheated <br />
        <span className="text-[#FBBF24]">Artisanal Bee Honey</span>
      </>
    ),
    description:
      "Harvested by nomadic beekeepers across untouched wildflower valleys. Gently cold-extracted below natural hive temperatures (< 40°C) to preserve living diastase enzymes, native pollen, and raw botanical wellness.",
    primaryCtaText: "Explore Honey Harvest",
    primaryCtaLink: "#products",
    secondaryCtaText: "Our Story",
    secondaryCtaLink: "#process",
  },
  {
    id: 2,
    image: "/images/comb-honey.jpg",
    alt: "Pure Raw Artisanal Honeycomb Dripping With Nectar",
    title: (
      <>
        Straight From The Comb <br />
        <span className="text-[#FBBF24]">Untouched By High Heat</span>
      </>
    ),
    description:
      "Never ultra-filtered, never adulterated. Taste real single-origin honey bursting with subtle floral aromas, golden crystallization, and natural health-boosting antioxidants directly from ethical hives.",
    primaryCtaText: "Order Pure Honey",
    primaryCtaLink: "#products",
    secondaryCtaText: "Purity Standards",
    secondaryCtaLink: "#purity",
  },
  {
    id: 3,
    image: "/images/acacia-honey.jpg",
    alt: "Artisanal Single-Origin Honey and Vedic Superfoods",
    title: (
      <>
        Single-Flora Nectars &amp; <br />
        <span className="text-[#FBBF24]">Pure Vedic Cow Ghee</span>
      </>
    ),
    description:
      "Discover rare Acacia, Holy Basil, Eucalyptus honey, and traditional Bilona Cow Ghee. Pure, nutrient-rich essentials handcrafted with ancient care and delivered safely to your doorstep across India.",
    primaryCtaText: "Explore All Products",
    primaryCtaLink: "#products",
    secondaryCtaText: "Ethical Harvest",
    secondaryCtaLink: "#story",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  const totalSlides = SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Autoplay timer with pause on hover
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className="relative w-full min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] flex items-center justify-center overflow-hidden bg-[#063A23] text-white select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Sodagar Farms Featured Slides"
    >
      {/* ========================================================
          BACKGROUND IMAGES SLIDER WITH TRANSITIONS
          ======================================================== */}
      {SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105 pointer-events-none"
            }`}
            style={{ transitionProperty: "opacity, transform" }}
          >
            {/* Background Image */}
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              quality={90}
              className="object-cover object-center"
              sizes="100vw"
            />

            {/* Editorial Gradient Overlays for Clear Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-[#063A23]/75 to-black/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />
          </div>
        );
      })}

      {/* ========================================================
          SLIDE CONTENT: HEADING, DESCRIPTION & CTA ONLY
          ======================================================== */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 text-center flex flex-col items-center">
        
        {/* Main Headline (Increased by 10%) */}
        <h1 className="text-[28px] sm:text-[38px] md:text-[46px] lg:text-[54px] font-serif font-bold tracking-tight text-white leading-[1.16] mb-5 drop-shadow-md">
          {SLIDES[currentSlide].title}
        </h1>

        {/* Subtitle / Description (Increased by 10%) */}
        <p className="text-[13px] sm:text-[15px] md:text-[17px] text-white/95 max-w-[680px] mx-auto leading-relaxed mb-7 sm:mb-9 drop-shadow-sm font-normal">
          {SLIDES[currentSlide].description}
        </p>

        {/* Action CTAs (Increased by 10%) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <Link
            href={SLIDES[currentSlide].primaryCtaLink}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#C69214] via-[#E5B842] to-[#C69214] text-[#063A23] font-bold text-[13px] sm:text-[15px] uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-[0.99] transition-all"
          >
            <span>{SLIDES[currentSlide].primaryCtaText}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href={SLIDES[currentSlide].secondaryCtaLink}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-[13px] sm:text-[15px] font-semibold shadow-sm transition-all"
          >
            <span>{SLIDES[currentSlide].secondaryCtaText}</span>
          </Link>
        </div>
      </div>

      {/* ========================================================
          SLIDER NAVIGATION: PREV & NEXT CHEVRON BUTTONS
          ======================================================== */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-md border border-white/20 text-white hover:text-[#FBBF24] transition-all cursor-pointer shadow-lg active:scale-95"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-md border border-white/20 text-white hover:text-[#FBBF24] transition-all cursor-pointer shadow-lg active:scale-95"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* ========================================================
          BOTTOM INDICATORS (3 DOTS / PILLS)
          ======================================================== */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 shadow-md">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                isActive
                  ? "w-7 sm:w-8 h-2 bg-gradient-to-r from-[#C69214] to-[#FBBF24]"
                  : "w-2 h-2 bg-white/40 hover:bg-white/80"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
