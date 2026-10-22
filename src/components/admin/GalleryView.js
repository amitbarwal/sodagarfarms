"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Plus,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  X,
  Sparkles,
  Upload,
  Calendar,
  Layers,
  Image as ImageIcon,
  Loader2,
  Tag,
  RefreshCw,
} from "lucide-react";

const CATEGORIES = [
  "All",
  "Seminars",
  "Workshops",
  "Company Activity",
  "Exhibitions & Awards",
];

export default function GalleryView({ triggerNotice }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);

  // Form Fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Seminars");
  const [imageUrl, setImageUrl] = useState("");
  const [date, setDate] = useState("");
  const [order, setOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [uploadPreview, setUploadPreview] = useState("");

  const fileInputRef = useRef(null);

  // Fetch Gallery Items
  const fetchGallery = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/gallery");
      const data = await res.json();
      if (res.ok && data.items) {
        setItems(data.items);
      }
    } catch (err) {
      console.error("Fetch gallery error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const openAddModal = () => {
    setEditingItem(null);
    setTitle("");
    setDescription("");
    setCategory("Seminars");
    setImageUrl("");
    setDate(new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }));
    setOrder(items.length + 1);
    setIsActive(true);
    setUploadPreview("");
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setTitle(item.title || "");
    setDescription(item.description || "");
    setCategory(item.category || "Seminars");
    setImageUrl(item.imageUrl || "");
    setDate(item.date || "");
    setOrder(item.order || 0);
    setIsActive(item.isActive !== false);
    setUploadPreview(item.imageUrl || "");
    setShowModal(true);
  };

  // Handle local file upload via /api/admin/media for persistent database storage
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("Image file size should be less than 10MB.");
      return;
    }

    setUploadingImage(true);
    // Instant local preview
    const localUrl = URL.createObjectURL(file);
    setUploadPreview(localUrl);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.success && data.url) {
        setImageUrl(data.url);
        setUploadPreview(data.url);
      } else {
        // Fallback to FileReader data URL
        const reader = new FileReader();
        reader.onloadend = () => {
          setImageUrl(reader.result);
          setUploadPreview(reader.result);
        };
        reader.readAsDataURL(file);
      }
    } catch (err) {
      console.warn("Media upload fallback:", err);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result);
        setUploadPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } finally {
      setUploadingImage(false);
    }
  };

  // Save / Update Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) {
      alert("Please provide both a title and an image.");
      return;
    }

    setSaving(true);
    const payload = {
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      imageUrl: imageUrl.trim(),
      date: date.trim(),
      order: Number(order) || 0,
      isActive,
    };

    try {
      let res;
      if (editingItem) {
        res = await fetch("/api/gallery", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingItem._id || editingItem.id,
            ...payload,
          }),
        });
      } else {
        res = await fetch("/api/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (res.ok && data.success) {
        setShowModal(false);
        fetchGallery();
        triggerNotice?.(
          editingItem
            ? "Gallery item updated successfully!"
            : "New photo published to Gallery!"
        );
      } else {
        alert(data.error || "Failed to save gallery item.");
      }
    } catch (err) {
      console.error("Save gallery item error:", err);
      alert("Error saving item. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Delete Handler
  const handleDelete = async (item) => {
    const id = item._id || item.id;
    if (!window.confirm(`Are you sure you want to delete "${item.title}"?`)) return;

    try {
      const res = await fetch(`/api/gallery?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setItems((prev) => prev.filter((g) => (g._id || g.id) !== id));
        triggerNotice?.("Photo removed from gallery.");
      } else {
        alert(data.error || "Failed to delete item.");
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category?.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-6xl">
      {/* Top Banner / Action Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#063A23]/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Company Activity &amp; Seminar Gallery
            </h2>
            <span className="text-xs bg-[#146338]/10 text-[#146338] font-bold px-2.5 py-0.5 rounded-full border border-[#146338]/20">
              {items.length} Photos
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-1 max-w-2xl">
            Upload and manage photos from company seminars, beekeeping training workshops, farmer field visits, and exhibitions. These appear live on the homepage Gallery section.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={fetchGallery}
            className="p-2.5 rounded-xl border border-[#063A23]/15 text-[#063A23] hover:bg-[#063A23]/5 transition-colors cursor-pointer"
            title="Refresh Gallery"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Photo</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-[#063A23] text-white shadow-xs"
                : "bg-white border border-[#063A23]/10 text-[#4E6558] hover:text-[#063A23] hover:border-[#063A23]/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {loading ? (
        <div className="p-12 text-center text-[#4E6558] flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#C69214]" />
          <span className="text-sm">Loading company gallery...</span>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-[#063A23]/20 space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#C69214]/10 text-[#C69214] flex items-center justify-center mx-auto">
            <ImageIcon className="w-6 h-6" />
          </div>
          <h4 className="font-serif font-bold text-base text-[#063A23]">
            No Photos in this Category
          </h4>
          <p className="text-xs text-[#4E6558] max-w-sm mx-auto">
            Click &quot;Upload Photo&quot; to add company activities, seminar memories, and beekeeper training sessions.
          </p>
          <button
            onClick={openAddModal}
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Photo</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const itemId = item._id || item.id;
            return (
              <div
                key={itemId}
                className="bg-white rounded-2xl border border-[#063A23]/10 overflow-hidden shadow-xs hover:shadow-md transition-shadow group flex flex-col"
              >
                {/* Photo Thumbnail */}
                <div className="relative aspect-[4/3] w-full bg-[#FAF8F5] overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-[#063A23]/85 backdrop-blur-md text-[#FEF08A] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs border border-white/20">
                      {item.category}
                    </span>
                  </div>

                  {/* Active / Inactive Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs ${
                        item.isActive !== false
                          ? "bg-emerald-500/90 text-white"
                          : "bg-gray-700/90 text-gray-200"
                      }`}
                    >
                      {item.isActive !== false ? "Live" : "Hidden"}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#4E6558] mb-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#C69214]" />
                        {item.date || "Recent"}
                      </span>
                      <span className="text-[10px] bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#063A23]/10 font-semibold">
                        Order: {item.order || 0}
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#063A23] leading-snug">
                      {item.title}
                    </h4>

                    {item.description && (
                      <p className="text-xs text-[#4E6558] line-clamp-2 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-[#063A23]/10 flex items-center justify-between">
                    <button
                      onClick={() => openEditModal(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#063A23] hover:text-[#C69214] transition-colors cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    <button
                      onClick={() => handleDelete(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ========================================================
          UPLOAD / EDIT MODAL
          ======================================================== */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-[#FAF8F5] border border-[#C69214]/30 rounded-3xl max-w-lg w-full p-6 text-[#063A23] shadow-2xl relative my-6">
            
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-[#4E6558] hover:text-[#063A23] hover:bg-[#063A23]/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            <div className="mb-5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B6407]">
                {editingItem ? "Edit Gallery Item" : "New Gallery Upload"}
              </span>
              <h3 className="text-xl font-serif font-bold text-[#063A23]">
                {editingItem ? "Update Activity Photo" : "Add Activity or Seminar Photo"}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Image Preview & Upload Controls */}
              <div>
                <label className="block font-semibold text-[#063A23] mb-1.5">
                  Photo / Banner Image
                </label>
                
                {uploadingImage ? (
                  <div className="border-2 border-dashed border-[#C69214] rounded-2xl p-8 text-center bg-white/70 flex flex-col items-center justify-center gap-2">
                    <Loader2 className="w-6 h-6 text-[#C69214] animate-spin" />
                    <p className="font-semibold text-[#063A23]">Uploading &amp; preparing image...</p>
                    <p className="text-[11px] text-[#4E6558]">Saving file to media repository</p>
                  </div>
                ) : uploadPreview ? (
                  <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#063A23]/15 mb-2.5 bg-white">
                    <Image
                      src={uploadPreview}
                      alt="Upload Preview"
                      fill
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl("");
                        setUploadPreview("");
                      }}
                      className="absolute top-2 right-2 bg-black/70 hover:bg-black text-white p-1.5 rounded-full transition-colors cursor-pointer"
                      title="Remove Image"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#063A23]/25 hover:border-[#C69214] rounded-2xl p-6 text-center cursor-pointer transition-colors bg-white/70 flex flex-col items-center justify-center gap-2"
                  >
                    <Upload className="w-6 h-6 text-[#C69214]" />
                    <p className="font-semibold text-[#063A23]">
                      Click to upload photo from your device
                    </p>
                    <p className="text-[11px] text-[#4E6558]">
                      Supports JPG, PNG, WebP up to 10MB
                    </p>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {/* Or paste direct URL */}
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[11px] text-[#4E6558] shrink-0 font-medium">or image path/URL:</span>
                  <input
                    type="text"
                    value={imageUrl.startsWith("data:") ? "[Local File Attached]" : imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setUploadPreview(e.target.value);
                    }}
                    placeholder="/images/seminar-photo.jpg or https://..."
                    className="flex-1 bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-1.5 text-xs text-[#063A23] outline-none"
                  />
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block font-semibold text-[#063A23] mb-1">
                  Activity / Seminar Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. National Apiculture Conference & Honeycomb Harvest"
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 text-xs text-[#063A23] outline-none"
                />
              </div>

              {/* Category & Date Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#063A23] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 text-xs text-[#063A23] outline-none cursor-pointer"
                  >
                    <option value="Seminars">Seminars</option>
                    <option value="Workshops">Workshops</option>
                    <option value="Company Activity">Company Activity</option>
                    <option value="Exhibitions & Awards">Exhibitions &amp; Awards</option>
                    <option value="Field Visits">Field Visits</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#063A23] mb-1">
                    Date / Period
                  </label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="e.g. March 2026"
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 text-xs text-[#063A23] outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block font-semibold text-[#063A23] mb-1">
                  Description / Details
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details about this seminar or company activity..."
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 text-xs text-[#063A23] outline-none resize-none"
                />
              </div>

              {/* Display Order & Active Toggle */}
              <div className="grid grid-cols-2 gap-3 items-center pt-1">
                <div>
                  <label className="block font-semibold text-[#063A23] mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-1.5 text-xs text-[#063A23] outline-none"
                  />
                </div>

                <div className="pt-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="w-4 h-4 accent-[#063A23] cursor-pointer"
                    />
                    <span className="font-semibold text-[#063A23]">
                      Show in Website Gallery
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-[#063A23]/15 text-[#4E6558] hover:text-[#063A23] font-semibold text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl btn-gold font-bold uppercase tracking-wider text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingItem ? "Save Changes" : "Publish Photo"}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
