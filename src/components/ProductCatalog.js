"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ShieldCheck, Sparkles, Eye, Send } from "lucide-react";
import { seedProducts } from "@/data/seedProducts";
import OrderRequestModal from "@/components/OrderRequestModal";

export default function ProductCatalog({
  limit = null,
  title = "Our Pure Honey Collection",
  showFilters = true,
  showHeader = true,
}) {
  const [products, setProducts] = useState(seedProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVariants, setSelectedVariants] = useState({});
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  
  // Lead Order Request State
  const [requestProduct, setRequestProduct] = useState(null);
  const [requestVariant, setRequestVariant] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          if (data.products && data.products.length > 0) {
            setProducts(data.products);
          }
        }
      } catch (err) {
        console.log("Using cached seed catalog:", err);
      }
    }
    loadProducts();
  }, []);

  const categories = ["All", "Wild Harvest", "Mono-Floral", "Raw Honeycomb"];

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

  const handleOpenOrderRequest = (product, variant = null) => {
    const prodId = product._id || product.id;
    const currentVariant = variant || selectedVariants[prodId] || product.variants[0];
    setRequestProduct(product);
    setRequestVariant(currentVariant);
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
              Cold-extracted from single-source floral valleys across northern apiaries.
              Select net jar weight to view laboratory purity details and live pricing.
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        {showFilters && (
          <div className={`flex items-center justify-center gap-2 sm:gap-3 flex-wrap ${showHeader ? "mb-12" : "mb-10"}`}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {displayedProducts.map((product) => {
            const prodId = product._id || product.id;
            const currentVariant = selectedVariants[prodId] || product.variants[0];
            const discountPercentage = currentVariant.originalPrice
              ? Math.round(((currentVariant.originalPrice - currentVariant.price) / currentVariant.originalPrice) * 100)
              : 0;

            return (
              <div
                key={prodId}
                className="group bg-white rounded-3xl border border-[#063A23]/10 hover:border-[#C69214]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F2EB]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Single Clean Badge */}
                  <div className="absolute top-3.5 left-3.5">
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
                  </div>

                  {/* Quick View Button */}
                  <button
                    onClick={() => setActiveModalProduct(product)}
                    className="absolute top-3.5 right-3.5 p-2 rounded-full bg-white/90 hover:bg-white text-[#063A23] shadow-md transition-all opacity-90 group-hover:opacity-100"
                    title="Quick Details"
                  >
                    <Eye className="w-4 h-4 text-[#063A23]" />
                  </button>

                  {/* Floral Region Pill */}
                  <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-white/95 font-medium flex items-center gap-1.5">
                    <span>🌸</span>
                    <span>{product.floralSource}</span>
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
                  </div>

                  {/* Weight Variant Selector */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-[#4E6558]">
                      <span className="font-medium">Jar Size:</span>
                      {discountPercentage > 0 && (
                        <span className="text-[#146338] font-bold bg-[#146338]/10 px-2 py-0.5 rounded-full">
                          Save {discountPercentage}%
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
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
                      <span className="text-[10px] text-[#4E6558]/80 block">Glass Jar • 100% Raw</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenOrderRequest(product, currentVariant)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm active:scale-95 btn-gold text-[#063A23]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Order</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Quick Purity & Benefits Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in">
          <div className="glass-panel-gold bg-white rounded-3xl max-w-lg w-full p-7 space-y-5 text-[#063A23] shadow-2xl relative border border-[#C69214]/40">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-4 right-4 text-[#5B7265] hover:text-[#063A23] p-1.5 rounded-full hover:bg-[#F4EFE6] transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-xs text-[#C69214] font-bold tracking-wider uppercase">
                {activeModalProduct.category}
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#063A23]">
                {activeModalProduct.name}
              </h3>
              <p className="text-xs text-[#5B7265] font-medium">{activeModalProduct.floralSource}</p>
            </div>

            <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#063A23]/10 space-y-2">
              <h4 className="text-xs font-bold text-[#063A23] uppercase tracking-wide flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#22703D]" />
                Laboratory Analytical Dossier
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                <div>
                  <span className="text-[#5B7265]">NMR Purity:</span>{" "}
                  <span className="font-bold text-[#063A23]">{activeModalProduct.purityScore}% Pure</span>
                </div>
                <div>
                  <span className="text-[#5B7265]">Moisture Level:</span>{" "}
                  <span className="font-bold text-[#063A23]">{activeModalProduct.moistureLevel}</span>
                </div>
                <div>
                  <span className="text-[#5B7265]">C4 Cane Sugar:</span>{" "}
                  <span className="font-bold text-[#22703D]">0.0% (Zero)</span>
                </div>
                <div>
                  <span className="text-[#5B7265]">Pollen Profile:</span>{" "}
                  <span className="font-bold text-[#063A23]">{activeModalProduct.pollenProfile}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#063A23] uppercase tracking-wide">
                Holistic Health Benefits
              </h4>
              <ul className="space-y-1.5 text-xs text-[#2C4236]">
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
                const prodId = activeModalProduct._id || activeModalProduct.id;
                const variant = selectedVariants[prodId] || activeModalProduct.variants[0];
                setActiveModalProduct(null);
                handleOpenOrderRequest(activeModalProduct, variant);
              }}
              className="w-full py-3.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Request This Honey</span>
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
