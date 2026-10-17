"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ShieldCheck, Sparkles, Eye, Send, RotateCw, CheckCircle2, Loader2 } from "lucide-react";
import OrderRequestModal from "@/components/OrderRequestModal";

export default function ProductCatalog({
  limit = null,
  title = "Our Pure Honey Collection",
  showFilters = true,
  showHeader = true,
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVariants, setSelectedVariants] = useState({});
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  
  // Card-level Front/Back view toggle: { [productId]: "front" | "back" }
  const [cardImageViews, setCardImageViews] = useState({});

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
      "Mono-Floral",
      "Wild Harvest",
      "Ghee & Dairy",
      "Superfoods",
      "Spices",
      "Digestive Wellness",
      "Reserve Infusions",
    ];
    const presentCats = new Set(products.map((p) => p.category).filter(Boolean));
    const ordered = defaultOrder.filter((cat) => cat === "All" || presentCats.has(cat));
    presentCats.forEach((cat) => {
      if (!ordered.includes(cat)) ordered.push(cat);
    });
    return ordered;
  }, [products]);

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const displayedProducts = limit ? filtered.slice(0, limit) : filtered;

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
    <section id="products" className="py-16 sm:py-20 bg-[#FAF8F5] text-[#063A23] relative border-b border-[#063A23]/10 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {showHeader && (
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#C69214]/30 text-[#063A23] text-xs font-semibold tracking-widest uppercase shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
              <span>Unpasteurized Artisanal Harvests</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#063A23]">
              {title}
            </h2>
            <p className="text-[#4E6558] text-sm sm:text-base leading-relaxed">
              100% raw, cold-extracted small batch honey from our ethical apiaries in Haryana.
              Toggle between Front &amp; Back label views to inspect bottle certifications and purity specs.
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        {showFilters && (
          <div className={`flex items-center justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1 px-4 sm:px-0 -mx-4 sm:mx-0 ${showHeader ? "mb-10 sm:mb-12" : "mb-8 sm:mb-10"}`}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shrink-0 min-h-[38px] ${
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-3xl border border-[#063A23]/10 p-6 space-y-4 animate-pulse">
                <div className="aspect-[4/3] rounded-2xl bg-[#F5F2EB]" />
                <div className="h-5 bg-[#F5F2EB] rounded-lg w-3/4" />
                <div className="h-4 bg-[#F5F2EB] rounded-lg w-1/2" />
                <div className="h-10 bg-[#F5F2EB] rounded-xl" />
              </div>
            ))}
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#063A23]/10 p-8 space-y-3">
            <p className="text-base font-serif font-bold text-[#063A23]">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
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
                  className="group bg-white rounded-3xl border border-[#063A23]/10 hover:border-[#C69214]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
                >
                {/* Product Image & Front/Back Switcher */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F2EB]">
                  <Image
                    src={displayImage}
                    alt={`${product.name} - ${currentView === "back" ? "Back Label & Nutritional Info" : "Front Bottle View"}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Single Clean Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5">
                    {product.isBestSeller ? (
                      <span className="btn-gold text-[10px] font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider">
                        ★ Bestseller
                      </span>
                    ) : product.isNewHarvest ? (
                      <span className="bg-[#063A23] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider">
                        New Harvest
                      </span>
                    ) : (
                      <span className="bg-white/90 backdrop-blur-md text-[#063A23] text-[10px] font-bold px-3 py-1 rounded-full shadow-sm border border-[#063A23]/10">
                        NMR Certified
                      </span>
                    )}

                    {product.netWeight && (
                      <span className="bg-white/90 backdrop-blur-md text-[#063A23] text-[9px] font-bold px-2 py-0.5 rounded-md shadow-xs border border-[#063A23]/10 w-fit">
                        Net Wt: {product.netWeight}
                      </span>
                    )}
                  </div>

                  {/* Quick View Button */}
                  <button
                    onClick={() => handleOpenQuickView(product)}
                    className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-[#063A23] shadow-md transition-all opacity-90 group-hover:opacity-100 cursor-pointer"
                    title="Inspect Bottle Gallery & Label"
                  >
                    <Eye className="w-4 h-4 text-[#063A23]" />
                  </button>

                  {/* Front / Back Toggle Buttons on Image */}
                  <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-md p-1 rounded-xl shadow-md border border-white/10">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleCardView(prodId, "front");
                      }}
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                        currentView === "front"
                          ? "bg-[#C69214] text-[#063A23] shadow-xs"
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
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                        currentView === "back"
                          ? "bg-[#C69214] text-[#063A23] shadow-xs"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      Back Label
                    </button>
                  </div>

                  {/* Floral Region Pill */}
                  <div className="absolute bottom-3 left-3 z-10 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-white/95 font-medium flex items-center gap-1.5 pointer-events-none">
                    <span>🌸</span>
                    <span className="truncate max-w-[140px] sm:max-w-[160px]">{product.floralSource}</span>
                  </div>
                </div>

                {/* Minimalist Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    {/* Rating & Origin */}
                    <div className="flex items-center justify-between text-xs text-[#4E6558]">
                      <div className="flex items-center gap-1 text-[#C69214] font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-[#063A23]">{product.rating}</span>
                        <span className="text-[#4E6558]/80 text-[11px]">({product.reviewCount})</span>
                      </div>
                      <span className="text-[11px] text-[#4E6558] font-medium">{product.harvestRegion}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-[#063A23] group-hover:text-[#8B6407] transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#4E6558] line-clamp-2">
                      {product.subtitle || product.description}
                    </p>
                  </div>

                  {/* Weight Variant Selector */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-[#4E6558]">
                      <span className="font-medium">Size / Weight:</span>
                      {discountPercentage > 0 && (
                        <span className="text-[#146338] font-bold bg-[#146338]/10 px-2 py-0.5 rounded-full">
                          Save {discountPercentage}%
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {product.variants.map((variant) => {
                        const isSelected = currentVariant?.weight === variant.weight;
                        return (
                          <button
                            key={variant.weight}
                            type="button"
                            onClick={() => handleSelectVariant(prodId, variant)}
                            className={`py-1.5 px-2 text-xs font-semibold rounded-xl border transition-all text-center cursor-pointer ${
                              isSelected
                                ? "bg-[#063A23] border-[#063A23] text-white shadow-xs"
                                : "bg-[#FAF8F5] border-[#063A23]/10 text-[#4E6558] hover:border-[#C69214] hover:text-[#063A23]"
                            }`}
                          >
                            <span>{variant.weight}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Price and Add to Pot Button */}
                  <div className="pt-2 border-t border-[#063A23]/10 flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl sm:text-2xl font-bold font-serif text-[#063A23]">
                          ₹{currentVariant.price}
                        </span>
                        {currentVariant.originalPrice && (
                          <span className="text-xs text-[#4E6558]/60 line-through">
                            ₹{currentVariant.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-[#4E6558]/80 block">Glass Jar • Small Batch</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenOrderRequest(product, currentVariant)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm active:scale-95 btn-gold text-[#063A23] shrink-0 min-h-[40px]"
                    >
                      <Send className="w-3.5 h-3.5 shrink-0" />
                      <span>Request Order</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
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

            {/* Official Label Specs & Laboratory Dossier */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 space-y-1.5">
                <h4 className="font-bold text-[#063A23] uppercase tracking-wide flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#146338]" />
                  <span>Lab &amp; Purity Profile</span>
                </h4>
                <div className="space-y-1 text-[11px] text-[#4E6558]">
                  <div className="flex justify-between">
                    <span>NMR Purity Score:</span>
                    <span className="font-bold text-[#063A23]">{activeModalProduct.purityScore}% Pure</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Moisture Content:</span>
                    <span className="font-bold text-[#063A23]">{activeModalProduct.moistureLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pollen Density:</span>
                    <span className="font-bold text-[#063A23]">{activeModalProduct.pollenProfile}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Added Sugars / Syrups:</span>
                    <span className="font-bold text-[#146338]">0.0% (Zero)</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 space-y-1.5">
                <h4 className="font-bold text-[#063A23] uppercase tracking-wide flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#C69214]" />
                  <span>Official Bottle Specifications</span>
                </h4>
                <div className="space-y-1 text-[11px] text-[#4E6558]">
                  <div className="flex justify-between">
                    <span>Ingredients:</span>
                    <span className="font-bold text-[#063A23]">{activeModalProduct.ingredients || "100% Pure Raw Honey"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Net Quantity:</span>
                    <span className="font-bold text-[#063A23]">{activeModalProduct.netWeight || "500 GM / 900 GM"}</span>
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
          </div>
        </div>
      )}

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
