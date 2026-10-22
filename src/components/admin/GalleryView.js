"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Plus,
  Trash2,
  Edit,
  X,
  Upload,
  Calendar,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
} from "lucide-react";

export default function GalleryView({ triggerNotice }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);

  // Form Fields: ONLY Title, Date, and Upload Image
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadPreview, setUploadPreview] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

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
    setDate(new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }));
    setImageUrl("");
    setUploadPreview("");
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setTitle(item.title || "");
    setDate(item.date || "");
    setImageUrl(item.imageUrl || "");
    setUploadPreview(item.imageUrl || "");
    setShowModal(true);
  };

  // Handle local file upload via /api/admin/media for persistent database storage
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("Image file size should be less than 10MB.");
      return;
    }

    setUploadingImage(true);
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
      alert("Please provide both an activity title and an image.");
      return;
    }

    setSaving(true);
    const payload = {
      title: title.trim(),
      date: date.trim(),
      imageUrl: imageUrl.trim(),
      category: editingItem?.category || "Company Activity",
      description: editingItem?.description || "",
      order: editingItem?.order !== undefined ? editingItem.order : items.length + 1,
      isActive: true,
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
            ? "Gallery photo updated successfully!"
            : "New photo published to Gallery database!"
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

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-6xl">
      {/* Top Banner / Action Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#063A23]/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Company Activities &amp; Seminars Gallery
            </h2>
            <span className="text-xs bg-[#146338]/10 text-[#146338] font-bold px-2.5 py-0.5 rounded-full border border-[#146338]/20">
              {items.length} Photos
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-1 max-w-2xl">
            Upload activity and seminar photos with their title and date. Photos are stored in the database and appear in the homepage gallery grid.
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

      {/* Gallery Grid */}
      {loading ? (
        <div className="p-12 text-center text-[#4E6558] flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#C69214]" />
          <span className="text-sm">Loading gallery photos...</span>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-[#063A23]/20 space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#C69214]/10 text-[#C69214] flex items-center justify-center mx-auto">
            <ImageIcon className="w-6 h-6" />
          </div>
          <h4 className="font-serif font-bold text-base text-[#063A23]">
            No Photos Uploaded Yet
          </h4>
          <p className="text-xs text-[#4E6558] max-w-sm mx-auto">
            Click &quot;Upload Photo&quot; to add company activities, seminar photos, and beekeeping training sessions.
          </p>
          <button
            onClick={openAddModal}
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Upload First Photo</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => {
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
                  
                  {/* Date Badge */}
                  {item.date && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="bg-[#063A23]/85 backdrop-blur-md text-[#FEF08A] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs border border-white/20 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#FBBF24]" />
                        <span>{item.date}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#063A23] leading-snug">
                      {item.title}
                    </h4>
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
          SIMPLIFIED UPLOAD / EDIT MODAL:
          Only Activities Title, Date, and Upload Option
          ======================================================== */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-[#FAF8F5] border border-[#C69214]/30 rounded-3xl max-w-md w-full p-6 text-[#063A23] shadow-2xl relative my-6">
            
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-[#4E6558] hover:text-[#063A23] hover:bg-[#063A23]/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title */}
            <div className="mb-5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B6407]">
                {editingItem ? "Edit Photo" : "Upload Gallery Photo"}
              </span>
              <h3 className="text-xl font-serif font-bold text-[#063A23]">
                {editingItem ? "Update Activity Photo" : "Add Activity or Seminar Photo"}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* 1. Photo Upload Option */}
              <div>
                <label className="block font-semibold text-[#063A23] mb-1.5">
                  Upload Photo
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

                {/* Direct image path/URL input */}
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

              {/* 2. Activities Title */}
              <div>
                <label className="block font-semibold text-[#063A23] mb-1">
                  Activities Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. National Apiculture Conference & Honeycomb Harvest"
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] outline-none"
                />
              </div>

              {/* 3. Date */}
              <div>
                <label className="block font-semibold text-[#063A23] mb-1">
                  Date
                </label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g. October 2026"
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 text-xs text-[#063A23] outline-none"
                />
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
