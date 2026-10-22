"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  ArrowRight,
  Droplets,
  CheckCircle2,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const jarContainerRef = useRef(null);

  // Smooth interpolated scroll progress
  const [scrollProgress, setScrollProgress] = useState(0);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const animFrameRef = useRef(null);

  // Manual interactive click toggle
  const [isManualOpened, setIsManualOpened] = useState(false);

  // 60FPS Continuous Smooth Lerp Loop (video-like cinematic responsiveness on every milli-scroll)
  useEffect(() => {
    const updateLoop = () => {
      const target = isManualOpened ? Math.max(targetProgressRef.current, 0.95) : targetProgressRef.current;
      const diff = target - currentProgressRef.current;

      if (Math.abs(diff) > 0.0005) {
        currentProgressRef.current += diff * 0.15; // buttery liquid damping
        setScrollProgress(currentProgressRef.current);
      }

      animFrameRef.current = requestAnimationFrame(updateLoop);
    };

    animFrameRef.current = requestAnimationFrame(updateLoop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isManualOpened]);

  // Track window scroll over hero with instant milli-scroll responsiveness
  const handleScroll = useCallback(() => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const heroHeight = rect.height || 600;
    const scrolled = -rect.top;
    
    // Animate across the hero scroll range
    const maxScroll = Math.min(heroHeight * 0.7, 400);
    const progress = Math.min(Math.max(scrolled / maxScroll, 0), 1);
    targetProgressRef.current = progress;
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Initial GSAP reveal animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(descRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
      });

      gsap.from(ctaRef.current, {
        y: 15,
        opacity: 0,
        duration: 0.7,
        delay: 0.2,
        ease: "power2.out",
      });

      gsap.from(jarContainerRef.current, {
        scale: 0.92,
        opacity: 0,
        x: 35,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const progress = scrollProgress;

  // NO TILT: Jar remains strictly upright!
  // Jar rotates in a 3D turntable arc on scroll (-25deg to +25deg):
  const jarRotateY = Math.sin(progress * Math.PI) * 24;

  // Honey rotates in a full circle around the jar mouth:
  const honeyCircleRotation = progress * 720;

  // Gold Lid lifts straight UP vertically with zero diagonal tilt:
  const capTranslateY = -progress * 85; // lifts 85px straight up

  // Honey stream emerges from the jar mouth to begin the continuous line of honey:
  const streamOpacity = progress > 0.02 ? Math.min((progress - 0.02) * 4, 1) : 0;
  const streamLength = Math.min(progress * 160, 140);

  return (
    <section
      ref={heroRef}
      className="relative overflow-visible bg-[#FAF8F5] text-[#063A23] pt-8 sm:pt-12 lg:pt-16 pb-16 sm:pb-20 lg:pb-24 border-b border-[#063A23]/10 select-none"
    >
      {/* Light Theme Ambient Warm Glows */}
      <div className="ambient-glow top-0 right-1/4 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-[#E5B842]/15 blur-[60px] sm:blur-[120px]" />
      <div className="ambient-glow bottom-0 left-10 w-64 sm:w-[450px] h-64 sm:h-[450px] bg-[#0E633C]/10 blur-[60px] sm:blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* ========================================================
              LEFT COLUMN: Headline, Story, Purity Pillars & CTAs
              ======================================================== */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left order-2 lg:order-1">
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
              Experience honey in its truest botanical form. Harvested by nomad beekeepers at{" "}
              <strong className="text-[#063A23] font-semibold">Sodagar Farms</strong>, our honey
              is gently cold-extracted below natural hive temperatures (
              <span className="text-[#C69214] font-medium">&lt; 40°C</span>) to protect living
              diastase, invertase enzymes, and untouched native pollen.
            </p>

            {/* Key Purity Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2C4236] font-medium bg-white/70 sm:bg-transparent p-2.5 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-[#063A23]/10 shadow-2xs sm:shadow-none">
                <CheckCircle2 className="w-4 h-4 text-[#22703D] shrink-0" />
                <span>Cold-Extracted &lt; 40°C</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2C4236] font-medium bg-white/70 sm:bg-transparent p-2.5 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-[#063A23]/10 shadow-2xs sm:shadow-none">
                <ShieldCheck className="w-4 h-4 text-[#22703D] shrink-0" />
                <span>Lab Tested Pure</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2C4236] font-medium bg-white/70 sm:bg-transparent p-2.5 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-[#063A23]/10 shadow-2xs sm:shadow-none">
                <Sparkles className="w-4 h-4 text-[#22703D] shrink-0" />
                <span>Zero Sugar Syrups</span>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2"
            >
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl btn-gold shadow-md sm:shadow-lg shadow-[#C69214]/25 text-xs sm:text-sm font-bold tracking-wide min-h-[48px] cursor-pointer hover:scale-[1.02] active:scale-98 transition-transform"
              >
                <span>Explore Honey Harvest</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-[#063A23] font-semibold bg-white hover:bg-[#F4EFE6] border border-[#063A23]/15 hover:border-[#C69214] shadow-xs transition-all text-xs sm:text-sm min-h-[48px] cursor-pointer"
              >
                <Droplets className="w-4 h-4 text-[#C69214]" />
                <span>Our Hive-to-Jar Story</span>
              </Link>
            </div>

            {/* Metrics Bar */}
            <div className="pt-6 sm:pt-8 border-t border-[#063A23]/10 grid grid-cols-3 gap-2 sm:gap-4 text-center lg:text-left">
              <div>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#C69214]">
                  100%
                </p>
                <p className="text-[10px] sm:text-xs text-[#5B7265] uppercase tracking-wider mt-0.5 font-semibold">
                  Raw &amp; Unheated
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#063A23]">
                  0%
                </p>
                <p className="text-[10px] sm:text-xs text-[#5B7265] uppercase tracking-wider mt-0.5 font-semibold">
                  Added Syrups
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#C69214]">
                  100%
                </p>
                <p className="text-[10px] sm:text-xs text-[#5B7265] uppercase tracking-wider mt-0.5 font-semibold">
                  Lab Tested
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN: Glass Jar with Circular Rotation (No Tilt)
              Lid lifts vertically, honey stream starts line of honey
              ======================================================== */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative order-1 lg:order-2">
            <div
              ref={jarContainerRef}
              className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[350px] flex flex-col items-center group cursor-pointer"
              onClick={() => setIsManualOpened(!isManualOpened)}
              title="Click or scroll mouse wheel to open cap and start the line of honey"
            >
              {/* Golden Ambient Glow Behind Jar */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#C69214]/35 via-[#E5B842]/20 to-transparent rounded-full blur-2xl transition-opacity duration-300 pointer-events-none"
                style={{
                  opacity: 0.4 + progress * 0.4,
                  transform: `scale(${1 + progress * 0.1})`,
                }}
              />

              {/* Status Hint Badge */}
              <div className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#C69214]/40 text-[#8B6407] text-[11px] font-bold shadow-xs transition-all duration-300 hover:scale-105">
                <span
                  className="w-2 h-2 rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor: progress > 0.2 ? "#146338" : "#C69214",
                    animation: progress < 0.15 ? "ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite" : "none",
                  }}
                />
                <span>
                  {progress > 0.25
                    ? "✨ Line of Honey Flowing to Footer"
                    : "Scroll wheel to uncap & flow"}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C69214] transition-transform duration-300 ${
                    progress > 0.2 ? "rotate-180" : "animate-bounce"
                  }`}
                />
              </div>

              {/* Upright Assembly: NO TILT / NO LILT. Smooth circular rotation on scroll */}
              <div
                className="relative w-[230px] sm:w-[260px] md:w-[280px] h-[340px] sm:h-[390px] flex flex-col items-center [perspective:1000px] will-change-transform"
              >
                {/* 1. SEPARATE GOLD LID: Lifts STRAIGHT UP vertically, NO diagonal tilt */}
                <div
                  className="relative z-30 will-change-transform -mb-3 transition-transform duration-75 ease-out"
                  style={{
                    transform: `translate3d(0, ${capTranslateY}px, 0)`,
                  }}
                >
                  <div className="relative w-[150px] sm:w-[175px] h-[32px] sm:h-[38px] drop-shadow-xl">
                    <Image
                      src="/images/honey-jar-lid.png"
                      alt="Sodagar Farms Pure Gold Honey Jar Lid"
                      fill
                      priority
                      className="object-contain"
                    />
                  </div>

                  {/* Tamper Seal Ribbon */}
                  <div
                    className="w-full flex justify-center -mt-1 transition-opacity duration-200"
                    style={{ opacity: Math.max(0, 1 - progress * 3) }}
                  >
                    <div className="bg-[#991B1B] text-white text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-xs border border-white/40">
                      100% Sealed Fresh
                    </div>
                  </div>
                </div>

                {/* 2. ROTATING CIRCULAR HONEY RING / VORTEX: Honey rotates in circle around the jar mouth */}
                <div
                  className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[160px] h-[60px] z-28 pointer-events-none transition-opacity duration-150"
                  style={{
                    opacity: progress > 0.04 ? Math.min((progress - 0.04) * 3, 1) : 0,
                  }}
                >
                  <div
                    className="w-full h-full relative"
                    style={{
                      transform: `rotate(${honeyCircleRotation}deg)`,
                      transformOrigin: "center center",
                      transition: "transform 0.05s linear",
                    }}
                  >
                    <svg
                      viewBox="0 0 160 60"
                      className="w-full h-full overflow-visible drop-shadow-[0_2px_10px_rgba(245,158,11,0.7)]"
                    >
                      <ellipse
                        cx="80"
                        cy="30"
                        rx="70"
                        ry="22"
                        fill="none"
                        stroke="url(#honeyJarVortex)"
                        strokeWidth="3.5"
                        strokeDasharray="18 12 36 10"
                        strokeLinecap="round"
                      />
                      {/* Orbiting Honey Droplets in circle */}
                      <circle cx="150" cy="30" r="4.5" fill="#F59E0B" />
                      <circle cx="10" cy="30" r="3.5" fill="#D97706" />
                      <circle cx="80" cy="8" r="4" fill="#FBBF24" />
                      <circle cx="80" cy="52" r="3" fill="#B45309" />
                      <defs>
                        <linearGradient id="honeyJarVortex" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FEF08A" />
                          <stop offset="40%" stopColor="#F59E0B" />
                          <stop offset="80%" stopColor="#D97706" />
                          <stop offset="100%" stopColor="#FEF08A" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>

                {/* 3. INITIAL HONEY STREAM ANCHOR: Starts the line of honey towards below sections */}
                <div
                  id="honey-jar-mouth"
                  className="absolute z-26 pointer-events-none will-change-transform"
                  style={{
                    top: "32px",
                    left: "35px",
                    opacity: streamOpacity,
                    transition: "opacity 0.1s linear",
                  }}
                >
                  <svg
                    width="140"
                    height="200"
                    viewBox="0 0 140 200"
                    fill="none"
                    className="overflow-visible filter drop-shadow-[0_4px_12px_rgba(198,146,20,0.6)]"
                  >
                    <defs>
                      <linearGradient id="jarMouthFlow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FEF08A" />
                        <stop offset="30%" stopColor="#F59E0B" />
                        <stop offset="100%" stopColor="#D97706" />
                      </linearGradient>
                    </defs>

                    {/* Viscous honey ribbon flowing downwards from rim */}
                    <path
                      d={`M 60,0 C 45,${20 + streamLength * 0.3} 25,${60 + streamLength * 0.6} 10,${100 + streamLength * 0.7}`}
                      stroke="url(#jarMouthFlow)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d={`M 58,2 C 44,${20 + streamLength * 0.3} 25,${60 + streamLength * 0.6} 11,${100 + streamLength * 0.7}`}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      strokeOpacity="0.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>

                {/* 4. JAR BODY: Upright posture, rotates in 3D circle as user scrolls */}
                <div
                  className="relative z-20 w-full flex-1 flex flex-col items-center will-change-transform transition-transform duration-100 ease-out"
                  style={{
                    transform: `rotateY(${jarRotateY}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className="relative w-[215px] sm:w-[245px] md:w-[265px] h-[310px] sm:h-[355px] drop-shadow-2xl">
                    <Image
                      src="/images/honey-jar-open-body.png"
                      alt="Sodagar Farms Authentic Sample Glass Jar Filled With Honey"
                      fill
                      priority
                      sizes="(max-width: 640px) 240px, (max-width: 1024px) 270px, 300px"
                      className="object-contain"
                    />

                    {/* Authentic Sodagar Farms Parchment Label on Glass Jar */}
                    <div className="absolute top-[28%] left-1/2 -translate-x-1/2 w-[140px] sm:w-[155px] py-2.5 px-2 bg-[#FCFBF7]/95 rounded-lg border border-[#063A23]/25 shadow-md flex flex-col items-center text-center space-y-0.5 pointer-events-none">
                      <div className="flex items-center gap-1 text-[#8B6407]">
                        <Sparkles className="w-2.5 h-2.5 text-[#C69214]" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-[#063A23]">
                          Sodagar Farms
                        </span>
                        <Sparkles className="w-2.5 h-2.5 text-[#C69214]" />
                      </div>
                      <p className="font-serif font-extrabold text-[12px] sm:text-[13px] text-[#063A23] leading-tight">
                        100% RAW HONEY
                      </p>
                      <p className="text-[8px] font-bold text-[#8B6407] uppercase tracking-wider">
                        Cold-Extracted • Raw
                      </p>
                      <div className="w-8 h-0.5 bg-[#C69214]/40 my-0.5 rounded-full" />
                      <div className="w-full flex items-center justify-between text-[8px] font-semibold text-[#4E6558] px-1">
                        <span>Lab Tested</span>
                        <span className="font-bold text-[#063A23]">500g</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Authenticity Tag Below Jar */}
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#063A23]/15 text-[#063A23] text-xs font-bold shadow-sm">
                  <Award className="w-3.5 h-3.5 text-[#C69214]" />
                  <span>Artisanal Honey Jar • 500g</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
