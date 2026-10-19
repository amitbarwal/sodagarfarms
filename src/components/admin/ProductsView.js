"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Package,
  Plus,
  Search,
  ExternalLink,
  ShieldCheck,
  Edit3,
  Trash2,
  RefreshCw,
  Check,
  Tag,
  Sparkles,
  Layers,
  LayoutGrid,
  List,
} from "lucide-react";

export default function ProductsView({
  products = [],
  loading = false,
  onRefresh,
  onOpenAddProduct,
  onOpenEditProduct,
  onDeleteProduct,
  onReseedProducts,
  onToggleStock,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "table"
  const [adminImageViews, setAdminImageViews] = useState({});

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

  const filteredProducts = products.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      p.name?.toLowerCase().includes(term) ||
      p.shortDescription?.toLowerCase().includes(term) ||
      p.subtitle?.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Sodagar Farms Product Catalog
            </h2>
            <span className="text-xs bg-[#063A23]/10 text-[#063A23] font-bold px-2.5 py-0.5 rounded-full border border-[#063A23]/20">
              {products.length} Products
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Artisanal honey, pure bilona ghee, spices, superfoods, and live storefront stock
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <Link
            href="/products"
            target="_blank"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#063A23]/15 text-[#063A23] hover:border-[#C69214] text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
          >
            <span>Live Catalog</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#4E6558]" />
          </Link>

          {onRefresh && (
            <button
              onClick={onRefresh}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
              title="Refresh product list from database"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#063A23] ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          )}

          <button
            onClick={onReseedProducts}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#063A23] text-xs font-semibold cursor-pointer transition-colors"
            title="Reset catalog with authentic products"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
            <span>Reseed</span>
          </button>

          <button
            onClick={onOpenAddProduct}
            className="flex-1 sm:flex-initial btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-xs">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                selectedCategory === cat
                  ? "bg-[#063A23] text-white shadow-xs"
                  : "bg-[#FAF8F5] text-[#4E6558] hover:text-[#063A23] hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & View Mode Switcher */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#4E6558] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by honey name, floral origin..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#063A23] outline-none"
            />
          </div>

          <div className="flex items-center bg-[#FAF8F5] p-1 rounded-xl border border-[#063A23]/10">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white text-[#063A23] shadow-xs"
                  : "text-[#4E6558] hover:text-[#063A23]"
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-white text-[#063A23] shadow-xs"
                  : "text-[#4E6558] hover:text-[#063A23]"
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Content Display */}
      {loading ? (
        <div className="py-20 text-center space-y-3 text-[#4E6558] bg-white rounded-2xl border border-[#063A23]/10">
          <RefreshCw className="w-8 h-8 mx-auto animate-spin text-[#C69214]" />
          <p className="text-xs">Loading honey catalog...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-16 text-center space-y-3 text-[#4E6558] bg-white rounded-2xl border border-[#063A23]/10 px-4">
          <div className="w-14 h-14 rounded-full bg-[#FAF8F5] border border-[#063A23]/10 flex items-center justify-center mx-auto text-2xl">
            🍯
          </div>
          <h3 className="font-serif font-bold text-lg text-[#063A23]">
            No Products Found
          </h3>
          <p className="text-xs max-w-sm mx-auto">
            Try choosing another category tab or clearing your search term.
          </p>
          <button
            onClick={onOpenAddProduct}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Honey Product</span>
          </button>
        </div>
      ) : viewMode === "grid" ? (
        /* Grid Mode */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const lowestPrice =
              product.variants && product.variants.length > 0
                ? Math.min(...product.variants.map((v) => v.price))
                : 0;

            return (
              <div
                key={product._id || product.id || product.slug}
                className="bg-white rounded-2xl border border-[#063A23]/10 p-4 space-y-3.5 shadow-xs flex flex-col justify-between hover:border-[#C69214]/40 hover:shadow-md transition-all group"
              >
                <div className="space-y-3">
                  {/* Image container with front/back toggle */}
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#063A23]/5">
                    <Image
                      src={
                        adminImageViews[product._id || product.id || product.slug] === "back"
                          ? product.backImage || product.gallery?.[1] || product.image
                          : product.frontImage || product.gallery?.[0] || product.image
                      }
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider bg-[#063A23]/90 text-white px-2 py-0.5 rounded-md backdrop-blur-xs">
                        {product.category}
                      </span>
                      {product.isBestSeller && (
                        <span className="text-[9px] font-extrabold uppercase tracking-wider bg-[#C69214] text-[#063A23] px-2 py-0.5 rounded-md shadow-xs">
                          Best Seller
                        </span>
                      )}
                    </div>

                    {/* Front / Back Toggle on Admin Card */}
                    <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-md p-1 rounded-lg">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const key = product._id || product.id || product.slug;
                          setAdminImageViews((prev) => ({ ...prev, [key]: "front" }));
                        }}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                          adminImageViews[product._id || product.id || product.slug] !== "back"
                            ? "bg-[#C69214] text-[#063A23]"
                            : "text-white/80 hover:text-white"
                        }`}
                      >
                        Front
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const key = product._id || product.id || product.slug;
                          setAdminImageViews((prev) => ({ ...prev, [key]: "back" }));
                        }}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                          adminImageViews[product._id || product.id || product.slug] === "back"
                            ? "bg-[#C69214] text-[#063A23]"
                            : "text-white/80 hover:text-white"
                        }`}
                      >
                        Back
                      </button>
                    </div>
                  </div>

                  {/* Title & Specs */}
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#063A23] line-clamp-1">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-[#4E6558] line-clamp-2 mt-0.5 leading-snug">
                      {product.shortDescription || product.subtitle || product.description}
                    </p>
                  </div>

                  {/* Variants Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {product.variants?.map((v, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-[#FAF8F5] text-[#063A23] px-2 py-0.5 rounded-md border border-[#063A23]/10 font-semibold"
                      >
                        {v.weight}: ₹{v.price}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer specs & actions */}
                <div className="pt-3 border-t border-[#063A23]/10 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#4E6558]">Starting from</span>
                    <span className="font-serif font-bold text-base text-[#063A23]">
                      ₹{lowestPrice}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-1 text-[#146338] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{product.category || "Farm Harvest"}</span>
                    </div>

                    <span className="text-[#4E6558]">
                      {product.variants?.length || 1} size option{product.variants?.length !== 1 ? "s" : ""}
                    </span>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={`/products/${product.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-xl text-[#063A23] hover:text-[#8B6407] hover:bg-[#FAF8F5] border border-[#063A23]/15 transition-colors"
                      title="View Live Storefront Page"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => onOpenEditProduct(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#FAF3DE] text-[#063A23] border border-[#063A23]/15 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#C69214]" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => onDeleteProduct(product)}
                      className="p-1.5 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 cursor-pointer transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table Mode */
        <div className="bg-white rounded-2xl border border-[#063A23]/10 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] border-b border-[#063A23]/10 text-[#4E6558] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="py-3 px-5">Product</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Short Description</th>
                  <th className="py-3 px-4">Base Price</th>
                  <th className="py-3 px-4">Packaging Sizes</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063A23]/10">
                {filteredProducts.map((p) => {
                  const basePrice = p.variants?.[0]?.price || 0;
                  return (
                    <tr key={p._id || p.id || p.slug} className="hover:bg-[#FAF8F5]/80 transition-colors">
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[#FAF8F5] border border-[#063A23]/10 shrink-0">
                            <Image
                              src={p.frontImage || p.image || "/images/hero-honey.jpg"}
                              alt={p.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-[#063A23]">{p.name}</h4>
                            <span className="text-[10px] text-[#4E6558]">{p.category}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#063A23]/10 text-[#063A23]">
                          {p.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#4E6558] max-w-xs truncate font-medium">
                        {p.shortDescription || p.subtitle || p.description}
                      </td>
                      <td className="py-3.5 px-4 font-bold font-serif text-[#063A23]">₹{basePrice}</td>
                      <td className="py-3.5 px-4 text-[#4E6558]">
                        {p.variants?.map((v) => v.weight).join(", ") || "Standard"}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={`/products/${p.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg text-[#063A23] hover:text-[#8B6407] hover:bg-[#FAF8F5] transition-colors"
                            title="View Live Storefront Page"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => onOpenEditProduct(p)}
                            className="p-1.5 rounded-lg text-[#063A23] hover:bg-[#FAF8F5]"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4 text-[#C69214]" />
                          </button>
                          <button
                            onClick={() => onDeleteProduct(p)}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
