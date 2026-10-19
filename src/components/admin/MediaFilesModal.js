"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  X,
  Search,
  Upload,
  Check,
  RefreshCw,
  FolderOpen,
  Image as ImageIcon,
} from "lucide-react";

export default function MediaFilesModal({
  isOpen,
  onClose,
  onSelectImage,
  selectedImageUrl = "",
}) {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [uploading, setUploading] = useState(false);
  const [filterFolder, setFilterFolder] = useState("all");
  const fileInputRef = useRef(null);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const data = await res.json();
      if (data.success && Array.isArray(data.media)) {
        setMedia(data.media);
      }
    } catch (err) {
      console.error("Failed to load media files:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMedia();
    }
  }, [isOpen]);

  const handleFileUpload = async (e) => {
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
        // Refresh media list and select this newly uploaded image
        await fetchMedia();
        onSelectImage(data.url);
        onClose();
      } else {
        alert(data.message || "Upload failed");
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload image. Please try again.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  if (!isOpen) return null;

  const filteredMedia = media.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFolder = filterFolder === "all" || item.folder === filterFolder;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-4xl w-full p-5 sm:p-6 text-[#063A23] space-y-4 shadow-2xl relative max-h-[88vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#063A23]/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#063A23] text-white flex items-center justify-center shadow-xs">
              <FolderOpen className="w-5 h-5 text-[#C69214]" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#063A23]">
                Media Files Library
              </h3>
              <p className="text-xs text-[#4E6558]">
                Select an uploaded image for your product or upload a new one
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Hidden Input for uploading */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="btn-gold px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
            >
              {uploading ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{uploading ? "Uploading..." : "Upload New"}</span>
            </button>

            <button
              onClick={onClose}
              className="text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#4E6558] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search images by filename (e.g. honey, dry-fruits, ghee)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3 py-2 text-xs text-[#063A23] outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto shrink-0">
            {["all", "products", "uploads"].map((folder) => (
              <button
                key={folder}
                type="button"
                onClick={() => setFilterFolder(folder)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                  filterFolder === folder
                    ? "bg-[#063A23] text-white"
                    : "bg-white border border-[#063A23]/10 text-[#4E6558] hover:text-[#063A23]"
                }`}
              >
                {folder === "all" ? "All Files" : folder}
              </button>
            ))}

            <button
              type="button"
              onClick={fetchMedia}
              className="p-2 rounded-lg bg-white border border-[#063A23]/10 text-[#4E6558] hover:text-[#063A23] cursor-pointer"
              title="Refresh Media"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Media Grid */}
        <div className="flex-1 overflow-y-auto pr-1">
          {loading ? (
            <div className="py-20 text-center space-y-2 text-[#4E6558]">
              <RefreshCw className="w-7 h-7 mx-auto animate-spin text-[#C69214]" />
              <p className="text-xs">Loading media library...</p>
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-white rounded-2xl border border-[#063A23]/10 p-6">
              <ImageIcon className="w-10 h-10 mx-auto text-[#4E6558]/40" />
              <p className="text-xs text-[#4E6558]">No media images found matching your search.</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-gold px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload an Image Now</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filteredMedia.map((item) => {
                const isSelected = selectedImageUrl === item.url;
                return (
                  <div
                    key={item.url}
                    onClick={() => {
                      onSelectImage(item.url);
                      onClose();
                    }}
                    className={`group relative rounded-2xl overflow-hidden border bg-white cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 ${
                      isSelected
                        ? "border-[#146338] ring-2 ring-[#146338]/40 shadow-md"
                        : "border-[#063A23]/10 hover:border-[#C69214]"
                    }`}
                  >
                    <div className="relative aspect-square w-full bg-[#FAF8F5]">
                      <Image
                        src={item.url}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                      />

                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#146338] text-white flex items-center justify-center shadow-md">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}

                      <span className="absolute bottom-2 left-2 text-[9px] font-bold uppercase tracking-wider bg-black/60 text-white px-2 py-0.5 rounded-md backdrop-blur-xs">
                        {item.folder}
                      </span>
                    </div>

                    <div className="p-2 text-left bg-white">
                      <p
                        className="text-[11px] font-semibold text-[#063A23] truncate"
                        title={item.name}
                      >
                        {item.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#063A23]/10 flex items-center justify-between text-xs text-[#4E6558]">
          <span>{filteredMedia.length} media files found</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl border border-[#063A23]/15 text-xs font-semibold hover:bg-white cursor-pointer text-[#063A23]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
