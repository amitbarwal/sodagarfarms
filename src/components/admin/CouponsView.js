"use client";

import React, { useState } from "react";
import {
  Tag,
  Plus,
  Copy,
  Check,
  Trash2,
  Calendar,
  Percent,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function CouponsView() {
  const [coupons, setCoupons] = useState([
    {
      id: "cpn-1",
      code: "PUREHONEY10",
      description: "10% off on all single-origin honey orders",
      type: "percentage",
      value: 10,
      minOrder: 500,
      usages: 38,
      status: "Active",
      expires: "2026-12-31",
    },
    {
      id: "cpn-2",
      code: "FARMDIRECT",
      description: "Flat ₹150 instant discount on 2+ glass jars",
      type: "fixed",
      value: 150,
      minOrder: 1100,
      usages: 64,
      status: "Active",
      expires: "2026-11-30",
    },
    {
      id: "cpn-3",
      code: "RAWCOMB15",
      description: "15% off exclusively on Raw Honeycomb Slices",
      type: "percentage",
      value: 15,
      minOrder: 800,
      usages: 19,
      status: "Active",
      expires: "2026-10-31",
    },
    {
      id: "cpn-4",
      code: "FESTIVEGIFT",
      description: "Special celebratory voucher for Diwali artisanal gift boxes",
      type: "fixed",
      value: 250,
      minOrder: 1500,
      usages: 12,
      status: "Paused",
      expires: "2026-11-15",
    },
  ]);

  const [copiedCode, setCopiedCode] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newType, setNewType] = useState("percentage");
  const [newValue, setNewValue] = useState(10);
  const [newMinOrder, setNewMinOrder] = useState(500);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleToggleStatus = (id) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === "Active" ? "Paused" : "Active" } : c
      )
    );
  };

  const handleDelete = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    if (!newCode) return;
    const newCoupon = {
      id: `cpn-${Date.now()}`,
      code: newCode.toUpperCase().trim(),
      description: newDesc || "Promotional seasonal discount voucher",
      type: newType,
      value: Number(newValue) || 10,
      minOrder: Number(newMinOrder) || 0,
      usages: 0,
      status: "Active",
      expires: "2026-12-31",
    };
    setCoupons([newCoupon, ...coupons]);
    setShowAddModal(false);
    setNewCode("");
    setNewDesc("");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Discounts, Coupons &amp; Offers
            </h2>
            <span className="text-xs bg-[#C69214]/15 text-[#8B6407] font-bold px-2.5 py-0.5 rounded-full border border-[#C69214]/25">
              {coupons.filter((c) => c.status === "Active").length} Active
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Create promotional coupon codes for cart checkout and WhatsApp customer negotiations
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Coupon</span>
        </button>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {coupons.map((coupon) => (
          <div
            key={coupon.id}
            className={`bg-white rounded-2xl border p-5 space-y-4 shadow-xs transition-all ${
              coupon.status === "Active"
                ? "border-[#063A23]/15 hover:border-[#C69214]"
                : "border-gray-200 opacity-70"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-base font-extrabold tracking-wider text-[#063A23] bg-[#FAF8F5] px-3 py-1 rounded-xl border border-[#063A23]/15">
                    {coupon.code}
                  </span>
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="p-1.5 rounded-lg text-[#4E6558] hover:text-[#063A23] hover:bg-[#FAF8F5] cursor-pointer"
                    title="Copy Code"
                  >
                    {copiedCode === coupon.code ? (
                      <Check className="w-4 h-4 text-[#146338]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#4E6558] pt-1">{coupon.description}</p>
              </div>

              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  coupon.status === "Active"
                    ? "bg-[#146338]/10 text-[#146338]"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {coupon.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 p-3 bg-[#FAF8F5] rounded-xl text-center text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4E6558] block">Discount</span>
                <span className="font-serif font-bold text-sm text-[#063A23] mt-0.5 block">
                  {coupon.type === "percentage" ? `${coupon.value}% OFF` : `₹${coupon.value} OFF`}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4E6558] block">Min Order</span>
                <span className="font-bold text-xs text-[#063A23] mt-1 block">
                  ₹{coupon.minOrder}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4E6558] block">Redemptions</span>
                <span className="font-bold text-xs text-[#146338] mt-1 block">
                  {coupon.usages} used
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-[#063A23]/10">
              <span className="text-[10px] text-[#4E6558]">Expires: {coupon.expires}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggleStatus(coupon.id)}
                  className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-gray-100 hover:bg-gray-200 text-[#063A23] cursor-pointer"
                >
                  {coupon.status === "Active" ? "Pause" : "Activate"}
                </button>
                <button
                  onClick={() => handleDelete(coupon.id)}
                  className="p-1 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                  title="Delete Coupon"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Coupon Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-md w-full p-6 text-[#063A23] space-y-4 shadow-2xl relative">
            <h3 className="text-xl font-serif font-bold text-[#063A23]">
              Create Discount Voucher
            </h3>
            <p className="text-xs text-[#4E6558]">
              Generate a promotional promo code for your customers.
            </p>

            <form onSubmit={handleCreateCoupon} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. WILDHONEY15"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                  className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 font-mono font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. 15% discount for first-time orders"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Discount Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Flat Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Discount Value</label>
                  <input
                    type="number"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Min Order Amount (₹)</label>
                <input
                  type="number"
                  value={newMinOrder}
                  onChange={(e) => setNewMinOrder(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#063A23]/15 text-[#4E6558]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-gold px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider"
                >
                  Create Voucher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
