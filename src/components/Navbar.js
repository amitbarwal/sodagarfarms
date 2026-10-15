"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sparkles, Menu, X, ArrowUpRight, Send, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all">
      {/* Top Banner */}
      <div className="bg-[#063A23] text-[#FAF8F5] text-xs py-2 px-4 text-center border-b border-[#C69214]/30 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-6 flex-wrap font-medium">
          <span className="flex items-center gap-1.5 text-[#E5B842]">
            <Sparkles className="w-3.5 h-3.5" />
            100% Raw, Natural &amp; Organic Harvest 2026
          </span>
          <span className="hidden sm:inline text-[#C69214]/50">•</span>
          <span className="hidden sm:inline text-[#FAF8F5]/90">NMR Certified Pure • Zero Sugar Syrups</span>
          <span className="hidden sm:inline text-[#C69214]/50">•</span>
          <span className="bg-[#C69214] text-white px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide">
            FREE SHIPPING ON ORDERS ₹999+
          </span>
        </div>
      </div>

      {/* Main Frosted Glass Navbar */}
      <nav className="glass-panel text-[#063A23] border-b border-[#063A23]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-22 flex items-center justify-between">

          {/* Logo with official Sodagar Farms artwork */}
          <Link href="/" className="flex items-center gap-3.5 group py-1">
            <div className="relative h-13 w-13 sm:h-16 sm:w-16 rounded-xl bg-white p-1 flex items-center justify-center shadow-xs border border-[#063A23]/10 group-hover:border-[#C69214]/50 group-hover:scale-105 transition-all duration-300">
              <Image
                src="/images/logo-transparent.png"
                alt="Sodagar Farms Logo"
                fill
                sizes="64px"
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-serif font-bold tracking-wide text-[#063A23] group-hover:text-[#C69214] transition-colors leading-none">
                SODAGAR <span className="text-[#C69214] font-normal">FARMS</span>
              </span>
              <span className="text-[10px] tracking-[0.28em] text-[#0A4D2E] uppercase font-sans font-semibold mt-1">
                Pure • Natural • Organic
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-[#2C4236]">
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

          {/* Quick Actions & Admin */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Admin Portal Link */}
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold bg-white text-[#063A23] border border-[#063A23]/15 hover:border-[#C69214] hover:bg-[#FAF8F5] transition-all shadow-xs"
              title="Admin Lead Management Portal"
            >
              <span className="w-2 h-2 rounded-full bg-[#146338] animate-pulse" />
              <span className="hidden sm:inline">Admin</span>
            </Link>

            {/* Request Honey CTA Button */}
            <Link
              href="/products"
              className="flex items-center gap-1.5 btn-gold px-4 py-2 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all transform active:scale-95"
            >
              <Send className="w-3.5 h-3.5 text-[#063A23]" />
              <span>Request Order</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#063A23] hover:text-[#C69214] transition-colors rounded-lg bg-white/70 border border-[#063A23]/10 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel bg-white/95 border-b border-[#063A23]/15 px-6 py-6 space-y-4 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-base font-medium py-1.5 ${pathname === link.href
                    ? "text-[#C69214] font-bold"
                    : "text-[#063A23] hover:text-[#C69214]"
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-[#063A23]/10">
              <Link
                href="/privacy-policy"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-xs text-[#5B7265] py-1"
              >
                Privacy Policy &amp; Terms
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
