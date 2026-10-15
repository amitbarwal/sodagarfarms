"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Search,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  Clock,
  Trash2,
  ExternalLink,
  Download,
  Filter,
  AlertCircle,
  FileText,
  User,
  Send,
} from "lucide-react";

export default function EnquiriesView({
  leads = [],
  loading = false,
  onRefresh,
  onUpdateStatus,
  onDeleteLead,
  onExportCsv,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  // Filter only enquiries (type === "enquiry" or source contains "Contact" or no product specified)
  const enquiries = leads.filter(
    (l) => l.type === "enquiry" || (l.source && l.source.includes("Contact"))
  );

  const filtered = enquiries.filter((item) => {
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      item.customerName?.toLowerCase().includes(term) ||
      item.email?.toLowerCase().includes(term) ||
      item.phone?.toLowerCase().includes(term) ||
      item.subject?.toLowerCase().includes(term) ||
      item.message?.toLowerCase().includes(term) ||
      item.notes?.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  const newCount = enquiries.filter((e) => e.status === "New").length;
  const contactedCount = enquiries.filter((e) => e.status === "Contacted").length;
  const completedCount = enquiries.filter((e) => e.status === "Completed").length;

  const formatDate = (dateStr) => {
    if (!dateStr) return "Just now";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Website Customer Enquiries
            </h2>
            <span className="text-xs bg-[#C69214]/15 text-[#8B6407] font-bold px-2.5 py-0.5 rounded-full border border-[#C69214]/30">
              {enquiries.length} Enquiries
            </span>
            {newCount > 0 && (
              <span className="text-xs bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full animate-pulse">
                {newCount} New
              </span>
            )}
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Messages and inquiries submitted by visitors via website contact forms and inquiries
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="px-3.5 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
            >
              Refresh
            </button>
          )}
          {onExportCsv && (
            <button
              onClick={onExportCsv}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-gray-50 border border-[#063A23]/15 text-[#063A23] text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-[#8B6407]" />
              <span>Export</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
          <p className="text-xs font-medium text-[#4E6558]">Total Received</p>
          <p className="text-2xl font-bold font-serif text-[#063A23] mt-1">{enquiries.length}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
          <p className="text-xs font-medium text-amber-700">Needs Response</p>
          <p className="text-2xl font-bold font-serif text-amber-700 mt-1">{newCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
          <p className="text-xs font-medium text-blue-700">In Discussion</p>
          <p className="text-2xl font-bold font-serif text-blue-700 mt-1">{contactedCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
          <p className="text-xs font-medium text-green-700">Resolved</p>
          <p className="text-2xl font-bold font-serif text-green-700 mt-1">{completedCount}</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#4E6558] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, phone, or question topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#FAF8F5] border border-[#063A23]/10 focus:border-[#C69214] rounded-xl text-xs text-[#063A23] outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {["All", "New", "Contacted", "Completed", "Cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                statusFilter === status
                  ? "bg-[#063A23] text-white"
                  : "bg-[#FAF8F5] text-[#4E6558] hover:bg-gray-100"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries List */}
      {loading ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#063A23]/10">
          <p className="text-sm text-[#4E6558]">Loading enquiries...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#063A23]/10 space-y-2 p-8">
          <MessageSquare className="w-10 h-10 text-[#C69214]/50 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-[#063A23]">No Enquiries Found</h3>
          <p className="text-xs text-[#4E6558] max-w-md mx-auto">
            {searchTerm || statusFilter !== "All"
              ? "No inquiries matched your filter. Try adjusting your search term."
              : "When customers submit questions from the Contact Us page or general website forms, their submissions will be captured and displayed here."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((enquiry) => {
            const cleanPhone = (enquiry.phone || "").replace(/\D/g, "");
            const isNew = enquiry.status === "New";

            return (
              <div
                key={enquiry._id || enquiry.id}
                className={`bg-white rounded-2xl border p-5 transition-all shadow-xs space-y-3.5 ${
                  isNew ? "border-amber-400/80 bg-amber-50/20" : "border-[#063A23]/10 hover:border-[#C69214]/40"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-[#063A23]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10 flex items-center justify-center font-serif font-bold text-sm text-[#063A23]">
                      {enquiry.customerName ? enquiry.customerName.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif font-bold text-base text-[#063A23]">
                          {enquiry.customerName}
                        </h4>
                        {isNew && (
                          <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                            New
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#4E6558] mt-0.5">
                        {enquiry.phone && (
                          <span className="flex items-center gap-1 font-mono">
                            <Phone className="w-3 h-3 text-[#146338]" />
                            {enquiry.phone}
                          </span>
                        )}
                        {enquiry.email && (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3 text-[#8B6407]" />
                            {enquiry.email}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-[11px] text-[#4E6558]/80">
                          <Calendar className="w-3 h-3" />
                          {formatDate(enquiry.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <select
                      value={enquiry.status || "New"}
                      onChange={(e) => onUpdateStatus && onUpdateStatus(enquiry._id || enquiry.id, e.target.value)}
                      className={`text-xs font-semibold px-2.5 py-1.5 rounded-xl border outline-none cursor-pointer ${
                        enquiry.status === "Completed"
                          ? "bg-green-50 text-green-800 border-green-200"
                          : enquiry.status === "Contacted"
                          ? "bg-blue-50 text-blue-800 border-blue-200"
                          : enquiry.status === "Cancelled"
                          ? "bg-gray-100 text-gray-700 border-gray-300"
                          : "bg-amber-50 text-amber-800 border-amber-300"
                      }`}
                    >
                      <option value="New">🟡 New</option>
                      <option value="Contacted">🔵 Contacted</option>
                      <option value="Completed">🟢 Completed / Solved</option>
                      <option value="Cancelled">⚪ Closed</option>
                    </select>

                    {onDeleteLead && (
                      <button
                        onClick={() => onDeleteLead(enquiry._id || enquiry.id)}
                        className="text-[#4E6558]/60 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                        title="Delete enquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Subject & Message Content */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#8B6407] uppercase tracking-wider bg-[#C69214]/10 px-2.5 py-0.5 rounded-md">
                      {enquiry.subject || "Customer Question"}
                    </span>
                    <span className="text-xs text-[#4E6558]">Source: {enquiry.source || "Website Form"}</span>
                  </div>
                  <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/5 text-xs text-[#063A23] leading-relaxed whitespace-pre-wrap">
                    {enquiry.message || enquiry.notes || "No message body provided."}
                  </div>
                </div>

                {/* Quick Outreach Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {cleanPhone && (
                      <a
                        href={`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
                          `Hello ${enquiry.customerName}, thank you for reaching out to Sodagar Farms regarding "${enquiry.subject || "your enquiry"}". How can we assist you?`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 border border-[#25D366]/30 text-xs font-semibold transition-colors"
                      >
                        <span>WhatsApp Reply</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {enquiry.phone && (
                      <a
                        href={`tel:${enquiry.phone}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] text-xs font-semibold transition-colors"
                      >
                        <Phone className="w-3 h-3 text-[#146338]" />
                        <span>Call Customer</span>
                      </a>
                    )}
                    {enquiry.email && (
                      <a
                        href={`mailto:${enquiry.email}?subject=${encodeURIComponent(
                          `Response from Sodagar Farms: ${enquiry.subject || "Your Inquiry"}`
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#063A23]/15 text-[#063A23] text-xs font-semibold transition-colors"
                      >
                        <Mail className="w-3 h-3 text-[#8B6407]" />
                        <span>Email Reply</span>
                      </a>
                    )}
                  </div>

                  <span className="text-[11px] text-[#4E6558]/70">
                    ID: {enquiry._id || enquiry.id}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
