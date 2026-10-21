"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  ArrowRight,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
} from "lucide-react";

export default function ProductImagePopup({
  isOpen,
  product,
  initialView = "front",
  onClose,
}) {
  const [currentView, setCurrentView] = useState(initialView);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isPanning, setIsPanning] = useState(false);
  const imageContainerRef = useRef(null);

  // Sync initial view and reset zoom when product or view changes
  useEffect(() => {
    setCurrentView(initialView);
    setZoomScale(1);
    setZoomOrigin({ x: 50, y: 50 });
  }, [initialView, product]);

  // Handle ESC key to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const frontImg = product.frontImage || product.gallery?.[0] || product.image;
  const backImg = product.backImage || product.gallery?.[1] || product.image;
  const activeImage = currentView === "back" ? backImg : frontImg;
  const hasBackImage = Boolean(backImg && backImg !== frontImg);

  // Switch between front and back label views
  const handleViewChange = (view) => {
    setCurrentView(view);
    setZoomScale(1);
    setZoomOrigin({ x: 50, y: 50 });
  };

  // Zoom controls
  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setZoomOrigin({ x: 50, y: 50 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoomScale(1);
    setZoomOrigin({ x: 50, y: 50 });
  };

  // Click on image toggles between 1x and 2.2x zoom at clicked coordinate
  const handleImageClick = (e) => {
    if (!imageContainerRef.current) return;
    if (zoomScale > 1) {
      handleResetZoom();
    } else {
      const rect = imageContainerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      setZoomOrigin({ x, y });
      setZoomScale(2.2);
    }
  };

  // Mouse move pans the zoomed view smoothly
  const handleMouseMove = (e) => {
    if (zoomScale <= 1 || !imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} Image Popup & Zoom`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Popup Container Card */}
      <div
        className="bg-white rounded-3xl max-w-sm sm:max-w-lg lg:max-w-xl w-full p-4 sm:p-6 space-y-3.5 shadow-2xl border border-[#063A23]/15 text-[#063A23] relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#063A23]/10 pb-3">
          <div className="min-w-0">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A7009] bg-[#C69214]/15 px-2 py-0.5 rounded-md">
              {product.category || "Farm Reserve"}
            </span>
            <h4 className="text-base sm:text-xl font-serif font-bold text-[#063A23] mt-0.5 truncate">
              {product.name}
            </h4>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Front / Back Toggle Buttons */}
            {hasBackImage && (
              <div className="flex items-center bg-[#FAF8F5] p-0.5 rounded-lg border border-[#063A23]/10">
                <button
                  type="button"
                  onClick={() => handleViewChange("front")}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                    currentView === "front"
                      ? "btn-gold text-[#063A23] shadow-xs"
                      : "text-[#4E6558] hover:text-[#063A23]"
                  }`}
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => handleViewChange("back")}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                    currentView === "back"
                      ? "btn-gold text-[#063A23] shadow-xs"
                      : "text-[#4E6558] hover:text-[#063A23]"
                  }`}
                >
                  Back
                </button>
              </div>
            )}

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#063A23] flex items-center justify-center transition-colors cursor-pointer border border-[#063A23]/10"
              title="Close Popup (Esc)"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High-Resolution Zoomable Image Stage */}
        <div
          ref={imageContainerRef}
          onClick={handleImageClick}
          onMouseMove={handleMouseMove}
          className={`relative aspect-[4/5] sm:aspect-[1/1] w-full bg-gradient-to-b from-[#FAF8F5] via-[#F4EFE6] to-[#EAE4D7] rounded-2xl overflow-hidden flex items-center justify-center p-4 border border-[#063A23]/10 select-none ${
            zoomScale > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
          }`}
          title={zoomScale > 1 ? "Click to reset zoom (or pan around to inspect)" : "Click to zoom into label & details"}
        >
          {/* Zoomable Image Wrapper */}
          <div
            className="w-full h-full relative will-change-transform"
            style={{
              transform: `scale(${zoomScale})`,
              transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              transition: zoomScale === 1 ? "transform 0.25s ease-out" : "transform 0.08s ease-out",
            }}
          >
            <Image
              src={activeImage}
              alt={`${product.name} - ${currentView === "back" ? "Back Label Inspection" : "Front Bottle View"}`}
              fill
              priority
              sizes="(max-width: 640px) 95vw, 560px"
              className="object-contain p-2 drop-shadow-xl pointer-events-none"
            />
          </div>

          {/* Top Left Purity Certification Badge */}
          <div className="absolute top-3 left-3 pointer-events-none z-10">
            <span className="bg-white/95 backdrop-blur-xs text-[#063A23] text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs border border-[#063A23]/15 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#146338]" />
              <span>{currentView === "back" ? "Nutrition & Certification Label" : "Authentic Bottle Seal"}</span>
            </span>
          </div>

          {/* Interactive Zoom Controls Overlay (Bottom Center/Right) */}
          <div
            className="absolute bottom-3 right-3 z-10 flex items-center gap-1 bg-white/90 backdrop-blur-md p-1 rounded-xl border border-[#063A23]/15 shadow-md"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoomScale <= 1}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#063A23] hover:bg-[#FAF8F5] disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
              title="Zoom Out (-)"
              aria-label="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            <span className="text-[11px] font-bold text-[#063A23] px-1.5 min-w-[38px] text-center">
              {Math.round(zoomScale * 100)}%
            </span>

            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoomScale >= 3}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#063A23] hover:bg-[#FAF8F5] disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
              title="Zoom In (+)"
              aria-label="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            {zoomScale > 1 && (
              <button
                type="button"
                onClick={handleResetZoom}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#8B6407] hover:bg-[#FAF8F5] cursor-pointer transition-colors border-l border-[#063A23]/10 ml-0.5 pl-0.5"
                title="Reset Zoom (100%)"
                aria-label="Reset Zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Zoom Instruction Hint (Bottom Left) */}
          <div className="absolute bottom-3 left-3 pointer-events-none z-10 hidden sm:block">
            <span className="bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-[#E5B842]" />
              <span>{zoomScale > 1 ? "Move cursor to inspect details" : "Click image or (+) to zoom"}</span>
            </span>
          </div>
        </div>

        {/* Footer: Price & Direct Link to Product Page */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div>
            <span className="text-lg sm:text-xl font-serif font-bold text-[#063A23]">
              ₹{product.variants?.[0]?.price || 599}
            </span>
            <span className="text-[11px] text-[#4E6558] block">
              {product.netWeight || product.variants?.[0]?.weight || "500g"} • Lab Tested Pure
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            onClick={onClose}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <span>View Product Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
