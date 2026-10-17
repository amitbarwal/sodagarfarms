"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Plus, Trash2, ShieldCheck, Sparkles } from "lucide-react";

function ProductModalContent({ product, onClose, onSave }) {
  const isEditing = Boolean(product);

  const [name, setName] = useState(product?.name || "");
  const [category, setCategory] = useState(product?.category || "Wild Harvest");
  const [subtitle, setSubtitle] = useState(product?.subtitle || "");
  const [description, setDescription] = useState(product?.description || "");
  const [floralSource, setFloralSource] = useState(product?.floralSource || "");
  const [harvestRegion, setHarvestRegion] = useState(
    product?.harvestRegion || "Shivalik Forest Foothills"
  );
  const [purityScore, setPurityScore] = useState(product?.purityScore || 99.9);
  const [moistureLevel, setMoistureLevel] = useState(product?.moistureLevel || "17.1%");
  const [image, setImage] = useState(product?.image || "/images/products/indian-jujube-honey-front.jpg");
  const [frontImage, setFrontImage] = useState(product?.frontImage || product?.image || "/images/products/indian-jujube-honey-front.jpg");
  const [backImage, setBackImage] = useState(product?.backImage || "/images/products/indian-jujube-honey-back.jpg");
  const [isBestSeller, setIsBestSeller] = useState(Boolean(product?.isBestSeller));
  const [isNewHarvest, setIsNewHarvest] = useState(Boolean(product?.isNewHarvest));

  const [variants, setVariants] = useState(
    Array.isArray(product?.variants) && product.variants.length > 0
      ? product.variants
      : [
          { weight: "500g", price: 649, originalPrice: 799, inStock: true, sku: "SF-500" },
          { weight: "900g", price: 1099, originalPrice: 1299, inStock: true, sku: "SF-900" },
        ]
  );

  const presetImages = [
    {
      label: "Indian Jujube Honey",
      front: "/images/products/indian-jujube-honey-front.jpg",
      back: "/images/products/indian-jujube-honey-back.jpg",
    },
    {
      label: "Indian Rosewood Honey",
      front: "/images/products/indian-rosewood-honey-front.jpg",
      back: "/images/products/indian-rosewood-honey-back.jpg",
    },
    {
      label: "Himalayan Multi Flora Honey",
      front: "/images/products/himalayan-multi-flora-honey-front.jpg",
      back: "/images/products/himalayan-multi-flora-honey-back.jpg",
    },
    {
      label: "Mustard Honey",
      front: "/images/products/mustard-honey-front.jpg",
      back: "/images/products/mustard-honey-back.jpg",
    },
    {
      label: "Eucalyptus Honey",
      front: "/images/products/eucalyptus-honey-front.jpg",
      back: "/images/products/eucalyptus-honey-back.jpg",
    },
    {
      label: "Holy Basil Honey",
      front: "/images/products/holy-basil-honey-front.jpg",
      back: "/images/products/holy-basil-honey-back.jpg",
    },
    {
      label: "Bishop's Weed Honey",
      front: "/images/products/bishops-weed-honey-front.jpg",
      back: "/images/products/bishops-weed-honey-back.jpg",
    },
    {
      label: "Spiti Valley Cow Ghee",
      front: "/images/products/spiti-valley-cow-ghee-front.jpg",
      back: "/images/products/spiti-valley-cow-ghee-back.jpg",
    },
    {
      label: "Pure Gir Cow Ghee",
      front: "/images/products/gir-cow-ghee-front.jpg",
      back: "/images/products/gir-cow-ghee-back.jpg",
    },
    {
      label: "Honey Infused Dry Fruits",
      front: "/images/products/honey-infused-dry-fruits-front.jpg",
      back: "/images/products/honey-infused-dry-fruits-back.jpg",
    },
    {
      label: "Raw & Pure Bee Pollen",
      front: "/images/products/raw-bee-pollen-front.jpg",
      back: "/images/products/raw-bee-pollen-back.jpg",
    },
    {
      label: "Sea Buckthorn Powder",
      front: "/images/products/sea-buckthorn-powder-front.jpg",
      back: "/images/products/sea-buckthorn-powder-back.jpg",
    },
    {
      label: "Tummy Bliss Digestive Churan",
      front: "/images/products/tummy-bliss-digestive-churan-front.jpg",
      back: "/images/products/tummy-bliss-digestive-churan-back.jpg",
    },
    {
      label: "Premium Turmeric Powder",
      front: "/images/products/turmeric-powder-front.jpg",
      back: "/images/products/turmeric-powder-back.jpg",
    },
    {
      label: "Premium Red Chilli Powder",
      front: "/images/products/red-chilli-powder-front.jpg",
      back: "/images/products/red-chilli-powder-back.jpg",
    },
  ];

  const handleVariantChange = (index, field, value) => {
    const updated = [...variants];
    updated[index] = { ...updated[index], [field]: value };
    setVariants(updated);
  };

  const handleAddVariant = () => {
    setVariants([
      ...variants,
      { weight: "500g", price: 699, originalPrice: 850, inStock: true, sku: `SF-VAR` },
    ]);
  };

  const handleRemoveVariant = (index) => {
    if (variants.length <= 1) return;
    setVariants(variants.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const slug =
      product?.slug ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const payload = {
      name,
      slug,
      category,
      subtitle: subtitle || `${category} pure artisanal raw honey`,
      description:
        description ||
        `Pure, unheated, and unfiltered single-origin honey harvested sustainably from ${harvestRegion}.`,
      floralSource: floralSource || "Pristine Forest Flora",
      harvestRegion: harvestRegion || "Shivalik Forest Foothills",
      purityScore: Number(purityScore) || 99.8,
      moistureLevel: moistureLevel || "< 18%",
      image: frontImage || image,
      frontImage: frontImage || image,
      backImage,
      gallery: [frontImage || image, backImage].filter(Boolean),
      isBestSeller,
      isNewHarvest,
      variants: variants.map((v) => ({
        weight: v.weight,
        price: Number(v.price) || 0,
        originalPrice: Number(v.originalPrice) || Number(v.price) || 0,
        inStock: v.inStock !== false,
        sku: v.sku || `SF-${v.weight}`,
      })),
    };

    if (isEditing) {
      payload.id = product._id || product.id || product.slug;
    }

    onSave(payload, isEditing);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-2xl w-full p-6 sm:p-7 text-[#063A23] space-y-5 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="text-[10px] text-[#C69214] font-extrabold uppercase tracking-widest block">
            {isEditing ? "Update Existing Product" : "Catalog Management"}
          </span>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#063A23]">
            {isEditing ? `Edit ${product.name}` : "Add New Artisanal Honey"}
          </h3>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Configure single-origin honey specifications, NMR purity scores, and packaging weights
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[#063A23] font-semibold mb-1">Product Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Artisanal Raw Acacia Blossom Honey"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 text-xs outline-none"
              >
                <option value="Mono-Floral">Mono-Floral</option>
                <option value="Wild Harvest">Wild Harvest</option>
                <option value="Ghee & Dairy">Ghee & Dairy</option>
                <option value="Superfoods">Superfoods</option>
                <option value="Spices">Spices</option>
                <option value="Digestive Wellness">Digestive Wellness</option>
                <option value="Reserve Infusions">Reserve Infusions</option>
                <option value="Raw Honeycomb">Raw Honeycomb</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[#063A23] font-semibold mb-1">Subtitle / Quick Tagline</label>
            <input
              type="text"
              placeholder="e.g. Cold-extracted multifloral nectar from undisturbed pristine forest flora"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Floral Source</label>
              <input
                type="text"
                placeholder="e.g. Robinia Pseudoacacia / Dense Forest Blooms"
                value={floralSource}
                onChange={(e) => setFloralSource(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Harvest Region / Apiary</label>
              <input
                type="text"
                placeholder="e.g. Shivalik Foothills / Kashmir Highlands"
                value={harvestRegion}
                onChange={(e) => setHarvestRegion(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#063A23] font-semibold mb-1">NMR Lab Purity (%)</label>
              <input
                type="number"
                step="0.1"
                value={purityScore}
                onChange={(e) => setPurityScore(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Moisture Level</label>
              <input
                type="text"
                value={moistureLevel}
                onChange={(e) => setMoistureLevel(e.target.value)}
                placeholder="e.g. 17.1%"
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
              />
            </div>
          </div>

          {/* Dual Bottle Images: Front & Back */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#063A23] font-semibold mb-1">
                Bottle Front Image (Main)
              </label>
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={frontImage}
                  onChange={(e) => {
                    setFrontImage(e.target.value);
                    setImage(e.target.value);
                  }}
                  className="flex-1 bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
                />
                <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white border border-[#063A23]/15 shrink-0">
                  <Image src={frontImage} alt="Front Preview" fill className="object-cover" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">
                Bottle Back Label Image
              </label>
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={backImage}
                  onChange={(e) => setBackImage(e.target.value)}
                  className="flex-1 bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 text-xs outline-none"
                />
                <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white border border-[#063A23]/15 shrink-0">
                  <Image src={backImage} alt="Back Preview" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Preset Selections */}
          <div>
            <label className="block text-[#4E6558] text-[11px] font-semibold mb-1.5">
              Quick Set from Harvest Photos:
            </label>
            <div className="flex flex-wrap gap-1.5">
              {presetImages.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setFrontImage(p.front);
                    setBackImage(p.back);
                    setImage(p.front);
                  }}
                  className={`text-[10px] px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    frontImage === p.front
                      ? "bg-[#063A23] text-white border-[#063A23] font-bold"
                      : "bg-white text-[#4E6558] border-[#063A23]/10 hover:border-[#C69214]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[#063A23] font-semibold mb-1">Detailed Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Full taste profile, health benefits, and unheated extraction process details..."
              className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl p-3 text-xs outline-none resize-none"
            />
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-[#063A23] font-bold">Packaging Variants &amp; Pricing</label>
              <button
                type="button"
                onClick={handleAddVariant}
                className="text-[11px] text-[#C69214] font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Variant Size</span>
              </button>
            </div>

            <div className="space-y-2">
              {variants.map((v, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-[#063A23]/10"
                >
                  <input
                    type="text"
                    value={v.weight}
                    placeholder="Weight (e.g. 500g)"
                    onChange={(e) => handleVariantChange(idx, "weight", e.target.value)}
                    className="w-24 bg-[#FAF8F5] border border-[#063A23]/10 rounded-lg px-2.5 py-1.5 text-xs outline-none font-semibold"
                  />
                  <div className="flex items-center gap-1">
                    <span className="text-[#4E6558]">₹</span>
                    <input
                      type="number"
                      value={v.price}
                      placeholder="Price"
                      onChange={(e) => handleVariantChange(idx, "price", e.target.value)}
                      className="w-20 bg-[#FAF8F5] border border-[#063A23]/10 rounded-lg px-2.5 py-1.5 text-xs outline-none font-bold"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[#4E6558]/70 text-[10px]">MRP</span>
                    <input
                      type="number"
                      value={v.originalPrice}
                      placeholder="MRP"
                      onChange={(e) => handleVariantChange(idx, "originalPrice", e.target.value)}
                      className="w-18 bg-[#FAF8F5] border border-[#063A23]/10 rounded-lg px-2.5 py-1.5 text-xs outline-none text-[#4E6558]"
                    />
                  </div>

                  <label className="flex items-center gap-1 text-[11px] text-[#4E6558] cursor-pointer pl-1">
                    <input
                      type="checkbox"
                      checked={v.inStock !== false}
                      onChange={(e) => handleVariantChange(idx, "inStock", e.target.checked)}
                      className="accent-[#146338]"
                    />
                    <span>In Stock</span>
                  </label>

                  {variants.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveVariant(idx)}
                      className="p-1 rounded-lg text-red-500 hover:bg-red-50 ml-auto cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-5 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#063A23]">
              <input
                type="checkbox"
                checked={isBestSeller}
                onChange={(e) => setIsBestSeller(e.target.checked)}
                className="accent-[#C69214] w-4 h-4 cursor-pointer"
              />
              <span>Mark as Best-Seller</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#063A23]">
              <input
                type="checkbox"
                checked={isNewHarvest}
                onChange={(e) => setIsNewHarvest(e.target.checked)}
                className="accent-[#146338] w-4 h-4 cursor-pointer"
              />
              <span>Mark as New Harvest</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#063A23]/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#063A23]/15 text-xs font-semibold text-[#4E6558] hover:text-[#063A23]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-gold px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
            >
              {isEditing ? "Save Product Changes" : "Create Honey Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ProductModal({
  isOpen,
  onClose,
  product = null,
  onSave,
}) {
  if (!isOpen) return null;

  return (
    <ProductModalContent
      key={product?._id || product?.id || product?.slug || "new-product"}
      product={product}
      onClose={onClose}
      onSave={onSave}
    />
  );
}
