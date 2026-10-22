"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sparkles, Menu, X, ArrowUpRight, Send, ShieldCheck } from "lucide-react";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export default function Navbar() {
  const { settings } = useStoreSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Gallery", href: "/#gallery" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all will-change-transform">
      {/* Top Banner */}
      <div className="bg-[#063A23] text-[#FAF8F5] text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4 text-center border-b border-[#C69214]/30 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 sm:gap-4 md:gap-6 flex-wrap font-medium">
          <span className="inline-flex items-center gap-1.5 text-[#E5B842] shrink-0 font-semibold">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>100% Raw Artisanal Harvest 2026</span>
          </span>
          <span className="hidden md:inline text-[#C69214]/50">•</span>
          <span className="hidden md:inline text-[#FAF8F5]/90">Lab Tested Pure • Zero Sugar Syrups</span>
          <span className="hidden sm:inline text-[#C69214]/50">•</span>
          <span className="bg-[#C69214] text-white px-2 sm:px-2.5 py-0.5 rounded text-[10px] sm:text-[11px] font-bold tracking-wide shrink-0 shadow-2xs">
            FREE SHIPPING ₹{settings.freeShippingMin || 999}+
          </span>
        </div>
      </div>

      {/* Main Frosted Glass Navbar */}
      <nav className="glass-panel text-[#063A23] border-b border-[#063A23]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 lg:h-22 flex items-center justify-between">

          {/* Logo with official Sodagar Farms artwork */}
          <Link href="/" className="flex items-center group py-1" aria-label="Sodagar Farms - Home">
            <div className="relative h-12 w-20 sm:h-16 sm:w-24 group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/logo-transparent.png"
                alt="Sodagar Farms Logo"
                fill
                sizes="(max-width: 640px) 80px, 96px"
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 font-medium text-sm text-[#2C4236]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors duration-200 ${isActive
                      ? "text-[#C69214] font-bold"
                      : "text-[#2C4236] hover:text-[#063A23]"
                    }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C69214] rounded-full animate-in fade-in" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Request Honey CTA Button */}
            <Link
              href="/products"
              className="flex items-center gap-1.5 btn-gold px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all transform active:scale-95"
            >
              <Send className="w-3.5 h-3.5 text-white" />
              <span className="hidden xs:inline">Request Order</span>
              <span className="xs:hidden">Order</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#063A23] hover:text-[#C69214] transition-colors rounded-xl bg-white/90 border border-[#063A23]/10 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center shadow-xs"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu with Backdrop */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel bg-white/98 border-b border-[#063A23]/15 px-5 py-4 space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block text-base font-semibold py-3 px-3.5 rounded-xl transition-all ${
                      isActive
                        ? "bg-[#063A23] text-white shadow-xs font-bold"
                        : "text-[#063A23] hover:bg-[#FAF8F5] hover:text-[#C69214]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#063A23]/10 flex flex-col gap-2.5">
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-xl btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-sm min-h-[44px]"
              >
                <Send className="w-4 h-4 text-white" />
                <span>Explore Honey Harvests</span>
              </Link>

              <div className="flex items-center justify-between text-xs text-[#5B7265] pt-1 px-1">
                <Link
                  href="/privacy-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:underline py-1"
                >
                  Privacy &amp; Terms
                </Link>
                <span className="font-medium text-[11px]">FSSAI Lic. 20826004001854</span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
