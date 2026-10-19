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
  X,
  Lock,
  Check,
  HelpCircle,
  Plus,
  Loader2,
  Sparkles,
  Tag,
} from "lucide-react";

const PRESET_CLOSE_REASONS = [
  "Query Solved / Resolved over Phone",
  "Customer Not Interested / Inquiry Only",
  "Spam / Test Submission",
  "Price Inquiry / Budget Mismatch",
  "Out of Delivery Coverage Area",
  "Other / Custom Reason",
];

export default function EnquiriesView({
  leads = [],
  loading = false,
  onRefresh,
  onUpdateStatus,
  onDeleteLead,
  onExportCsv,
  onCreateLead,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // State for Close Reason Modal
  const [closingEnquiry, setClosingEnquiry] = useState(null);
  const [selectedReason, setSelectedReason] = useState("Query Solved / Resolved over Phone");
  const [customReason, setCustomReason] = useState("");

  // State for Add Manual Lead / Enquiry Modal
  const [showManualLeadModal, setShowManualLeadModal] = useState(false);
  const [manualName, setManualName] = useState("");
  const [manualPhone, setManualPhone] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const [manualSubject, setManualSubject] = useState("Direct Phone Call Inquiry");
  const [manualMessage, setManualMessage] = useState("");
  const [manualSource, setManualSource] = useState("Direct Phone Call");
  const [manualStatus, setManualStatus] = useState("New");
  const [savingManualLead, setSavingManualLead] = useState(false);

  // Filter only enquiries (type === "enquiry" or source contains "Contact")
  const enquiries = leads.filter(
    (l) => l.type === "enquiry" || (l.source && l.source.includes("Contact"))
  );

  const filtered = enquiries.filter((item) => {
    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter ||
      (statusFilter === "Closed" && (item.status === "Cancelled" || item.status === "Closed"));
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      item.customerName?.toLowerCase().includes(term) ||
      item.email?.toLowerCase().includes(term) ||
      item.phone?.toLowerCase().includes(term) ||
      item.subject?.toLowerCase().includes(term) ||
      item.message?.toLowerCase().includes(term) ||
      item.closeReason?.toLowerCase().includes(term) ||
      item.notes?.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  const newCount = enquiries.filter((e) => e.status === "New").length;
  const contactedCount = enquiries.filter((e) => e.status === "Contacted").length;
  const completedCount = enquiries.filter(
    (e) => e.status === "Completed" || e.status === "Solved"
  ).length;
  const closedCount = enquiries.filter(
    (e) => e.status === "Cancelled" || e.status === "Closed"
  ).length;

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

  // Open modal when status changed to Closed
  const handleStatusChange = (enquiry, newStatus) => {
    if (newStatus === "Closed" || newStatus === "Cancelled") {
      setClosingEnquiry(enquiry);
      setSelectedReason(enquiry.closeReason || "Query Solved / Resolved over Phone");
      setCustomReason(
        enquiry.closeReason && !PRESET_CLOSE_REASONS.includes(enquiry.closeReason)
          ? enquiry.closeReason
          : ""
      );
    } else {
      if (onUpdateStatus) {
        onUpdateStatus(enquiry._id || enquiry.id, newStatus, { closeReason: "" });
      }
    }
  };

  // Confirm close with reason
  const handleConfirmClose = () => {
    if (!closingEnquiry) return;

    let finalReason = selectedReason;
    if (selectedReason === "Other / Custom Reason") {
      finalReason = customReason.trim() || "Closed by Admin";
    } else if (customReason.trim()) {
      finalReason = `${selectedReason} - ${customReason.trim()}`;
    }

    if (onUpdateStatus) {
      onUpdateStatus(closingEnquiry._id || closingEnquiry.id, "Closed", {
        closeReason: finalReason,
      });
    }

    setClosingEnquiry(null);
    setCustomReason("");
  };

  // Submit manual lead
  const handleManualLeadSubmit = async (e) => {
    e.preventDefault();
    if (!manualName.trim() || !manualPhone.trim()) {
      alert("Please provide at least a customer name and phone number.");
      return;
    }

    setSavingManualLead(true);
    const leadPayload = {
      customerName: manualName.trim(),
      phone: manualPhone.trim(),
      email: manualEmail.trim(),
      subject: manualSubject.trim() || "Direct Customer Inquiry",
      message: manualMessage.trim() || "Customer reached out directly to apiary manager.",
      notes: manualMessage.trim(),
      type: "enquiry",
      source: manualSource || "Manual Intake",
      status: manualStatus || "New",
    };

    try {
      if (onCreateLead) {
        await onCreateLead(leadPayload);
      } else {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadPayload),
        });
        if (res.ok && onRefresh) {
          onRefresh();
        }
      }

      // Reset form and close modal
      setManualName("");
      setManualPhone("");
      setManualEmail("");
      setManualSubject("Direct Phone Call Inquiry");
      setManualMessage("");
      setShowManualLeadModal(false);
    } catch (err) {
      console.error("Failed to add manual lead:", err);
      alert("Failed to save manual lead. Please try again.");
    } finally {
      setSavingManualLead(false);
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
            Messages and inquiries submitted by visitors via website contact forms and direct manual intake
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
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
          <button
            onClick={() => setShowManualLeadModal(true)}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md cursor-pointer active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Manual Lead</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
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
        <div className="col-span-2 sm:col-span-1 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
          <p className="text-xs font-medium text-gray-600">Closed</p>
          <p className="text-2xl font-bold font-serif text-gray-700 mt-1">{closedCount}</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#4E6558] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, phone, topic, or close reason..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#FAF8F5] border border-[#063A23]/10 focus:border-[#C69214] rounded-xl text-xs text-[#063A23] outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {["All", "New", "Contacted", "Completed", "Closed"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                statusFilter === status
                  ? "bg-[#063A23] text-white shadow-xs"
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
        <div className="text-center py-16 bg-white rounded-2xl border border-[#063A23]/10 space-y-3 p-8">
          <MessageSquare className="w-10 h-10 text-[#C69214]/50 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-[#063A23]">No Enquiries Found</h3>
          <p className="text-xs text-[#4E6558] max-w-md mx-auto">
            {searchTerm || statusFilter !== "All"
              ? "No inquiries matched your filter. Try adjusting your search term."
              : "When customers submit questions from the Contact Us page or you add manual leads, they will appear here."}
          </p>
          <button
            onClick={() => setShowManualLeadModal(true)}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-md cursor-pointer mt-2"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Manual Lead</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((enquiry) => {
            const cleanPhone = (enquiry.phone || "").replace(/\D/g, "");
            const isNew = enquiry.status === "New";
            const isClosed = enquiry.status === "Closed" || enquiry.status === "Cancelled";

            return (
              <div
                key={enquiry._id || enquiry.id}
                className={`bg-white rounded-2xl border p-5 transition-all shadow-xs space-y-3.5 ${
                  isNew
                    ? "border-amber-400/80 bg-amber-50/20"
                    : isClosed
                    ? "border-gray-300 bg-gray-50/40 opacity-95"
                    : "border-[#063A23]/10 hover:border-[#C69214]/40"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-[#063A23]/10">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif font-bold text-sm border ${
                        isClosed
                          ? "bg-gray-100 text-gray-600 border-gray-300"
                          : "bg-[#FAF8F5] border-[#063A23]/10 text-[#063A23]"
                      }`}
                    >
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
                        {isClosed && (
                          <span className="text-[10px] bg-gray-200 text-gray-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Closed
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
                      value={
                        enquiry.status === "Cancelled" || enquiry.status === "Closed"
                          ? "Closed"
                          : enquiry.status || "New"
                      }
                      onChange={(e) => handleStatusChange(enquiry, e.target.value)}
                      className={`text-xs font-semibold px-2.5 py-1.5 rounded-xl border outline-none cursor-pointer ${
                        enquiry.status === "Completed" || enquiry.status === "Solved"
                          ? "bg-green-50 text-green-800 border-green-200"
                          : enquiry.status === "Contacted"
                          ? "bg-blue-50 text-blue-800 border-blue-200"
                          : isClosed
                          ? "bg-gray-100 text-gray-700 border-gray-300 font-bold"
                          : "bg-amber-50 text-amber-800 border-amber-300"
                      }`}
                    >
                      <option value="New">🟡 New</option>
                      <option value="Contacted">🔵 Contacted</option>
                      <option value="Completed">🟢 Completed / Solved</option>
                      <option value="Closed">⚪ Closed</option>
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

                {/* Reason of Close Banner if Closed */}
                {isClosed && (
                  <div className="bg-[#FAF8F5] border border-gray-300/80 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                    <div className="flex items-start sm:items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gray-500 shrink-0 mt-1 sm:mt-0" />
                      <div>
                        <span className="font-bold text-[#063A23]">Reason of Close:</span>{" "}
                        <span className="text-gray-700 font-medium italic">
                          {enquiry.closeReason || "No specific reason recorded"}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setClosingEnquiry(enquiry);
                        setSelectedReason(
                          enquiry.closeReason && PRESET_CLOSE_REASONS.includes(enquiry.closeReason)
                            ? enquiry.closeReason
                            : "Other / Custom Reason"
                        );
                        setCustomReason(enquiry.closeReason || "");
                      }}
                      className="text-[11px] font-bold text-[#8B6407] hover:text-[#C69214] underline underline-offset-2 cursor-pointer shrink-0 self-end sm:self-auto"
                    >
                      Edit Reason
                    </button>
                  </div>
                )}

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
                          `Hello ${enquiry.customerName}, this is Sodagar Farms regarding "${enquiry.subject || "your enquiry"}". How can we assist you?`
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

      {/* ======================================================== */}
      {/* ADD MANUAL LEAD / ENQUIRY MODAL                          */}
      {/* ======================================================== */}
      {showManualLeadModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FAF8F5] rounded-3xl border border-[#063A23]/20 shadow-2xl max-w-lg w-full p-6 sm:p-7 space-y-4 text-[#063A23] relative">
            {/* Close Button */}
            <button
              onClick={() => setShowManualLeadModal(false)}
              className="absolute top-5 right-5 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-gray-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#146338]/10 text-[#146338] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3 text-[#C69214]" />
                <span>Manual Intake</span>
              </div>
              <h3 className="font-serif font-bold text-xl text-[#063A23]">
                Add Customer Lead / Enquiry Manually
              </h3>
              <p className="text-xs text-[#4E6558] mt-1">
                Log a customer lead or inquiry received via direct phone call, WhatsApp, in-person, or exhibition.
              </p>
            </div>

            <form onSubmit={handleManualLeadSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Verma"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs text-[#063A23]"
                  />
                </div>

                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs text-[#063A23] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">
                    Email Address <span className="font-normal text-[#4E6558]">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. ramesh@example.com"
                    value={manualEmail}
                    onChange={(e) => setManualEmail(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs text-[#063A23]"
                  />
                </div>

                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">
                    Channel / Source
                  </label>
                  <select
                    value={manualSource}
                    onChange={(e) => setManualSource(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl px-3 py-2.5 outline-none shadow-2xs text-[#063A23] cursor-pointer"
                  >
                    <option value="Direct Phone Call">Direct Phone Call</option>
                    <option value="WhatsApp Message">WhatsApp Message</option>
                    <option value="Exhibition / Event">Exhibition / Event</option>
                    <option value="Direct Email">Direct Email</option>
                    <option value="Manual Admin Intake">Manual Admin Intake</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">
                    Inquiry Topic / Subject
                  </label>
                  <select
                    value={manualSubject}
                    onChange={(e) => setManualSubject(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl px-3 py-2.5 outline-none shadow-2xs text-[#063A23] cursor-pointer"
                  >
                    <option value="Order Inquiry">Order Inquiry &amp; Delivery</option>
                    <option value="Direct Phone Call Inquiry">Direct Phone Call Inquiry</option>
                    <option value="Bulk & Corporate Gifting">Bulk &amp; Corporate Gifting</option>
                    <option value="Product Purity & Testing">Product Purity &amp; Testing</option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">
                    Initial Status
                  </label>
                  <select
                    value={manualStatus}
                    onChange={(e) => setManualStatus(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl px-3 py-2.5 outline-none shadow-2xs text-[#063A23] cursor-pointer font-medium"
                  >
                    <option value="New">🟡 New (Needs Response)</option>
                    <option value="Contacted">🔵 Contacted (In Discussion)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">
                  Customer Message / Request Details
                </label>
                <textarea
                  rows={3}
                  value={manualMessage}
                  onChange={(e) => setManualMessage(e.target.value)}
                  placeholder="Details of inquiry or customer requirements (e.g. interested in 5kg Sheesham honey, wants dispatch to Gurgaon)..."
                  className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl p-3 outline-none resize-none shadow-2xs text-[#063A23]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#063A23]/10">
                <button
                  type="button"
                  onClick={() => setShowManualLeadModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#4E6558] hover:text-[#063A23] bg-white border border-[#063A23]/15 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingManualLead}
                  className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer active:scale-95 transition-all disabled:opacity-50"
                >
                  {savingManualLead ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Save Lead</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* REASON OF CLOSE MODAL DIALOG                             */}
      {/* ======================================================== */}
      {closingEnquiry && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FAF8F5] rounded-3xl border border-[#063A23]/20 shadow-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 text-[#063A23] relative">
            {/* Close Modal X Button */}
            <button
              onClick={() => setClosingEnquiry(null)}
              className="absolute top-5 right-5 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-gray-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-200/80 text-gray-700 text-[11px] font-bold uppercase tracking-wider mb-2">
                <Lock className="w-3 h-3" />
                <span>Closing Enquiry</span>
              </div>
              <h3 className="font-serif font-bold text-xl text-[#063A23]">
                Add Reason of Close
              </h3>
              <p className="text-xs text-[#4E6558] mt-1">
                Please record the reason why this customer enquiry for{" "}
                <strong className="text-[#063A23]">{closingEnquiry.customerName}</strong> is
                being marked as closed.
              </p>
            </div>

            {/* Customer Details Pill */}
            <div className="bg-white p-3 rounded-xl border border-[#063A23]/10 text-xs flex items-center justify-between gap-3">
              <div>
                <span className="font-semibold block text-[#063A23]">
                  {closingEnquiry.customerName}
                </span>
                <span className="text-[11px] text-[#4E6558]">
                  {closingEnquiry.subject || "Customer Question"}
                </span>
              </div>
              <span className="font-mono text-[11px] bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#063A23]/10 text-[#063A23]">
                {closingEnquiry.phone || "No phone"}
              </span>
            </div>

            {/* Preset Reasons Chips */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#063A23]">
                Select Close Reason:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {PRESET_CLOSE_REASONS.map((reason) => {
                  const isSelected = selectedReason === reason;
                  return (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setSelectedReason(reason)}
                      className={`text-left p-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "bg-[#063A23] text-white border-[#063A23] shadow-xs"
                          : "bg-white text-[#063A23] border-[#063A23]/15 hover:border-[#C69214]"
                      }`}
                    >
                      <span className="truncate pr-1">{reason}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-[#F5D77F]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Notes / Explanation Textarea */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#063A23]">
                Additional Details / Resolution Notes{" "}
                <span className="text-[#4E6558] font-normal">
                  {selectedReason === "Other / Custom Reason" ? "(Required)" : "(Optional)"}
                </span>
              </label>
              <textarea
                rows={3}
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="e.g. Spoke to customer on phone, resolved delivery inquiry directly..."
                className="w-full bg-white border border-[#063A23]/20 focus:border-[#C69214] rounded-xl p-3 text-xs text-[#063A23] outline-none resize-none shadow-2xs"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#063A23]/10">
              <button
                type="button"
                onClick={() => setClosingEnquiry(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#4E6558] hover:text-[#063A23] bg-white border border-[#063A23]/15 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Keep Open
              </button>
              <button
                type="button"
                onClick={handleConfirmClose}
                className="px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#063A23] hover:bg-[#0A4D2E] text-white transition-all shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 text-[#F5D77F]" />
                <span>Confirm &amp; Close</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
