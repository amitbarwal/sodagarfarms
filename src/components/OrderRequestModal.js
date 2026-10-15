"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, CheckCircle2, Phone, User, MessageSquare, ArrowRight, Loader2 } from "lucide-react";

export default function OrderRequestModal({ isOpen, onClose, product, selectedVariant }) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      setSuccess(false);
      setErrorMsg("");
      setCustomerName("");
      setPhone("");
      setNotes("");
    }
  }, [isOpen, product, selectedVariant]);

  if (!isOpen || !product) return null;

  const currentWeight = selectedVariant?.weight || "500g";
  const currentPrice = selectedVariant?.price || 0;
  const fullProductName = `${product.name} (${currentWeight})`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and phone number.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          phone: phone.trim(),
          productName: product.name,
          variantWeight: currentWeight,
          price: currentPrice,
          notes: notes.trim(),
          type: "order",
          source: "Website Order Request",
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        setErrorMsg(data.error || "Unable to submit. Please try again.");
      }
    } catch (err) {
      console.error("Order request submit error:", err);
      setErrorMsg("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#C69214]/30 rounded-2xl max-w-md w-full p-5 sm:p-6 text-[#063A23] shadow-2xl relative my-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-2 rounded-full text-[#4E6558] hover:text-[#063A23] hover:bg-[#063A23]/5 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#146338]/10 text-[#146338] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-serif font-bold text-[#063A23]">
                Request Received
              </h3>
              <p className="text-xs text-[#4E6558] mt-1.5">
                We will contact you at <strong className="text-[#063A23]">{phone}</strong> to confirm your delivery.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`https://wa.me/919876500000?text=Hi%20Sodagar%20Farms,%20I%20have%20submitted%20an%20order%20request%20for%20${encodeURIComponent(
                  fullProductName
                )}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2 rounded-xl bg-white border border-[#063A23]/10 text-xs text-[#4E6558] hover:text-[#063A23] font-medium transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Header */}
            <div>
              <h3 className="text-xl font-serif font-bold text-[#063A23]">
                Order Request
              </h3>
              <p className="text-xs text-[#4E6558] mt-0.5">
                Enter your details and our apiary team will connect with you.
              </p>
            </div>

            {/* Auto-detected Product Preview */}
            <div className="bg-white p-3 rounded-xl border border-[#063A23]/10 flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#FAF8F5] border border-[#063A23]/5 shrink-0">
                <Image
                  src={product.frontImage || product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-[#063A23] truncate">
                  {product.name}
                </h4>
                <div className="flex items-center gap-2 text-[11px] text-[#4E6558] mt-0.5">
                  <span className="bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#063A23]/10 font-medium">
                    {currentWeight}
                  </span>
                  <span className="font-semibold text-[#063A23]">
                    ₹{currentPrice}
                  </span>
                </div>
              </div>
              <span className="text-[10px] text-[#146338] bg-[#146338]/10 px-2 py-0.5 rounded-full font-medium shrink-0">
                Auto-Selected
              </span>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                {errorMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-[#063A23] mb-1">
                  Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#4E6558]/60 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-lg pl-9 pr-3 py-2 text-xs text-[#063A23] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-[#063A23] mb-1">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#4E6558]/60 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile or WhatsApp number"
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-lg pl-9 pr-3 py-2 text-xs text-[#063A23] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label className="block text-xs font-semibold text-[#063A23] mb-1">
                  Notes <span className="font-normal text-[#4E6558]">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Delivery city or address"
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-lg px-3 py-2 text-xs text-[#063A23] outline-none transition-colors"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-2.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Request</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-[#4E6558]/80 pt-1">
                Zero advance payment · Pay upon delivery
              </p>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
