"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Tag,
  ArrowRight,
  Eye,
  Save,
  CheckCircle2,
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  Layers,
  Palette,
  ExternalLink,
} from "lucide-react";

export default function AdBannerView({ triggerNotice }) {
  const [banner, setBanner] = useState({
    isActive: true,
    badge: "Festival Harvest Special",
    title: "Festive Season Nectar: Flat 15% OFF On All Single-Origin Honeys!",
    description: "Experience 100% pure, unpasteurized honey harvested straight from ethical apiaries. Use code SODAGAR15 at order request or WhatsApp checkout.",
    couponCode: "SODAGAR15",
    buttonText: "Claim 15% OFF Honey",
    buttonLink: "#products",
    bannerStyle: "gold-festive",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchBanner() {
      try {
        const res = await fetch("/api/ad-banner");
        if (res.ok) {
          const data = await res.json();
          if (data.banner) {
            setBanner(data.banner);
          }
        }
      } catch (err) {
        console.error("Failed to load banner:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBanner();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/ad-banner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(banner),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (triggerNotice) {
          triggerNotice("Promotional Ad Banner updated successfully!");
        } else {
          alert("Banner saved!");
        }
      } else {
        alert(data.error || "Failed to save banner.");
      }
    } catch (err) {
      console.error("Banner save error:", err);
      alert("Failed to save banner.");
    } finally {
      setSaving(false);
    }
  };

  const applyPreset = (preset) => {
    setBanner((prev) => ({
      ...prev,
      ...preset,
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Storefront Ad Banner Management
            </h2>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                banner.isActive
                  ? "bg-green-100 text-green-800 border-green-200"
                  : "bg-gray-100 text-gray-700 border-gray-300"
              }`}
            >
              {banner.isActive ? "● Live on Homepage" : "○ Inactive"}
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Manage the promotional and festival banner that renders directly below the hero section on the home page
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/#products"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] text-xs font-semibold transition-colors shadow-2xs"
          >
            <span>View on Site</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#4E6558]" />
          </a>
        </div>
      </div>

      {/* Live Preview Panel */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold text-[#063A23]">
          <span className="flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-[#C69214]" />
            Live Storefront Banner Preview
          </span>
          <span className="text-[11px] text-[#4E6558] font-normal">
            Displays below Hero section on Home page
          </span>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#C69214]/40 shadow-md">
          {banner.isActive ? (
            <div className="bg-gradient-to-r from-[#063A23] via-[#0E5131] to-[#063A23] py-5 px-6 text-white relative">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-5 relative z-10">
                <div className="space-y-1 text-center lg:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#C69214]/25 border border-[#F5D77F]/40 text-[#F5D77F] text-[11px] font-bold uppercase tracking-widest">
                    <Sparkles className="w-3 h-3 text-[#F5D77F]" />
                    <span>{banner.badge || "Offer"}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                    {banner.title}
                  </h3>
                  <p className="text-xs text-[#D3E4D9] max-w-xl font-light">
                    {banner.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {banner.couponCode && (
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-dashed border-[#F5D77F]/60 text-xs font-mono font-bold text-[#F5D77F]">
                      <Tag className="w-3 h-3 text-[#F5D77F]" />
                      <span>{banner.couponCode}</span>
                    </div>
                  )}
                  <div className="px-4 py-2 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider text-[#063A23] flex items-center gap-1.5 shadow-sm">
                    <span>{banner.buttonText || "Shop Now"}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-100 p-8 text-center text-xs text-gray-500 font-medium">
              Banner is currently toggled OFF and hidden from the homepage.
            </div>
          )}
        </div>
      </div>

      {/* Editor Form */}
      <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-[#063A23]/10">
          <div>
            <h3 className="font-serif font-bold text-base text-[#063A23]">Banner Settings &amp; Content</h3>
            <p className="text-xs text-[#4E6558]">Customize offer message, coupon code, and active visibility</p>
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <span className="text-xs font-semibold text-[#063A23]">Banner Visibility:</span>
            <input
              type="checkbox"
              checked={banner.isActive}
              onChange={(e) => setBanner({ ...banner, isActive: e.target.checked })}
              className="sr-only"
            />
            <div
              onClick={() => setBanner({ ...banner, isActive: !banner.isActive })}
              className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                banner.isActive ? "bg-[#063A23]" : "bg-gray-300"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  banner.isActive ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </div>
            <span className="text-xs font-bold text-[#063A23]">{banner.isActive ? "ON" : "OFF"}</span>
          </label>
        </div>

        {/* Quick Presets */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#063A23]">Quick Campaign Presets:</label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                applyPreset({
                  badge: "Festive Season Special",
                  title: "Festival of Health: Flat 15% OFF On All Single-Origin Honeys!",
                  description: "Celebrate wellness with 100% raw, unheated honey straight from nomadic apiaries. Use code SODAGAR15 at order request or WhatsApp checkout.",
                  couponCode: "SODAGAR15",
                  buttonText: "Claim 15% OFF",
                })
              }
              className="text-xs px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] font-medium transition-colors cursor-pointer"
            >
              🎉 Festive 15% OFF
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset({
                  badge: "Fresh Autumn Harvest",
                  title: "New Jujube & Rosewood Harvest: Free Gift Jar On Orders Above ₹1,499!",
                  description: "Freshly cold-extracted below 40°C from our Haryana and Shivalik apiaries. Limited unpasteurized reserve.",
                  couponCode: "AUTUMNBLOOM",
                  buttonText: "Explore New Harvest",
                })
              }
              className="text-xs px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] font-medium transition-colors cursor-pointer"
            >
              🍁 Fresh Harvest Special
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset({
                  badge: "NMR Purity Guarantee",
                  title: "100% Laboratory Tested Pure Raw Bee Honey — Direct From Beekeeper",
                  description: "Zero added sugar, zero corn syrup, zero ultra-filtration. Certified below 18% natural hive moisture.",
                  couponCode: "PUREHONEY10",
                  buttonText: "Shop Pure Honey",
                })
              }
              className="text-xs px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] font-medium transition-colors cursor-pointer"
            >
              🍯 Pure Apiary Guarantee
            </button>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#063A23] mb-1">
              Badge Pill Text *
            </label>
            <input
              type="text"
              required
              value={banner.badge || ""}
              onChange={(e) => setBanner({ ...banner, badge: e.target.value })}
              placeholder="e.g. Festival Harvest Special"
              className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] outline-none shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#063A23] mb-1">
              Coupon Code (Optional)
            </label>
            <input
              type="text"
              value={banner.couponCode || ""}
              onChange={(e) => setBanner({ ...banner, couponCode: e.target.value.toUpperCase() })}
              placeholder="e.g. SODAGAR15"
              className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] font-mono outline-none shadow-2xs uppercase"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#063A23] mb-1">
            Main Banner Headline *
          </label>
          <input
            type="text"
            required
            value={banner.title || ""}
            onChange={(e) => setBanner({ ...banner, title: e.target.value })}
            placeholder="e.g. Festive Season Nectar: Flat 15% OFF On All Single-Origin Honeys!"
            className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] outline-none shadow-2xs font-serif text-sm font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#063A23] mb-1">
            Offer Description &amp; Details *
          </label>
          <textarea
            rows={2}
            required
            value={banner.description || ""}
            onChange={(e) => setBanner({ ...banner, description: e.target.value })}
            placeholder="Write details about the discount, festival celebration, and honey authenticity..."
            className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] outline-none shadow-2xs leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#063A23] mb-1">
              Button Action Text *
            </label>
            <input
              type="text"
              required
              value={banner.buttonText || ""}
              onChange={(e) => setBanner({ ...banner, buttonText: e.target.value })}
              placeholder="e.g. Claim 15% OFF Honey"
              className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] outline-none shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#063A23] mb-1">
              Button Target Link *
            </label>
            <input
              type="text"
              required
              value={banner.buttonLink || ""}
              onChange={(e) => setBanner({ ...banner, buttonLink: e.target.value })}
              placeholder="e.g. #products or /products"
              className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] outline-none shadow-2xs"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-[#063A23]/10 flex items-center justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-gold px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#063A23] flex items-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving Changes..." : "Save Banner"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
