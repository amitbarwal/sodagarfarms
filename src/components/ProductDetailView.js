"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  ShieldCheck,
  Award,
  Truck,
  Sparkles,
  Maximize2,
  CheckCircle2,
  Send,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Phone,
  HelpCircle,
  FileText,
  Clock,
  MapPin,
  Leaf,
  Eye,
} from "lucide-react";
import OrderRequestModal from "@/components/OrderRequestModal";
import ProductImagePopup from "@/components/ProductImagePopup";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export default function ProductDetailView({ product, relatedProducts = [] }) {
  const { settings } = useStoreSettings();

  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || { weight: "500g", price: 599, originalPrice: 699 }
  );

  // Gallery state: index or "front" | "back"
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeLabelView, setActiveLabelView] = useState("front");

  // Image Popup & Zoom state (Opens on Click)
  const [popupModalProduct, setPopupModalProduct] = useState(product);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupView, setPopupView] = useState("front");

  // Order Request Modal state
  const [orderModalProduct, setOrderModalProduct] = useState(product);
  const [orderModalVariant, setOrderModalVariant] = useState(
    product.variants?.[0] || { weight: "500g", price: 599 }
  );
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Other Products section state
  const [otherCategory, setOtherCategory] = useState("All");
  const [otherCardViews, setOtherCardViews] = useState({});
  const [otherVariants, setOtherVariants] = useState({});

  // Active tab in details section
  const [activeTab, setActiveTab] = useState("description");

  const frontImg = product.frontImage || product.gallery?.[0] || product.image;
  const backImg = product.backImage || product.gallery?.[1] || product.image;

  // Build gallery array
  const galleryImages = React.useMemo(() => {
    const list = [];
    if (frontImg) list.push({ url: frontImg, label: "Front Label View", view: "front" });
    if (backImg && backImg !== frontImg) list.push({ url: backImg, label: "Back Nutritional Label", view: "back" });
    if (product.gallery && Array.isArray(product.gallery)) {
      product.gallery.forEach((url, i) => {
        if (url && url !== frontImg && url !== backImg) {
          list.push({ url, label: `Harvest View ${i + 1}`, view: "extra" });
        }
      });
    }
    return list.length > 0 ? list : [{ url: product.image, label: "Product View", view: "front" }];
  }, [frontImg, backImg, product.gallery, product.image]);

  const currentDisplayImage = galleryImages[activeImageIndex]?.url || frontImg;

  const discountPercentage = selectedVariant.originalPrice
    ? Math.round(
        ((selectedVariant.originalPrice - selectedVariant.price) /
          selectedVariant.originalPrice) *
          100
      )
    : 0;

  // Click trigger for Main Image Popup & Zoom
  const handleImageClick = () => {
    setPopupModalProduct(product);
    setPopupView(galleryImages[activeImageIndex]?.view || "front");
    setIsPopupOpen(true);
  };

  // WhatsApp Order Link generator
  const getWhatsAppLink = () => {
    const phone = (settings.whatsappNumber || settings.contactPhone || "919416244670").replace(/\D/g, "");
    const msg = encodeURIComponent(
      `Hello Sodagar Farms! I would like to order *${product.name}* (${selectedVariant.weight} at ₹${selectedVariant.price}). Please share availability and dispatch details.`
    );
    return `https://wa.me/${phone}?text=${msg}`;
  };

  return (
    <div className="bg-[#FAF8F5] text-[#063A23] min-h-screen">
      {/* Breadcrumbs Navigation */}
      <nav aria-label="Breadcrumb" className="bg-[#F5F2EB] border-b border-[#063A23]/10 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center gap-2 text-xs text-[#4E6558] flex-wrap">
            <li>
              <Link href="/" className="hover:text-[#063A23] transition-colors flex items-center gap-1 font-medium">
                Home
              </Link>
            </li>
            <li><ChevronRight className="w-3.5 h-3.5 opacity-50" /></li>
            <li>
              <Link href="/products" className="hover:text-[#063A23] transition-colors font-medium">
                Products
              </Link>
            </li>
            <li><ChevronRight className="w-3.5 h-3.5 opacity-50" /></li>
            <li>
              <span className="text-[#8B6407] font-semibold bg-[#C69214]/15 px-2 py-0.5 rounded-md">
                {product.category || "Farm Reserve"}
              </span>
            </li>
            <li><ChevronRight className="w-3.5 h-3.5 opacity-50" /></li>
            <li className="font-bold text-[#063A23] truncate max-w-[220px] sm:max-w-none" aria-current="page">
              {product.name}
            </li>
          </ol>
        </div>
      </nav>

      {/* Main Product Showcase Section */}
      <section className="py-8 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Image Gallery & Inspection */}
            <div className="lg:col-span-6 space-y-4">
              {/* Featured Image Container */}
              <div
                className="relative aspect-[4/5] sm:aspect-square w-full bg-gradient-to-b from-white via-[#F5F2EB] to-[#EAE4D7] rounded-3xl border border-[#063A23]/15 overflow-hidden flex items-center justify-center p-4 sm:p-8 cursor-zoom-in group shadow-md"
                onClick={handleImageClick}
                title="Click to view image & zoom into details"
              >
                <Image
                  src={currentDisplayImage}
                  alt={`${product.name} - High Resolution Inspection`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500 drop-shadow-xl"
                />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
                  {product.isBestSeller && (
                    <span className="btn-gold text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#063A23]" />
                      ★ Bestseller
                    </span>
                  )}
                  {product.isNewHarvest && (
                    <span className="bg-[#063A23] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                      2026 Fresh Harvest
                    </span>
                  )}
                  <span className="bg-white/95 backdrop-blur-md text-[#063A23] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs border border-[#063A23]/15">
                    100% Lab Tested
                  </span>
                </div>

                {/* Fullscreen Zoom Hint Button */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#063A23] shadow-md flex items-center justify-center border border-[#063A23]/10 group-hover:scale-110 transition-transform">
                    <Maximize2 className="w-4 h-4 text-[#8B6407]" />
                  </div>
                </div>

                {/* Hover Center Overlay Badge */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 pointer-events-none flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 bg-[#063A23]/90 backdrop-blur-md text-[#E5B842] text-xs font-bold px-4 py-2 rounded-full shadow-xl border border-[#E5B842]/30 flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-[#E5B842]" />
                    <span>Click to Zoom &amp; Inspect</span>
                  </div>
                </div>

                {/* Bottom View Switcher (Front / Back) */}
                {backImg && backImg !== frontImg && (
                  <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 bg-black/70 backdrop-blur-md p-1 rounded-xl border border-white/20 shadow-lg">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const frontIdx = galleryImages.findIndex((g) => g.view === "front");
                        if (frontIdx !== -1) setActiveImageIndex(frontIdx);
                        setActiveLabelView("front");
                      }}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        galleryImages[activeImageIndex]?.view === "front"
                          ? "bg-[#C69214] text-[#063A23] shadow-xs font-extrabold"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      Front Label
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const backIdx = galleryImages.findIndex((g) => g.view === "back");
                        if (backIdx !== -1) setActiveImageIndex(backIdx);
                        setActiveLabelView("back");
                      }}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        galleryImages[activeImageIndex]?.view === "back"
                          ? "bg-[#C69214] text-[#063A23] shadow-xs font-extrabold"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      Back Certifications
                    </button>
                  </div>
                )}
              </div>

              {/* Thumbnails Row */}
              {galleryImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2">
                  {galleryImages.map((imgObj, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all p-1.5 shrink-0 bg-white cursor-pointer ${
                        activeImageIndex === idx
                          ? "border-[#C69214] shadow-md scale-105"
                          : "border-[#063A23]/10 hover:border-[#063A23]/30 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={imgObj.url}
                        alt={imgObj.label}
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Assurance Feature Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="glass-panel p-3 rounded-2xl flex items-center gap-2.5 shadow-2xs">
                  <ShieldCheck className="w-5 h-5 text-[#146338] shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-[#063A23]">Lab Tested Pure</p>
                    <p className="text-[10px] text-[#4E6558]">Zero Added Invert Sugars</p>
                  </div>
                </div>
                <div className="glass-panel p-3 rounded-2xl flex items-center gap-2.5 shadow-2xs">
                  <Award className="w-5 h-5 text-[#C69214] shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-[#063A23]">Cold-Extracted</p>
                    <p className="text-[10px] text-[#4E6558]">Unpasteurized &lt; 40°C</p>
                  </div>
                </div>
                <div className="glass-panel p-3 rounded-2xl flex items-center gap-2.5 shadow-2xs col-span-2 sm:col-span-1">
                  <Truck className="w-5 h-5 text-[#146338] shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-[#063A23]">Farm Direct Dispatch</p>
                    <p className="text-[10px] text-[#4E6558]">Free Shipping ₹999+</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Title, Pricing, Variant Selection, Direct Order Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                {/* Category & Rating */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#8B6407] bg-[#C69214]/15 border border-[#C69214]/30 px-3 py-1 rounded-md">
                    {product.category || "Artisanal Honey Reserve"}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#C69214] font-semibold text-xs">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[#063A23] font-bold">{product.rating || 4.95}</span>
                    <span className="text-[#4E6558]">({product.reviewCount || 120} verified customer reviews)</span>
                  </div>
                </div>

                {/* Primary Heading */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#063A23] tracking-tight">
                  {product.name}
                </h1>

                {/* Subtitle / Short Description */}
                <p className="mt-2 text-xs sm:text-sm md:text-base text-[#4E6558] leading-relaxed">
                  {product.subtitle || product.shortDescription || product.description}
                </p>
              </div>

              {/* Pricing & Savings Banner */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#063A23]/10 shadow-xs flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#4E6558] font-medium">Price for {selectedVariant.weight}:</p>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#063A23]">
                      ₹{selectedVariant.price}
                    </span>
                    {selectedVariant.originalPrice && selectedVariant.originalPrice > selectedVariant.price && (
                      <span className="text-xs sm:text-sm text-[#4E6558]/60 line-through">
                        ₹{selectedVariant.originalPrice}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#4E6558] mt-1">
                    Inclusive of all taxes • Authentic farm packaging
                  </p>
                </div>
              </div>

              {/* Weight / Jar Size Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#063A23]">
                    <span>Select Packaging Size:</span>
                    <span className="text-[#8B6407] font-semibold">Selected: {selectedVariant.weight}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    {product.variants.map((v) => {
                      const isSel = selectedVariant.weight === v.weight;
                      return (
                        <button
                          key={v.weight}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={`p-3 min-h-[52px] rounded-xl border text-left transition-all cursor-pointer relative ${
                            isSel
                              ? "bg-[#063A23] text-white border-[#063A23] shadow-md ring-2 ring-[#C69214]"
                              : "bg-white text-[#063A23] border-[#063A23]/15 hover:border-[#C69214]"
                          }`}
                        >
                          <p className="text-xs sm:text-sm font-bold">{v.weight}</p>
                          <p className={`text-sm sm:text-base font-serif font-bold mt-0.5 ${isSel ? "text-[#E5B842]" : "text-[#063A23]"}`}>
                            ₹{v.price}
                          </p>
                          {v.originalPrice && v.originalPrice > v.price && (
                            <p className={`text-[10px] sm:text-[11px] ${isSel ? "text-white/70" : "text-[#4E6558]/70"}`}>
                              Save ₹{v.originalPrice - v.price}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Primary Call to Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOrderModalOpen(true)}
                  className="w-full min-h-[48px] py-3.5 sm:py-4 rounded-2xl btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer active:scale-98"
                >
                  <Send className="w-4 h-4 text-[#063A23]" />
                  <span>Request Order / Direct Farm Dispatch</span>
                </button>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] py-3.5 sm:py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <Phone className="w-4 h-4" />
                  <span>Order Directly via WhatsApp Chat</span>
                </a>
              </div>

              {/* Farm Origin & Harvesting Metadata Card */}
              <div className="bg-[#F5F2EB] p-4 sm:p-5 rounded-2xl border border-[#063A23]/10 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-[#063A23] font-bold">
                  <Leaf className="w-4 h-4 text-[#146338]" />
                  <span className="uppercase tracking-wider">Harvest Origin &amp; Purity Profile</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-[#2C4236] pt-1">
                  <div>
                    <span className="text-[#4E6558] block text-[11px] sm:text-xs">Apiary Location</span>
                    <span className="font-semibold">{product.harvestRegion || "Fatehabad, Haryana"}</span>
                  </div>
                  <div>
                    <span className="text-[#4E6558] block text-[11px] sm:text-xs">Floral Source</span>
                    <span className="font-semibold">{product.floralSource || "Monofloral Harvest"}</span>
                  </div>
                  <div>
                    <span className="text-[#4E6558] block text-[11px] sm:text-xs">FSSAI License</span>
                    <span className="font-semibold">{product.fssaiNumber || "20826004001854"}</span>
                  </div>
                  <div>
                    <span className="text-[#4E6558] block text-[11px] sm:text-xs">Processing</span>
                    <span className="font-semibold">Unheated, Raw, Unpasteurized</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Details & Specifications Tabs */}
      <section className="py-8 sm:py-14 bg-white border-t border-[#063A23]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {/* Tabs Navigation */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar border-b border-[#063A23]/10 pb-3">
            {[
              { id: "description", label: "Harvest Story & Purity" },
              { id: "benefits", label: "Health & Ayurveda Benefits" },
              { id: "usage", label: "Directions & Storage" },
              { id: "crystallization", label: "Why Raw Honey Crystallizes" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-3.5 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
                  activeTab === tab.id
                    ? "btn-gold shadow-xs"
                    : "text-[#4E6558] hover:text-[#063A23] hover:bg-[#FAF8F5]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          </div>

          {/* Tab Content Display */}
          <div className="space-y-4">
            {activeTab === "description" && (
              <div className="space-y-4 text-sm text-[#2C4236] leading-relaxed animate-in fade-in">
                <h3 className="font-serif font-bold text-xl text-[#063A23]">
                  About {product.name}
                </h3>
                <p>{product.description}</p>
                <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-[#063A23]/10 space-y-2 mt-4">
                  <h4 className="font-bold text-[#063A23] text-xs uppercase tracking-wider">
                    Pure Ingredients &amp; Integrity
                  </h4>
                  <p className="text-xs text-[#4E6558]">
                    {product.ingredients || `100% Pure, Unadulterated ${product.name}. Free from all chemical residues, antibiotics, corn syrups, and added coloring.`}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "benefits" && (
              <div className="space-y-4 text-sm text-[#2C4236] leading-relaxed animate-in fade-in">
                <h3 className="font-serif font-bold text-xl text-[#063A23]">
                  Natural Wellness &amp; Ayurvedic Benefits
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {(product.benefits && product.benefits.length > 0
                    ? product.benefits
                    : [
                        "Rich in natural living plant enzymes and bee pollen",
                        "Supports strong respiratory and immune defenses",
                        "Promotes digestive wellness and gut microbiome health",
                        "Pure natural source of sustained morning energy",
                        "Soothes throat irritation and cough naturally",
                      ]
                  ).map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10">
                      <CheckCircle2 className="w-4 h-4 text-[#146338] shrink-0 mt-0.5" />
                      <span className="text-xs font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "usage" && (
              <div className="space-y-4 text-sm text-[#2C4236] leading-relaxed animate-in fade-in">
                <h3 className="font-serif font-bold text-xl text-[#063A23]">
                  How to Consume &amp; Store
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#FAF8F5] p-4.5 rounded-2xl border border-[#063A23]/10 space-y-2">
                    <h4 className="font-bold text-[#063A23] text-xs uppercase tracking-wider">Directions of Use</h4>
                    <ul className="space-y-1.5 text-xs text-[#4E6558] list-disc list-inside">
                      <li>Consume 1-2 teaspoons directly every morning on an empty stomach</li>
                      <li>Mix into lukewarm water or herbal green tea (below 40°C)</li>
                      <li>Use as a wholesome replacement for white table sugar</li>
                    </ul>
                  </div>

                  <div className="bg-[#FAF8F5] p-4.5 rounded-2xl border border-[#063A23]/10 space-y-2">
                    <h4 className="font-bold text-[#063A23] text-xs uppercase tracking-wider">Storage Guidelines</h4>
                    <ul className="space-y-1.5 text-xs text-[#4E6558] list-disc list-inside">
                      <li>Store at ambient room temperature away from direct sunlight</li>
                      <li>Keep the lid sealed tightly after each use</li>
                      <li>Never refrigerate pure raw honey</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "crystallization" && (
              <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#063A23]/10 space-y-3 text-sm text-[#2C4236] leading-relaxed animate-in fade-in">
                <h3 className="font-serif font-bold text-xl text-[#063A23]">
                  Why Real Raw Honey Crystallizes
                </h3>
                <p className="text-xs sm:text-sm text-[#4E6558]">
                  Crystallization is the definitive scientific signature of raw, living honey. Because our harvests are never heated above hive temperature (&lt; 40°C) and never ultra-filtered to strip away natural bee pollen, glucose naturally forms fine crystals over time.
                </p>
                <p className="text-xs sm:text-sm text-[#4E6558]">
                  If you prefer a pourable liquid consistency, simply stand the glass jar in a warm water bath below 40°C for a few minutes. Do not microwave.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Our Other Farm Products Showcase */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-[#FAF8F5] border-t border-[#063A23]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-2xs mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
                  <span>From Our Haryana Apiaries &amp; Farm Reserve</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#063A23]">
                  Our Other Farm Harvests &amp; Products
                </h2>
                <p className="text-xs sm:text-sm text-[#4E6558] mt-1 max-w-2xl">
                  Explore our pure cold-extracted single-origin honey, traditional Vedic Bilona cow ghee, wholesome dry fruit infusions, and authentic spices. Click any product to view its complete details.
                </p>
              </div>

              <Link
                href="/products"
                className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer"
              >
                <span>View All ({relatedProducts.length + 1})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Category Filter Pills for Other Products */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {["All", "Honey", "Dry Fruits", "Masala", "Butter"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setOtherCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    otherCategory === cat
                      ? "btn-gold shadow-xs scale-105"
                      : "bg-white text-[#4E6558] hover:bg-[#F5F2EB] hover:text-[#063A23] border border-[#063A23]/10 shadow-2xs"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {(otherCategory === "All"
                ? relatedProducts
                : relatedProducts.filter((p) => p.category === otherCategory)
              ).map((rel) => {
                const relId = rel._id || rel.id || rel.slug;
                const currentRelView = otherCardViews[relId] || "front";
                const relDisplayImage =
                  currentRelView === "back"
                    ? rel.backImage || rel.gallery?.[1] || rel.image
                    : rel.frontImage || rel.gallery?.[0] || rel.image;

                const currentRelVariant =
                  otherVariants[relId] || rel.variants?.[0] || { weight: "500g", price: 599 };

                const relDiscount = currentRelVariant.originalPrice
                  ? Math.round(
                      ((currentRelVariant.originalPrice - currentRelVariant.price) /
                        currentRelVariant.originalPrice) *
                        100
                    )
                  : 0;

                return (
                  <div
                    key={rel.slug}
                    className="group bg-white rounded-2xl border border-[#063A23]/10 hover:border-[#C69214]/60 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden h-full"
                  >
                    {/* Image Area -> Click shows image popup & zoom */}
                    <div
                      className="relative aspect-[4/5] w-full bg-gradient-to-b from-[#FAF8F5] via-[#F4EFE6] to-[#EAE4D7] overflow-hidden flex items-center justify-center p-3 cursor-zoom-in block group/img"
                      onClick={() => {
                        setPopupModalProduct(rel);
                        setPopupView(currentRelView);
                        setIsPopupOpen(true);
                      }}
                      title={`Click to view and zoom ${rel.name} image`}
                    >
                      <Image
                        src={relDisplayImage}
                        alt={`${rel.name} - ${currentRelView === "back" ? "Back Label" : "Front View"}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                      />

                      {/* Top Status Badge */}
                      <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 pointer-events-none">
                        {rel.isBestSeller ? (
                          <span className="btn-gold text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs uppercase tracking-wider">
                            ★ Bestseller
                          </span>
                        ) : (
                          <span className="bg-white/95 backdrop-blur-xs text-[#063A23] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-2xs border border-[#063A23]/15">
                            Lab Tested
                          </span>
                        )}
                      </div>

                      {/* Image Zoom Inspection Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPopupModalProduct(rel);
                          setPopupView(currentRelView);
                          setIsPopupOpen(true);
                        }}
                        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#063A23] shadow-md transition-all flex items-center justify-center cursor-pointer hover:scale-110 border border-[#063A23]/10"
                        title="Click to Zoom & Inspect Label"
                        aria-label="View and Zoom Product Image"
                      >
                        <Eye className="w-4 h-4 text-[#063A23]" />
                      </button>

                      {/* Hover / Tap Zoom Badge */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 pointer-events-none flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 bg-[#063A23]/90 backdrop-blur-md text-[#E5B842] text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg border border-[#E5B842]/30 flex items-center gap-1.5">
                          <Maximize2 className="w-3 h-3 text-[#E5B842]" />
                          <span>Click to Zoom</span>
                        </div>
                      </div>

                      {/* Minimalist Front / Back Segmented Control */}
                      {rel.backImage && rel.backImage !== rel.frontImage && (
                        <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-0.5 bg-black/65 backdrop-blur-md p-0.5 rounded-lg border border-white/15 shadow-md">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOtherCardViews((prev) => ({ ...prev, [relId]: "front" }));
                            }}
                            className={`px-2 py-0.5 text-[9px] font-bold rounded-md transition-all cursor-pointer ${
                              currentRelView === "front"
                                ? "bg-[#C69214] text-[#063A23] shadow-2xs font-extrabold"
                                : "text-white/80 hover:text-white"
                            }`}
                          >
                            Front
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOtherCardViews((prev) => ({ ...prev, [relId]: "back" }));
                            }}
                            className={`px-2 py-0.5 text-[9px] font-bold rounded-md transition-all cursor-pointer ${
                              currentRelView === "back"
                                ? "bg-[#C69214] text-[#063A23] shadow-2xs font-extrabold"
                                : "text-white/80 hover:text-white"
                            }`}
                          >
                            Back
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Card Content Body */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-medium text-[#4E6558] pt-0.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A7009] bg-[#C69214]/15 px-2 py-0.5 rounded-md truncate max-w-[130px]">
                            {rel.category || "Farm Reserve"}
                          </span>
                          <div className="flex items-center gap-1 text-[#C69214] font-semibold shrink-0">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="text-[#063A23] font-bold text-[11px]">{rel.rating || 4.9}</span>
                          </div>
                        </div>

                        {/* Product Title Link */}
                        <Link
                          href={`/products/${rel.slug}`}
                          className="group/title block pt-0.5"
                          title={`View ${rel.name} Details`}
                        >
                          <h4 className="text-[15px] font-serif font-bold text-[#063A23] group-hover/title:text-[#8B6407] transition-colors truncate">
                            {rel.name}
                          </h4>
                        </Link>

                        <p className="text-[11px] text-[#4E6558] line-clamp-2 h-7.5 leading-snug">
                          {rel.subtitle || rel.shortDescription || rel.description}
                        </p>
                      </div>

                      {/* Weight Variant Selector */}
                      {rel.variants && rel.variants.length > 0 && (
                        <div className="flex items-center justify-between gap-1 h-7">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {rel.variants.map((v) => (
                              <button
                                key={v.weight}
                                type="button"
                                onClick={() =>
                                  setOtherVariants((prev) => ({ ...prev, [relId]: v }))
                                }
                                className={`py-0.5 px-2 text-[10px] font-semibold rounded-md border transition-all cursor-pointer ${
                                  currentRelVariant.weight === v.weight
                                    ? "bg-[#063A23] border-[#063A23] text-white font-bold"
                                    : "bg-[#FAF8F5] border-[#063A23]/15 text-[#4E6558] hover:border-[#C69214]"
                                }`}
                              >
                                {v.weight}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Bottom Pricing & Actions */}
                      <div className="pt-2.5 border-t border-[#063A23]/10 flex items-center justify-between gap-2 mt-auto">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-bold font-serif text-[#063A23]">
                              ₹{currentRelVariant.price}
                            </span>
                            {currentRelVariant.originalPrice &&
                              currentRelVariant.originalPrice > currentRelVariant.price && (
                                <span className="text-[10px] text-[#4E6558]/60 line-through">
                                  ₹{currentRelVariant.originalPrice}
                                </span>
                              )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <Link
                            href={`/products/${rel.slug}`}
                            className="px-2.5 py-1.5 rounded-lg border border-[#063A23]/15 text-[#063A23] hover:bg-[#FAF8F5] text-[11px] font-bold flex items-center gap-1 transition-colors"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3 text-[#8B6407]" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => {
                              setOrderModalProduct(rel);
                              setOrderModalVariant(currentRelVariant);
                              setIsOrderModalOpen(true);
                            }}
                            className="btn-gold px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-2xs active:scale-95 cursor-pointer"
                          >
                            <Send className="w-3 h-3" />
                            <span>Order</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Product Image Popup & Zoom (Opens on Click) */}
      <ProductImagePopup
        isOpen={isPopupOpen}
        product={popupModalProduct}
        initialView={popupView}
        onClose={() => setIsPopupOpen(false)}
      />

      {/* Direct Order Request Modal */}
      <OrderRequestModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        product={orderModalProduct}
        selectedVariant={orderModalVariant}
      />
    </div>
  );
}
