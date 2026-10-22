"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, CheckCircle2, Phone, User, MessageSquare, ArrowRight, Loader2, Sparkles, ShieldCheck, Send } from "lucide-react";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export default function OrderRequestModal({ isOpen, onClose, product, selectedVariant }) {
  const { settings } = useStoreSettings();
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

  const whatsappNumber = (settings.whatsappNumber || settings.contactPhone || "919416244670").replace(/\D/g, "");
  const whatsappMsg = encodeURIComponent(
    `Hello Sodagar Farms! I would like to order *${fullProductName}* (₹${currentPrice}). My Name: ${customerName || ""}, Phone: ${phone || ""}. Please share delivery availability.`
  );
  const directWhatsAppUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and contact phone number.");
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
          source: "Direct Farm Order Enquiry",
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        // Automatically redirect to WhatsApp chat with prefilled order details
        setTimeout(() => {
          window.location.href = directWhatsAppUrl;
        }, 300);
      } else {
        setErrorMsg(data.error || "Unable to submit. Please try again.");
      }
    } catch (err) {
      console.error("Order request submit error:", err);
      // Fallback: still redirect to WhatsApp so order lead is never lost
      window.location.href = directWhatsAppUrl;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#C69214]/30 rounded-3xl max-w-md w-full p-5 sm:p-7 text-[#063A23] shadow-2xl relative my-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 p-2 rounded-full text-[#4E6558] hover:text-[#063A23] hover:bg-[#063A23]/5 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#146338]/10 text-[#146338] border border-[#146338]/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#063A23]">
                Order Details Saved!
              </h3>
              <p className="text-xs sm:text-sm text-[#4E6558] leading-relaxed max-w-sm mx-auto">
                Connecting you directly to our farm team on WhatsApp with your order details...
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[42px] py-2.5 rounded-xl bg-white border border-[#063A23]/10 text-xs sm:text-sm text-[#4E6558] hover:text-[#063A23] font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C69214]/15 text-[#8B6407] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-1.5">
                <Sparkles className="w-3 h-3 text-[#C69214]" />
                <span>Direct Farm Dispatch</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#063A23]">
                Order &amp; Product Enquiry
              </h3>
              <p className="text-xs text-[#4E6558] mt-0.5">
                Leave your details below. We will connect with you to confirm your order and discuss dispatch.
              </p>
            </div>

            {/* Auto-detected Product Preview */}
            <div className="bg-white p-3.5 rounded-2xl border border-[#063A23]/10 flex items-center gap-3 shadow-xs">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#063A23]/5 shrink-0">
                <Image
                  src={product.frontImage || product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-[#063A23] truncate">
                  {product.name}
                </h4>
                <div className="flex items-center gap-2 text-xs text-[#4E6558] mt-0.5">
                  <span className="bg-[#FAF8F5] px-2 py-0.5 rounded-md border border-[#063A23]/10 font-bold text-[#063A23]">
                    {currentWeight}
                  </span>
                  <span className="font-bold text-sm text-[#063A23] font-serif">
                    ₹{currentPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                {errorMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-[#063A23] mb-1">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#4E6558]/60 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full min-h-[46px] bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#063A23] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-[#063A23] mb-1">
                  Mobile / WhatsApp Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#4E6558]/60 absolute left-3 top-3.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full min-h-[46px] bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#063A23] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 min-h-[48px] py-3 rounded-xl btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Order Request</span>
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-[#4E6558]/80 pt-2">
                Direct Farm Dispatch • Cash on Delivery / UPI Available
              </p>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
