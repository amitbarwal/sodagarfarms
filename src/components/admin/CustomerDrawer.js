"use client";

import React from "react";
import {
  X,
  Phone,
  MessageSquare,
  ShoppingBag,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

export default function CustomerDrawer({
  customer,
  isOpen,
  onClose,
  onOpenNotes,
  onUpdateStatus,
}) {
  if (!isOpen || !customer) return null;

  const cleanPhone = customer.cleanPhone || customer.phone.replace(/[^0-9]/g, "");
  const whatsappMsg = `Hi ${customer.customerName}, this is Sodagar Farms connecting with you regarding your honey inquiries. How can we help you today?`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#063A23]/15 shadow-2xl flex flex-col justify-between text-[#063A23]">
          {/* Header */}
          <div className="p-6 border-b border-[#063A23]/10 bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#063A23] text-[#F5D77F] font-serif font-bold text-lg flex items-center justify-center shadow-xs">
                {customer.customerName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-[#063A23] leading-tight">
                  {customer.customerName}
                </h3>
                <span className="font-mono text-xs text-[#4E6558] block mt-0.5">
                  {customer.phone}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#4E6558] hover:text-[#063A23] hover:bg-[#FAF8F5] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Quick Stats Banner */}
            <div className="grid grid-cols-2 gap-3 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4E6558]">Total Orders</span>
                <span className="text-xl font-serif font-bold text-[#063A23] block mt-0.5">
                  {customer.leads.length}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4E6558]">Total Pipeline</span>
                <span className="text-xl font-serif font-bold text-[#146338] block mt-0.5">
                  ₹{customer.totalValue.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Direct Connect Buttons */}
            <div className="flex items-center gap-2.5">
              <a
                href={`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message WhatsApp</span>
              </a>

              <a
                href={`tel:${customer.phone}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#063A23]/15 hover:border-[#C69214] text-[#063A23] text-xs font-semibold shadow-2xs"
              >
                <Phone className="w-4 h-4 text-[#146338]" />
                <span>Call</span>
              </a>
            </div>

            {/* Inquiries Timeline */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-sm text-[#063A23] flex items-center justify-between">
                <span>Inquiry &amp; Order History</span>
                <span className="text-[11px] text-[#4E6558] font-sans font-normal">
                  {customer.leads.length} entries
                </span>
              </h4>

              <div className="space-y-3">
                {customer.leads.map((lead) => (
                  <div
                    key={lead._id}
                    className="bg-white rounded-2xl border border-[#063A23]/10 p-4 space-y-2.5 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h5 className="font-serif font-bold text-sm text-[#063A23]">
                          {lead.productName}
                        </h5>
                        <div className="flex items-center gap-2 text-[11px] text-[#4E6558] mt-0.5">
                          <span className="font-semibold text-[#063A23]">{lead.variantWeight || "500g"}</span>
                          <span>&bull;</span>
                          <span className="font-bold text-[#146338]">₹{lead.price || 0}</span>
                        </div>
                      </div>

                      <select
                        value={lead.status || "New"}
                        onChange={(e) => onUpdateStatus(lead._id, e.target.value)}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border outline-none cursor-pointer ${
                          lead.status === "New"
                            ? "bg-[#FAF3DE] text-[#8B6407] border-[#C69214]/40"
                            : lead.status === "Contacted"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : lead.status === "Completed"
                            ? "bg-[#146338]/10 text-[#146338] border-[#146338]/30"
                            : "bg-gray-100 text-gray-600 border-gray-300"
                        }`}
                      >
                        <option value="New">● New</option>
                        <option value="Contacted">● Contacted</option>
                        <option value="Completed">● Completed</option>
                        <option value="Cancelled">● Cancelled</option>
                      </select>
                    </div>

                    {lead.notes && (
                      <p className="text-[11px] bg-[#FAF8F5] p-2.5 rounded-xl text-[#8B6407] border border-[#063A23]/5 italic">
                        &ldquo;{lead.notes}&rdquo;
                      </p>
                    )}

                    <div className="flex items-center justify-between text-[10px] text-[#4E6558] pt-1">
                      <span>{new Date(lead.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                      <button
                        onClick={() => onOpenNotes(lead)}
                        className="font-bold text-[#063A23] hover:text-[#C69214] underline"
                      >
                        Edit Notes
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#063A23]/10 bg-white">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl border border-[#063A23]/15 text-xs font-semibold text-[#063A23] hover:bg-[#FAF8F5]"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
