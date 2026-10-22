"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Calendar,
  Layers,
  Image as ImageIcon,
} from "lucide-react";

export default function GallerySection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Lightbox Modal State
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Fetch gallery items from /api/gallery
  useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();
        if (res.ok && data.items) {
          // Filter to only active items and sort by order
          const activeOnly = data.items
            .filter((item) => item.isActive !== false)
            .sort((a, b) => (a.order || 0) - (b.order || 0));
          setItems(activeOnly);
        }
      } catch (err) {
        console.error("Failed to load gallery items:", err);
      } finally {
        setLoading(false);
      }
    }
    loadGallery();
  }, []);

  // Filter items by category
  const filteredItems = items.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category?.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Extract unique categories for filter pills
  const availableCategories = [
    "All",
    ...new Set(items.map((i) => i.category).filter(Boolean)),
  ];

  // Lightbox navigation (1 by 1)
  const openLightbox = (index) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const nextPhoto = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
  }, [selectedIndex, filteredItems.length]);

  const prevPhoto = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [selectedIndex, filteredItems.length]);

  // Keyboard controls for lightbox (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, nextPhoto, prevPhoto]);

  // If no items at all and done loading, hide section gracefully
  if (!loading && items.length === 0) {
    return null;
  }

  const activePhoto =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#FAF8F5] text-[#063A23] py-16 sm:py-20 lg:py-24 border-b border-[#063A23]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================
            HEADER
            ======================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5B842]/20 border border-[#C69214]/40 text-[#8B6407] text-xs font-semibold uppercase tracking-wider mb-3.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
            <span>Company Activities &amp; Seminars</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold text-[#063A23] leading-tight mb-4">
            Our Field Activities &amp; <br className="hidden sm:inline" />
            <span className="text-[#C69214]">Apiculture Seminars</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4E6558] leading-relaxed">
            From national apiculture conferences and beekeeping training workshops to sustainable honeycomb harvesting in nomadic valleys — explore our living journey.
          </p>

          {/* Category Filter Pills */}
          {availableCategories.length > 2 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#063A23] text-white shadow-xs"
                      : "bg-white border border-[#063A23]/15 text-[#4E6558] hover:text-[#063A23] hover:border-[#063A23]/35"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ========================================================
            GALLERY PHOTO GRID
            ======================================================== */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-2xl bg-[#063A23]/5 animate-pulse"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-12 text-[#4E6558] text-sm">
            No photos found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredItems.map((item, index) => {
              const itemId = item._id || item.id || index;
              return (
                <div
                  key={itemId}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#063A23]/10 border border-[#063A23]/15 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                  title="Click to view photo"
                >
                  {/* Photo Image */}
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  />

                  {/* Top Category Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="bg-[#063A23]/85 backdrop-blur-md text-[#FEF08A] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs border border-white/20">
                      {item.category || "Company Activity"}
                    </span>
                  </div>

                  {/* Hover Maximizer Icon */}
                  <div className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>

                  {/* Dark Vignette Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                  {/* Bottom Captions */}
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white z-10 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                    {item.date && (
                      <div className="flex items-center gap-1.5 text-[11px] text-[#FEF08A] font-semibold mb-1">
                        <Calendar className="w-3 h-3 text-[#FBBF24]" />
                        <span>{item.date}</span>
                      </div>
                    )}

                    <h3 className="font-serif font-bold text-base sm:text-lg text-white leading-snug drop-shadow-sm group-hover:text-[#FBBF24] transition-colors">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="text-xs text-white/80 line-clamp-2 mt-1 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ========================================================
          CLICK-TO-VIEW 1 BY 1: FULLSCREEN LIGHTBOX MODAL
          ======================================================== */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-3 sm:p-6 animate-in fade-in duration-200 select-none"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            aria-label="Close Lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Photo Counter Pill */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-50 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
            <span>
              {selectedIndex + 1} of {filteredItems.length}
            </span>
          </div>

          {/* Navigation Prev Button */}
          {filteredItems.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              aria-label="Previous Photo"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 sm:p-3.5 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Navigation Next Button */}
          {filteredItems.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              aria-label="Next Photo"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 sm:p-3.5 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Main Photo & Caption Container */}
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* High-Resolution Image Frame */}
            <div className="relative w-full max-h-[68vh] aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-black/40 border border-white/15">
              <Image
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                fill
                priority
                quality={95}
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 1200px"
              />
            </div>

            {/* Captions & Metadata Card */}
            <div className="w-full mt-3 sm:mt-4 p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FBBF24] text-[#063A23] px-2 py-0.5 rounded-md">
                    {activePhoto.category || "Company Activity"}
                  </span>
                  {activePhoto.date && (
                    <span className="text-xs text-white/70">
                      • {activePhoto.date}
                    </span>
                  )}
                </div>

                <h3 className="font-serif font-bold text-base sm:text-xl text-white">
                  {activePhoto.title}
                </h3>

                {activePhoto.description && (
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
                    {activePhoto.description}
                  </p>
                )}
              </div>

              {/* Quick 1-by-1 Switch Hint */}
              <div className="shrink-0 text-right hidden sm:block text-[11px] text-white/60">
                <span>Use ← and → keys to browse</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
