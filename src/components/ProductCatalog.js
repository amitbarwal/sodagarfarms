"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  ShieldCheck,
  Sparkles,
  Eye,
  Send,
  RotateCw,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import OrderRequestModal from "@/components/OrderRequestModal";
import ProductImagePopup from "@/components/ProductImagePopup";

export default function ProductCatalog({
  limit = null,
  title = "Our Pure Honey & Farm Collection",
  subtitle = "100% raw unpasteurized honey, traditional Vedic Bilona cow ghee, superfoods & pure ground spices directly from our ethical farm and apiaries in Haryana. Toggle between Front & Back label views to inspect bottle certifications and purity specs.",
  showFilters = true,
  showHeader = true,
  showViewAllButton = false,
  enablePagination = false,
  itemsPerPage = 8,
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  
  // Card-level Front/Back view toggle: { [productId]: "front" | "back" }
  const [cardImageViews, setCardImageViews] = useState({});

  // Image Popup & Zoom (Opens on Click)
  const [popupProduct, setPopupProduct] = useState(null);
  const [popupView, setPopupView] = useState("front");

  const handleImageClick = (product, view) => {
    setPopupProduct(product);
    setPopupView(view || "front");
  };

  // Lead Order Request State
  const [requestProduct, setRequestProduct] = useState(null);
  const [requestVariant, setRequestVariant] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          if (data.products && Array.isArray(data.products)) {
            setProducts(data.products);
          }
        }
      } catch (err) {
        console.error("Failed to fetch products from MongoDB:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const categories = React.useMemo(() => {
    const defaultOrder = [
      "All",
      "Honey",
      "Dry Fruits",
      "Masala",
      "Butter",
    ];
    const presentCats = new Set(products.map((p) => p.category).filter(Boolean));
    const ordered = defaultOrder.filter((cat) => cat === "All" || presentCats.has(cat));
    presentCats.forEach((cat) => {
      if (!ordered.includes(cat)) ordered.push(cat);
    });
    return ordered;
  }, [products]);

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;

  const displayedProducts = enablePagination
    ? filtered.slice(startIndex, startIndex + itemsPerPage)
    : limit
    ? filtered.slice(0, limit)
    : filtered;

  const handleSelectVariant = (productId, variant) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: variant,
    }));
  };

  const handleToggleCardView = (productId, view) => {
    setCardImageViews((prev) => ({
      ...prev,
      [productId]: view,
    }));
  };

  const handleOpenOrderRequest = (product, variant = null) => {
    const prodId = product._id || product.id;
    const currentVariant = variant || selectedVariants[prodId] || product.variants[0];
    setRequestProduct(product);
    setRequestVariant(currentVariant);
  };

  const handleOpenQuickView = (product) => {
    setActiveModalProduct(product);
    setModalImageIndex(0);
  };

  return (
    <section id="products" className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] text-[#063A23] relative border-b border-[#063A23]/10 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {showHeader && (
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#C69214]/30 text-[#063A23] text-xs font-semibold tracking-widest uppercase shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
              <span>Unpasteurized Artisanal Harvests</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#063A23] leading-tight">
              {title}
            </h2>
            <p className="text-[#4E6558] text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        {showFilters && (
          <div className={`flex items-center justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-2 px-4 sm:px-0 -mx-4 sm:mx-0 ${showHeader ? "mb-8 sm:mb-12" : "mb-6 sm:mb-10"}`}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleSelectCategory(category)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shrink-0 min-h-[40px] flex items-center justify-center ${
                  selectedCategory === category
                    ? "btn-gold shadow-sm scale-105"
                    : "bg-white text-[#4E6558] hover:bg-[#F5F2EB] hover:text-[#063A23] border border-[#063A23]/10 shadow-xs"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Product Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: limit || 8 }).map((_, n) => (
              <div key={n} className="bg-white rounded-2xl border border-[#063A23]/10 p-4 space-y-3.5 animate-pulse flex flex-col">
                <div className="aspect-[4/5] rounded-xl bg-[#F5F2EB]" />
                <div className="h-4 bg-[#F5F2EB] rounded-lg w-1/3" />
                <div className="h-5 bg-[#F5F2EB] rounded-lg w-3/4" />
                <div className="h-8 bg-[#F5F2EB] rounded-lg w-full" />
                <div className="h-9 bg-[#F5F2EB] rounded-xl mt-auto" />
              </div>
            ))}
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#063A23]/10 p-8 space-y-3">
            <p className="text-base font-serif font-bold text-[#063A23]">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayedProducts.map((product) => {
              const prodId = product._id || product.id || product.slug;
              const currentVariant = selectedVariants[prodId] || product.variants[0];
              const discountPercentage = currentVariant.originalPrice
                ? Math.round(((currentVariant.originalPrice - currentVariant.price) / currentVariant.originalPrice) * 100)
                : 0;

              const currentView = cardImageViews[prodId] || "front";
              const displayImage =
                currentView === "back"
                  ? product.backImage || product.gallery?.[1] || product.image
                  : product.frontImage || product.gallery?.[0] || product.image;

              return (
                <div
                  key={prodId}
                  className="group bg-white rounded-2xl border border-[#063A23]/10 hover:border-[#C69214]/60 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden h-full"
                >
                  {/* Product Image Area - Click to view image popup & zoom */}
                  <div
                    className="relative aspect-[4/5] w-full bg-gradient-to-b from-[#FAF8F5] via-[#F4EFE6] to-[#EAE4D7] overflow-hidden flex items-center justify-center p-3 cursor-zoom-in block group/img"
                    onClick={() => handleImageClick(product, currentView)}
                    title={`Click to view and zoom ${product.name} image`}
                  >
                    <Image
                      src={displayImage}
                      alt={`${product.name} - ${currentView === "back" ? "Back Label" : "Front View"}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                    />

                    {/* Top Status Badge */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 pointer-events-none">
                      {product.isBestSeller ? (
                        <span className="btn-gold text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs uppercase tracking-wider">
                          ★ Bestseller
                        </span>
                      ) : product.isNewHarvest ? (
                        <span className="bg-[#063A23] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs uppercase tracking-wider">
                          New Harvest
                        </span>
                      ) : (
                        <span className="bg-white/95 backdrop-blur-xs text-[#063A23] text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs border border-[#063A23]/15">
                          Lab Tested
                        </span>
                      )}
                    </div>

                    {/* Zoom Inspection Button (Eye icon) */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleImageClick(product, currentView);
                      }}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#063A23] shadow-md transition-all flex items-center justify-center cursor-pointer hover:scale-110 border border-[#063A23]/10"
                      title="Click to Zoom & Inspect Label"
                      aria-label="View and Zoom Image"
                    >
                      <Eye className="w-4 h-4 text-[#063A23]" />
                    </button>

                    {/* Hover Prompt Badge */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 pointer-events-none flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 bg-[#063A23]/90 backdrop-blur-md text-[#E5B842] text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg border border-[#E5B842]/30 flex items-center gap-1.5">
                        <Maximize2 className="w-3 h-3 text-[#E5B842]" />
                        <span>Click to Zoom</span>
                      </div>
                    </div>

                    {/* Minimalist Front / Back Segmented Control */}
                    <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-0.5 bg-black/65 backdrop-blur-md p-0.5 rounded-lg border border-white/15 shadow-md">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleCardView(prodId, "front");
                        }}
                        className={`px-2 py-0.5 text-[9px] font-bold rounded-md transition-all cursor-pointer ${
                          currentView === "front"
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
                          handleToggleCardView(prodId, "back");
                        }}
                        className={`px-2 py-0.5 text-[9px] font-bold rounded-md transition-all cursor-pointer ${
                          currentView === "back"
                            ? "bg-[#C69214] text-[#063A23] shadow-2xs font-extrabold"
                            : "text-white/80 hover:text-white"
                        }`}
                      >
                        Back
                      </button>
                    </div>
                  </div>

                  {/* Structured Uniform Card Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      {/* Category Tag & Rating Header */}
                      <div className="flex items-center justify-between text-xs font-medium text-[#4E6558] pt-0.5">
                        <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#9A7009] bg-[#C69214]/15 px-2.5 py-0.5 rounded-md truncate max-w-[140px]">
                          {product.category || "Farm Reserve"}
                        </span>
                        <div className="flex items-center gap-1 text-[#C69214] font-semibold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="text-[#063A23] font-bold text-xs">{product.rating}</span>
                          <span className="text-[#4E6558]/70 text-[11px]">({product.reviewCount})</span>
                        </div>
                      </div>

                      {/* Product Title - SEO Link to Dedicated Product Page */}
                      <Link
                        href={`/products/${product.slug}`}
                        className="group/title block pt-0.5"
                        title={`View ${product.name} Details & Purity Specs`}
                      >
                        <h3
                          className="text-base sm:text-lg font-serif font-bold text-[#063A23] group-hover/title:text-[#8B6407] transition-colors truncate block title-font hover:underline decoration-[#C69214]/50 decoration-2 underline-offset-4"
                        >
                          {product.name}
                        </h3>
                      </Link>

                      {/* Subtitle / Short Description - Uniform 2 Lines */}
                      <p className="text-xs text-[#4E6558] line-clamp-2 h-8 leading-snug">
                        {product.subtitle || product.description}
                      </p>
                    </div>

                    {/* Weight / Variant Selector - Uniform Height */}
                    <div className="pt-1">
                      <div className="flex items-center justify-between gap-1.5 h-8">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {product.variants.map((variant) => {
                            const isSelected = currentVariant?.weight === variant.weight;
                            return (
                              <button
                                key={variant.weight}
                                type="button"
                                onClick={() => handleSelectVariant(prodId, variant)}
                                className={`py-1.5 px-3 text-xs font-semibold rounded-lg border transition-all cursor-pointer min-h-[32px] ${
                                  isSelected
                                    ? "bg-[#063A23] border-[#063A23] text-white shadow-2xs font-bold"
                                    : "bg-[#FAF8F5] border-[#063A23]/15 text-[#4E6558] hover:border-[#C69214] hover:text-[#063A23]"
                                }`}
                              >
                                {variant.weight}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Pricing & Request Order Row */}
                    <div className="pt-3 border-t border-[#063A23]/10 flex items-center justify-between gap-2 mt-auto">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl sm:text-2xl font-bold font-serif text-[#063A23]">
                            ₹{currentVariant.price}
                          </span>
                          {currentVariant.originalPrice && currentVariant.originalPrice > currentVariant.price && (
                            <span className="text-xs text-[#4E6558]/60 line-through">
                              ₹{currentVariant.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#4E6558]/75 block truncate max-w-[120px]">
                          {product.netWeight || currentVariant.weight} • Batch Tested
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenOrderRequest(product, currentVariant)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-95 btn-gold text-[#063A23] shrink-0 min-h-[38px]"
                      >
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span>Order</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* View All Products Button (e.g. for Home Page 4x2 showcase) */}
        {showViewAllButton && (
          <div className="mt-10 sm:mt-14 text-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-2xl btn-gold text-[#063A23] font-bold text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer min-h-[46px]"
            >
              <span>View All Products ({products.length})</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        )}

        {/* Pagination Controls (for Products Page) */}
        {enablePagination && totalPages > 1 && (
          <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#063A23]/10">
            <p className="text-xs text-[#4E6558] font-medium">
              Showing <span className="font-bold text-[#063A23]">{startIndex + 1}</span>–
              <span className="font-bold text-[#063A23]">{Math.min(startIndex + itemsPerPage, filtered.length)}</span> of{" "}
              <span className="font-bold text-[#063A23]">{filtered.length}</span> products
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.max(p - 1, 1));
                  const el = document.getElementById("products");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                disabled={currentPage === 1}
                className="px-3.5 py-2 rounded-xl border border-[#063A23]/15 text-xs font-semibold text-[#063A23] bg-white hover:bg-[#F5F2EB] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => {
                      setCurrentPage(pageNum);
                      const el = document.getElementById("products");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                      currentPage === pageNum
                        ? "btn-gold shadow-xs scale-105"
                        : "bg-white text-[#4E6558] hover:bg-[#F5F2EB] hover:text-[#063A23] border border-[#063A23]/10 shadow-2xs"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.min(p + 1, totalPages));
                  const el = document.getElementById("products");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                disabled={currentPage === totalPages}
                className="px-3.5 py-2 rounded-xl border border-[#063A23]/15 text-xs font-semibold text-[#063A23] bg-white hover:bg-[#F5F2EB] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Quick Purity, Gallery & Back Label Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in overflow-y-auto">
          <div className="glass-panel-gold bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-7 space-y-5 text-[#063A23] shadow-2xl relative my-6 sm:my-8 max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-3 right-3 text-[#5B7265] hover:text-[#063A23] p-2 rounded-full hover:bg-[#F4EFE6] transition-colors cursor-pointer z-10 min-h-[44px] min-w-[44px] flex items-center justify-center font-bold"
              aria-label="Close modal"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="space-y-1 pr-8">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#C69214] font-bold tracking-wider uppercase">
                  {activeModalProduct.category}
                </span>
                <span className="text-[11px] bg-[#146338]/10 text-[#146338] font-bold px-2 py-0.5 rounded-full border border-[#146338]/20">
                  FSSAI: {activeModalProduct.fssaiNumber || "20826004001854"}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#063A23]">
                {activeModalProduct.name}
              </h3>
              <p className="text-xs text-[#5B7265] font-medium">{activeModalProduct.floralSource}</p>
            </div>

            {/* Interactive Image Gallery: Front, Back Label, Full View */}
            <div className="space-y-2">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#063A23]/15">
                <Image
                  src={
                    modalImageIndex === 1
                      ? activeModalProduct.backImage || activeModalProduct.gallery?.[1] || activeModalProduct.image
                      : modalImageIndex === 2
                      ? activeModalProduct.gallery?.[2] || activeModalProduct.image
                      : activeModalProduct.frontImage || activeModalProduct.gallery?.[0] || activeModalProduct.image
                  }
                  alt={`${activeModalProduct.name} - Gallery View`}
                  fill
                  className="object-contain"
                />

                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-white font-medium">
                  {modalImageIndex === 0
                    ? "Front View"
                    : modalImageIndex === 1
                    ? "Back Label (FSSAI & Details)"
                    : "Studio Dual Pack View"}
                </div>
              </div>

              {/* Gallery Thumbnails */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setModalImageIndex(0)}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                    modalImageIndex === 0
                      ? "border-[#C69214] bg-[#C69214]/10 font-bold"
                      : "border-[#063A23]/10 bg-white hover:bg-[#FAF8F5]"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg overflow-hidden relative shrink-0 border border-[#063A23]/10">
                    <Image
                      src={activeModalProduct.frontImage || activeModalProduct.image}
                      alt="Front"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="leading-tight">
                    <span className="text-[11px] text-[#063A23] block">Front View</span>
                    <span className="text-[9px] text-[#4E6558]">Jar Front</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setModalImageIndex(1)}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                    modalImageIndex === 1
                      ? "border-[#C69214] bg-[#C69214]/10 font-bold"
                      : "border-[#063A23]/10 bg-white hover:bg-[#FAF8F5]"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg overflow-hidden relative shrink-0 border border-[#063A23]/10">
                    <Image
                      src={activeModalProduct.backImage || activeModalProduct.gallery?.[1] || activeModalProduct.image}
                      alt="Back"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="leading-tight">
                    <span className="text-[11px] text-[#063A23] block">Back Label</span>
                    <span className="text-[9px] text-[#4E6558]">Nutrition &amp; FSSAI</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setModalImageIndex(2)}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                    modalImageIndex === 2
                      ? "border-[#C69214] bg-[#C69214]/10 font-bold"
                      : "border-[#063A23]/10 bg-white hover:bg-[#FAF8F5]"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg overflow-hidden relative shrink-0 border border-[#063A23]/10">
                    <Image
                      src={activeModalProduct.gallery?.[2] || activeModalProduct.image}
                      alt="Full"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="leading-tight">
                    <span className="text-[11px] text-[#063A23] block">Dual View</span>
                    <span className="text-[9px] text-[#4E6558]">Full Composite</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Official Label Specs & Quality Dossier */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 space-y-1.5">
                <h4 className="font-bold text-[#063A23] uppercase tracking-wide flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#146338]" />
                  <span>{activeModalProduct.category === "Honey" ? "Lab & Purity Profile" : "Quality & Authenticity"}</span>
                </h4>
                <div className="space-y-1 text-[11px] text-[#4E6558]">
                  {activeModalProduct.category === "Honey" ? (
                    <>
                      <div className="flex justify-between">
                        <span>Lab Purity Score:</span>
                        <span className="font-bold text-[#063A23]">{activeModalProduct.purityScore || 99.8}% Pure</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Moisture Content:</span>
                        <span className="font-bold text-[#063A23]">{activeModalProduct.moistureLevel || "< 18%"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pollen Profile:</span>
                        <span className="font-bold text-[#063A23]">{activeModalProduct.pollenProfile || "Raw Bee Pollen"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Added Syrups:</span>
                        <span className="font-bold text-[#146338]">0.0% (Zero)</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between">
                        <span>Category:</span>
                        <span className="font-bold text-[#063A23]">{activeModalProduct.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Method:</span>
                        <span className="font-bold text-[#063A23]">Traditional Artisanal Batch</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quality Standard:</span>
                        <span className="font-bold text-[#146338]">100% Farm Pure</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Preservatives / Dyes:</span>
                        <span className="font-bold text-[#146338]">0.0% (Zero)</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 space-y-1.5">
                <h4 className="font-bold text-[#063A23] uppercase tracking-wide flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#C69214]" />
                  <span>Packaging Specifications</span>
                </h4>
                <div className="space-y-1 text-[11px] text-[#4E6558]">
                  <div className="flex justify-between">
                    <span>Ingredients:</span>
                    <span className="font-bold text-[#063A23] truncate max-w-[170px]" title={activeModalProduct.ingredients || "100% Pure & Natural"}>
                      {activeModalProduct.ingredients || "100% Pure & Natural"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Net Quantity:</span>
                    <span className="font-bold text-[#063A23]">{activeModalProduct.netWeight || activeModalProduct.variants?.[0]?.weight || "500 GM"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>FSSAI License:</span>
                    <span className="font-bold text-[#146338]">{activeModalProduct.fssaiNumber || "20826004001854"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Origin:</span>
                    <span className="font-bold text-[#063A23]">Fatehabad, Haryana, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions & Storage Info */}
            <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 space-y-2 text-xs">
              <h4 className="font-bold text-[#063A23] uppercase tracking-wide">
                Directions for Use &amp; Storage
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#2C4236]">
                <ul className="space-y-1 list-disc list-inside">
                  <li>Consume 1-2 teaspoons daily</li>
                  <li>Add to warm water, tea or milk</li>
                  <li>Use as an unrefined natural sweetener</li>
                </ul>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Store in a cool &amp; dry place</li>
                  <li>Keep lid tightly closed; do not refrigerate</li>
                  <li>Crystallization is a natural process of raw honey</li>
                </ul>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#063A23] uppercase tracking-wide">
                Holistic Health Benefits
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#2C4236]">
                {activeModalProduct.benefits?.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-[#C69214] font-bold">✔</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => {
                const prodId = activeModalProduct._id || activeModalProduct.id || activeModalProduct.slug;
                const variant = selectedVariants[prodId] || activeModalProduct.variants[0];
                setActiveModalProduct(null);
                handleOpenOrderRequest(activeModalProduct, variant);
              }}
              className="w-full py-3.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Request This Honey ({activeModalProduct.name})</span>
            </button>

            <div className="text-center pt-1">
              <Link
                href={`/products/${activeModalProduct.slug}`}
                onClick={() => setActiveModalProduct(null)}
                className="text-xs font-bold text-[#8B6407] hover:text-[#063A23] hover:underline inline-flex items-center gap-1.5 transition-colors"
              >
                <span>View Full Dedicated Product Page &amp; Nutritional Lab Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Product Image Popup & Zoom (Opens on Click) */}
      <ProductImagePopup
        isOpen={!!popupProduct}
        product={popupProduct}
        initialView={popupView}
        onClose={() => setPopupProduct(null)}
      />

      {/* Direct Lead Order Request Modal */}
      <OrderRequestModal
        isOpen={!!requestProduct}
        onClose={() => setRequestProduct(null)}
        product={requestProduct}
        selectedVariant={requestVariant}
      />
    </section>
  );
}
