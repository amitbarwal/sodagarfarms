"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  X,
  Plus,
  Trash2,
  FolderOpen,
  Upload,
  RefreshCw,
  ImageIcon,
  CheckCircle2,
} from "lucide-react";
import MediaFilesModal from "./MediaFilesModal";

function ProductModalContent({ product, onClose, onSave }) {
  const isEditing = Boolean(product);

  const [name, setName] = useState(product?.name || "");
  const [category, setCategory] = useState(
    product?.category && ["Honey", "Dry Fruits", "Masala", "Butter"].includes(product.category)
      ? product.category
      : "Honey"
  );
  const [shortDescription, setShortDescription] = useState(
    product?.shortDescription || product?.subtitle || ""
  );
  const [description, setDescription] = useState(product?.description || "");

  // Main & Secondary Product Images (no default image for new product)
  const [image, setImage] = useState(
    product?.image || product?.frontImage || ""
  );
  const [secondaryImage, setSecondaryImage] = useState(
    product?.backImage || ""
  );

  const [isBestSeller, setIsBestSeller] = useState(Boolean(product?.isBestSeller));
  const [isNewHarvest, setIsNewHarvest] = useState(Boolean(product?.isNewHarvest));

  // Media Modal state
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [mediaTarget, setMediaTarget] = useState("main"); // "main" | "secondary"
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const [variants, setVariants] = useState(
    Array.isArray(product?.variants) && product.variants.length > 0
      ? product.variants
      : [
          { weight: "500g", price: 649, originalPrice: 799, inStock: true, sku: "SF-500" },
          { weight: "900g", price: 1099, originalPrice: 1299, inStock: true, sku: "SF-900" },
        ]
  );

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

  // Direct File Upload from Computer
  const handleDirectUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.url) {
        if (mediaTarget === "main") {
          setImage(data.url);
        } else {
          setSecondaryImage(data.url);
        }
      } else {
        alert(data.message || "Failed to upload image");
      }
    } catch (err) {
      console.error("Direct upload error:", err);
      alert("Error uploading image. Please check your network and try again.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const openMediaPicker = (target = "main") => {
    setMediaTarget(target);
    setShowMediaModal(true);
  };

  const triggerUpload = (target = "main") => {
    setMediaTarget(target);
    fileInputRef.current?.click();
  };

  const handleSelectMedia = (url) => {
    if (mediaTarget === "main") {
      setImage(url);
    } else {
      setSecondaryImage(url);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select or upload a main product image using 'Media Files' or 'Upload Image'.");
      return;
    }

    const slug =
      product?.slug ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const finalGallery = [image, secondaryImage].filter(Boolean);

    const payload = {
      name,
      slug,
      category,
      shortDescription: shortDescription || `${category} pure farm fresh product`,
      subtitle: shortDescription || `${category} pure farm fresh product`, // keep sync for backward compatibility
      description:
        description ||
        `Pure, natural, and authentic ${category.toLowerCase()} harvested sustainably through ethical practices.`,
      // Retain or set safe defaults for legacy fields
      floralSource: product?.floralSource || "Pure Farm Harvest Flora",
      harvestRegion: product?.harvestRegion || "Fatehabad, Haryana Farm Reserve",
      purityScore: product?.purityScore || 100,
      moistureLevel: product?.moistureLevel || "< 18%",
      image,
      frontImage: image,
      backImage: secondaryImage || image,
      gallery: finalGallery.length > 0 ? finalGallery : [image],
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
    <>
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
              {isEditing ? "Update Product Details" : "Catalog Management"}
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#063A23]">
              {isEditing ? `Edit ${product.name}` : "Add New Farm Product"}
            </h3>
            <p className="text-xs text-[#4E6558] mt-0.5">
              Configure product title, category, short description, images, and variant pricing
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Title & Category Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-[#063A23] font-semibold mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pure Indian Jujube Honey / Gir Cow Ghee"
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
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 text-xs outline-none font-semibold text-[#063A23]"
                >
                  <option value="Honey">Honey</option>
                  <option value="Dry Fruits">Dry Fruits</option>
                  <option value="Masala">Masala</option>
                  <option value="Butter">Butter</option>
                </select>
              </div>
            </div>

            {/* Short Description (Textarea with fixed length) */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[#063A23] font-semibold">Short Description *</label>
                <span className={`text-[10px] ${shortDescription.length >= 150 ? "text-amber-700 font-bold" : "text-[#4E6558]"}`}>
                  {shortDescription.length} / 150 characters
                </span>
              </div>
              <textarea
                rows={2}
                required
                maxLength={150}
                placeholder="e.g. Pure raw unheated farm harvest rich in natural flavor and aroma..."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl p-3 text-xs outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Hidden Direct File Upload Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleDirectUpload}
              accept="image/*"
              className="hidden"
            />

            {/* Product Image Section: Replaced Front/Back inputs & presets with Media Files & Upload Image buttons */}
            <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-[#063A23] font-bold">Product Media &amp; Images *</label>
                  <p className="text-[11px] text-[#4E6558]">
                    Choose from existing media library or upload directly from your device
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Button 1: Media Files */}
                  <button
                    type="button"
                    onClick={() => openMediaPicker("main")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 hover:border-[#C69214] text-[#063A23] font-bold text-xs cursor-pointer transition-all shadow-2xs"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-[#C69214]" />
                    <span>Media Files</span>
                  </button>

                  {/* Button 2: Upload Image */}
                  <button
                    type="button"
                    onClick={() => triggerUpload("main")}
                    disabled={uploading}
                    className="btn-gold px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
                  >
                    {uploading ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                  </button>
                </div>
              </div>

              {/* Selected Images Preview Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {/* Primary Image Card */}
                <div className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all ${
                  image
                    ? "bg-[#FAF8F5] border-[#063A23]/10"
                    : "bg-amber-50/50 border-dashed border-amber-300"
                }`}>
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#063A23]/15 shrink-0">
                    {image ? (
                      <Image
                        src={image}
                        alt="Product Main Preview"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#8B6407]/40 bg-white">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider ${
                        image ? "bg-[#063A23] text-white" : "bg-amber-200 text-[#8B6407]"
                      }`}>
                        {image ? "Main Image" : "Main Image *"}
                      </span>
                    </div>
                    <p className={`text-[11px] truncate mt-1 ${image ? "text-[#4E6558]" : "text-amber-800 font-medium"}`} title={image || "No image selected"}>
                      {image || "No image selected yet"}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => openMediaPicker("main")}
                        className="text-[10px] text-[#8B6407] font-bold hover:underline cursor-pointer"
                      >
                        {image ? "Change Media" : "Select from Media"}
                      </button>
                      <span className="text-[#4E6558]/30">•</span>
                      <button
                        type="button"
                        onClick={() => triggerUpload("main")}
                        className="text-[10px] text-[#146338] font-bold hover:underline cursor-pointer"
                      >
                        Upload
                      </button>
                      {image && (
                        <>
                          <span className="text-[#4E6558]/30">•</span>
                          <button
                            type="button"
                            onClick={() => setImage("")}
                            className="text-[10px] text-red-500 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Optional Secondary Image / Back View */}
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#063A23]/15 shrink-0">
                    {secondaryImage ? (
                      <Image
                        src={secondaryImage}
                        alt="Product Secondary Preview"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#4E6558]/30">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] bg-[#FAF8F5] border border-[#063A23]/15 text-[#4E6558] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
                      Secondary / Back View
                    </span>
                    <p className="text-[11px] text-[#4E6558] truncate mt-1" title={secondaryImage || "Optional back label or packaging view"}>
                      {secondaryImage || "Optional secondary photo"}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => openMediaPicker("secondary")}
                        className="text-[10px] text-[#8B6407] font-bold hover:underline cursor-pointer"
                      >
                        Pick Media
                      </button>
                      {secondaryImage && (
                        <>
                          <span className="text-[#4E6558]/30">•</span>
                          <button
                            type="button"
                            onClick={() => setSecondaryImage("")}
                            className="text-[10px] text-red-500 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Description (Textarea with fixed length) */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[#063A23] font-semibold">Detailed Description</label>
                <span className={`text-[10px] ${description.length >= 500 ? "text-amber-700 font-bold" : "text-[#4E6558]"}`}>
                  {description.length} / 500 characters
                </span>
              </div>
              <textarea
                rows={3}
                maxLength={500}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Full taste profile, health benefits, harvesting methods, and purity details..."
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl p-3 text-xs outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Packaging Variants & Pricing */}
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
                      placeholder="Size (e.g. 500g)"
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

            {/* Checkbox Badges */}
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

            {/* Modal Actions */}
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
                {isEditing ? "Save Product Changes" : "Create Product"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Media Files Picker Modal */}
      <MediaFilesModal
        isOpen={showMediaModal}
        onClose={() => setShowMediaModal(false)}
        onSelectImage={handleSelectMedia}
        selectedImageUrl={mediaTarget === "main" ? image : secondaryImage}
      />
    </>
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
