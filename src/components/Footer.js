"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Sparkles, Send, Check, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#063A23] text-[#E2ECE5] border-t border-[#C69214]/25 relative">
      {/* Newsletter Section */}
      <div className="border-b border-white/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#042A19] rounded-3xl p-8 sm:p-12 border border-[#C69214]/30 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left space-y-2">
              <span className="text-[#F5D77F] text-xs uppercase font-bold tracking-widest flex items-center justify-center lg:justify-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5D77F]" />
                Join The Honey Connoisseurs Circle
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Receive 10% Off Your First Jar
              </h3>
              <p className="text-xs sm:text-sm text-[#CADACE]">
                Subscribe for private invitations to seasonal harvest releases, beekeeping journals, and certified lab purity reports.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 bg-[#063A23] border border-[#2E9353] text-[#FAF8F5] px-6 py-3.5 rounded-xl text-sm font-semibold shadow-md">
                  <Check className="w-4 h-4 text-[#2E9353]" />
                  <span>Welcome to the hive! Use promo code: <strong className="text-[#F5D77F]">SODAGAR10</strong></span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="bg-white/10 border border-white/20 focus:border-[#C69214] rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/60 outline-none flex-1 backdrop-blur-sm"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl btn-gold text-xs uppercase font-bold tracking-wider transition-colors flex items-center justify-center gap-2 shrink-0 shadow-md"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info with Official Logo */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3.5 group inline-flex">
              <div className="relative h-14 w-14 rounded-2xl bg-white p-1 flex items-center justify-center shadow-md border border-[#C69214]/50 group-hover:scale-105 transition-transform">
                <Image
                  src="/images/logo-transparent.png"
                  alt="Sodagar Farms Logo"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-white tracking-wide">
                  SODAGAR <span className="text-[#F5D77F] font-normal">FARMS</span>
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#F5D77F] uppercase font-sans font-medium">
                  Pure • Natural • Organic
                </span>
              </div>
            </Link>
            <p className="text-xs text-[#CADACE] leading-relaxed max-w-sm">
              Sodagar Farms is dedicated to preserving raw, unfiltered artisanal bee honey in its purest form.
              Every jar is unpasteurized, single-origin floral harvest, cold-extracted to protect delicate living enzymes.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-[#F5D77F] bg-[#042A19] border border-[#C69214]/40 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 font-medium shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#F5D77F]" />
                100% NMR Lab Certified Pure
              </span>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#F5D77F] uppercase tracking-wider font-sans">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#CADACE]">
              <li><Link href="/" className="hover:text-[#F5D77F] transition-colors">Home Page</Link></li>
              <li><Link href="/products" className="hover:text-[#F5D77F] transition-colors">Our Honey Harvests</Link></li>
              <li><Link href="/about" className="hover:text-[#F5D77F] transition-colors">About Our Apiaries</Link></li>
              <li><Link href="/contact" className="hover:text-[#F5D77F] transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#F5D77F] transition-colors">Privacy &amp; Terms</Link></li>
            </ul>
          </div>

          {/* Harvests */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#F5D77F] uppercase tracking-wider font-sans">
              Single-Origins
            </h4>
            <ul className="space-y-2.5 text-xs text-[#CADACE]">
              <li><Link href="/products/indian-jujube-honey" className="hover:text-[#F5D77F] transition-colors">Indian Jujube Honey</Link></li>
              <li><Link href="/products/indian-rosewood-honey" className="hover:text-[#F5D77F] transition-colors">Indian Rosewood Honey</Link></li>
              <li><Link href="/products/himalayan-multi-flora-honey" className="hover:text-[#F5D77F] transition-colors">Himalayan Multi-Flora Honey</Link></li>
              <li><Link href="/products/mustard-honey" className="hover:text-[#F5D77F] transition-colors">Mustard Honey</Link></li>
              <li><Link href="/products/eucalyptus-honey" className="hover:text-[#F5D77F] transition-colors">Eucalyptus Honey</Link></li>
            </ul>
          </div>

          {/* Direct Support & Apiary Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#F5D77F] uppercase tracking-wider font-sans">
              Apiary Direct
            </h4>
            <div className="space-y-2.5 text-xs text-[#CADACE]">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F5D77F]" />
                <span className="text-white">orders@sodagarfarms.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F5D77F]" />
                <span className="text-white">+91 98765 00000</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#F5D77F] shrink-0 mt-0.5" />
                <span>Shivalik Foothills Apiaries &amp; Orchards, India</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 mt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3B8AD]">
          <p>© {new Date().getFullYear()} Sodagar Farms. All Rights Reserved. Pure • Natural • Organic.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#F5D77F] transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-[#F5D77F] transition-colors">Support</Link>
            <span className="text-white/40">•</span>
            <span>FSSAI Lic. Certified</span>
            <span>Lead-Free Glass Packaging</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
