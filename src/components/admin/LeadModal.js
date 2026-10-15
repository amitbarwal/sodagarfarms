"use client";

import React, { useState } from "react";
import { X, Plus, Sparkles } from "lucide-react";

export default function LeadModal({
  isOpen,
  onClose,
  products = [],
  onCreateLead,
}) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [productName, setProductName] = useState(
    products[0]?.name || "Sodagar Raw Wildflower Honey"
  );
  const [variantWeight, setVariantWeight] = useState("500g");
  const [price, setPrice] = useState(649);
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName || !phone) return;

    onCreateLead({
      customerName: customerName.trim(),
      phone: phone.trim(),
      productName,
      variantWeight,
      price: Number(price) || 0,
      notes: notes.trim(),
    });

    onClose();
    setCustomerName("");
    setPhone("");
    setNotes("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-md w-full p-6 text-[#063A23] space-y-4 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="text-[10px] text-[#C69214] font-extrabold tracking-widest uppercase block">
            Direct Lead Intake
          </span>
          <h3 className="text-xl font-serif font-bold text-[#063A23]">
            Record Customer Order
          </h3>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Log an order request received via phone call, WhatsApp, or exhibition.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block text-[#063A23] font-semibold mb-1">Customer Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Ananya Sen"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 outline-none shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-[#063A23] font-semibold mb-1">Contact Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="e.g. 9812345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 outline-none shadow-2xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Honey Variety</label>
              <select
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-2.5 py-2 outline-none shadow-2xs"
              >
                {products.length > 0 ? (
                  products.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))
                ) : (
                  <option value="Sodagar Raw Wildflower Honey">
                    Sodagar Raw Wildflower Honey
                  </option>
                )}
              </select>
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Packaging Size</label>
              <select
                value={variantWeight}
                onChange={(e) => setVariantWeight(e.target.value)}
                className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-2.5 py-2 outline-none shadow-2xs"
              >
                <option value="250g">250g Jar</option>
                <option value="500g">500g Glass Jar</option>
                <option value="1kg">1kg Family Size</option>
                <option value="Raw Comb 350g">Raw Comb 350g</option>
                <option value="700g Master Comb">700g Master Comb</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[#063A23] font-semibold mb-1">Quoted Price (₹)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2 outline-none shadow-2xs font-bold"
            />
          </div>

          <div>
            <label className="block text-[#063A23] font-semibold mb-1">Delivery Notes / City</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Delivery address in Delhi NCR, customer wants morning courier..."
              className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl p-3 outline-none resize-none shadow-2xs"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#063A23]/15 text-xs text-[#4E6558] hover:text-[#063A23]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
            >
              Record Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
