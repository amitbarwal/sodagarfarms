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
} from "lucide-react";

export default function GallerySection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lightbox Modal State
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Fetch gallery items from /api/gallery
  useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();
        if (res.ok && data.items) {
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

  // Lightbox navigation (1 by 1)
  const openLightbox = (index) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const nextPhoto = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev + 1) % items.length);
  }, [selectedIndex, items.length]);

  const prevPhoto = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [selectedIndex, items.length]);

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

  // Lock body scroll when lightbox modal is open
  useEffect(() => {
    if (selectedIndex !== null) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [selectedIndex]);

  if (!loading && items.length === 0) {
    return null;
  }

  const activePhoto = selectedIndex !== null ? items[selectedIndex] : null;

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
            From national apiculture conferences and beekeeping training workshops to sustainable honeycomb harvesting in nomadic valleys — explore our living journey. Click any photo to view.
          </p>
        </div>

        {/* ========================================================
            GALLERY PHOTO GRID (MINIMUM 6 IMAGES)
            ======================================================== */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-2xl bg-[#063A23]/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {items.map((item, index) => {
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

                  {/* Date Badge */}
                  {item.date && (
                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span className="bg-[#063A23]/85 backdrop-blur-md text-[#FEF08A] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs border border-white/20 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#FBBF24]" />
                        <span>{item.date}</span>
                      </span>
                    </div>
                  )}

                  {/* Hover Maximizer Icon */}
                  <div className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>

                  {/* Dark Vignette Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Bottom Caption: Title & View Prompt */}
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white z-10 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-serif font-bold text-base sm:text-lg text-white leading-snug drop-shadow-sm group-hover:text-[#FBBF24] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#FEF08A]/90 mt-1 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Click to view photo &rarr;
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ========================================================
          CLICK-TO-VIEW 1 BY 1: LIGHTBOX MODAL (PROPERLY BELOW HEADER)
          ======================================================== */}
      {activePhoto && (
        <div
          className="fixed inset-x-0 bottom-0 top-[96px] sm:top-[116px] lg:top-[124px] z-50 flex flex-col items-center justify-between bg-black/95 backdrop-blur-md border-t border-white/10 p-3 sm:p-6 animate-in fade-in duration-200 select-none overflow-hidden"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            aria-label="Close Lightbox"
            className="absolute top-3 right-3 sm:top-5 sm:right-6 z-50 p-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Photo Counter Pill */}
          <div className="absolute top-3 left-3 sm:top-5 sm:left-6 z-50 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-lg">
            <span>
              {selectedIndex + 1} of {items.length}
            </span>
          </div>

          {/* Navigation Prev Button */}
          {items.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              aria-label="Previous Photo"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 sm:p-3.5 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Navigation Next Button */}
          {items.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              aria-label="Next Photo"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 sm:p-3.5 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Main Photo & Caption Container */}
          <div
            className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center px-2 sm:px-12 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* High-Resolution Image Frame */}
            <div className="relative w-full h-[56vh] sm:h-[62vh] max-h-[680px] rounded-2xl overflow-hidden shadow-2xl bg-black/60 border border-white/15 flex items-center justify-center">
              <Image
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                fill
                priority
                quality={95}
                className="object-contain p-1"
                sizes="(max-width: 1024px) 100vw, 1200px"
              />
            </div>

            {/* Captions Bar */}
            <div className="w-full max-w-4xl mt-3 p-3 sm:p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-white shadow-xl flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                {activePhoto.date && (
                  <span className="text-xs text-[#FEF08A] font-semibold block mb-0.5">
                    {activePhoto.date}
                  </span>
                )}
                <h3 className="font-serif font-bold text-sm sm:text-lg text-white truncate">
                  {activePhoto.title}
                </h3>
              </div>

              {/* 1-by-1 Switch Hint */}
              <div className="shrink-0 text-right text-[11px] text-white/60 hidden sm:block">
                <span>Use ← and → keys to browse</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
