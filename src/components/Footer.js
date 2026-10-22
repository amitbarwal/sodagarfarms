"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Sparkles, Send, Check, Phone, Mail, MapPin } from "lucide-react";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export default function Footer() {
  const { settings, cleanPhone } = useStoreSettings();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      try {
        await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName: "Newsletter Subscriber",
            email: email.trim(),
            type: "enquiry",
            subject: "Newsletter Subscription",
            message: "User subscribed to newsletter for seasonal harvest updates.",
            source: "Website Footer Form",
          }),
        });
      } catch (err) {
        console.error("Failed to submit newsletter enquiry:", err);
      }
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#063A23] text-[#E2ECE5] border-t border-[#C69214]/25 relative">
      {/* Newsletter Section */}
      <div className="border-b border-white/10 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#042A19] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 border border-[#C69214]/30 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-xl text-center lg:text-left space-y-2">
              <span className="text-[#F5D77F] text-xs uppercase font-bold tracking-widest flex items-center justify-center lg:justify-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5D77F]" />
                Join The Honey Connoisseurs Circle
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-white leading-tight">
                Stay Connected With Our Apiaries
              </h3>
              <p className="text-xs sm:text-sm text-[#CADACE] leading-relaxed">
                Subscribe for private invitations to seasonal harvest releases, traditional beekeeping journals, and certified lab purity reports.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 bg-[#063A23] border border-[#2E9353] text-[#FAF8F5] px-5 sm:px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md">
                  <Check className="w-4 h-4 text-[#2E9353] shrink-0" />
                  <span>Welcome to the hive! Thank you for subscribing to our harvest updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 sm:gap-2 w-full max-w-md">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="bg-white/10 border border-white/20 focus:border-[#C69214] rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/60 outline-none flex-1 backdrop-blur-sm min-h-[44px]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl btn-gold text-xs sm:text-sm uppercase font-bold tracking-wider transition-colors flex items-center justify-center gap-2 shrink-0 shadow-md min-h-[44px]"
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
            <Link href="/" className="inline-block group" aria-label="Sodagar Farms - Home">
              <div className="bg-white rounded-2xl px-3.5 py-2.5 shadow-md border border-[#C69214]/50 group-hover:border-[#F5D77F] group-hover:scale-105 transition-all duration-300 inline-flex items-center justify-center">
                <div className="relative h-14 w-20 sm:h-16 sm:w-24">
                  <Image
                    src="/images/logo-transparent.png"
                    alt="Sodagar Farms Logo"
                    fill
                    sizes="(max-width: 640px) 80px, 96px"
                    className="object-contain"
                  />
                </div>
              </div>
            </Link>
            <p className="text-xs text-[#CADACE] leading-relaxed max-w-sm">
              Sodagar Farms is dedicated to preserving raw, unfiltered artisanal bee honey in its purest form.
              Every jar is unpasteurized, single-origin floral harvest, cold-extracted to protect delicate living enzymes.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-[#F5D77F] bg-[#042A19] border border-[#C69214]/40 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 font-medium shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#F5D77F]" />
                100% Lab Tested Pure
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
              <li><Link href="/#blog" className="hover:text-[#F5D77F] transition-colors">Apiary Journal &amp; Blog</Link></li>
              <li><Link href="/#faq" className="hover:text-[#F5D77F] transition-colors">FAQ &amp; Testing</Link></li>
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
                <a
                  href={`mailto:${settings.email || "orders@sodagarfarms.com"}`}
                  className="text-white hover:text-[#F5D77F] transition-colors"
                >
                  {settings.email || "orders@sodagarfarms.com"}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F5D77F]" />
                <a
                  href={`tel:${settings.phone || "+919876543210"}`}
                  className="text-white hover:text-[#F5D77F] transition-colors font-mono"
                >
                  {settings.phone || "+91 98765 43210"}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#F5D77F] shrink-0 mt-0.5" />
                <span>{settings.address || "Shivalik Foothills Apiaries & Orchards, India"}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 mt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3B8AD]">
          <p>
            © 2026 {settings.farmName || "Sodagar Farms"}. All Rights Reserved. Devloped by{" "}
            <a
              href="https://agency.ngadm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#F5D77F] underline transition-colors font-medium"
            >
              NextGen Agency
            </a>
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-5 text-center sm:text-left">
            <Link href="/privacy-policy" className="hover:text-[#F5D77F] transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-[#F5D77F] transition-colors">Support</Link>
            <span className="hidden sm:inline text-white/40">•</span>
            <span>FSSAI Lic. Certified</span>
            <span className="hidden sm:inline text-white/40">•</span>
            <span>Lead-Free Glass Packaging</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
