"use client";

import React, { useState } from "react";
import {
  Users,
  Search,
  Filter,
  RefreshCw,
  Plus,
  Phone,
  MessageSquare,
  FileText,
  Trash2,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";

export default function LeadsView({
  leads = [],
  loading = false,
  onRefresh,
  onUpdateStatus,
  onOpenNotes,
  onDeleteLead,
  onOpenAddLead,
  onExportCsv,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Filter specifically for product order requests
  const orderLeads = leads.filter(
    (l) => l.type !== "enquiry" && (!l.source || !l.source.includes("Contact"))
  );

  const filteredLeads = orderLeads.filter((lead) => {
    const matchesStatus = statusFilter === "All" || lead.status === statusFilter;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      lead.customerName?.toLowerCase().includes(term) ||
      lead.phone?.includes(term) ||
      lead.productName?.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  const statusCounts = {
    All: orderLeads.length,
    New: orderLeads.filter((l) => l.status === "New").length,
    Contacted: orderLeads.filter((l) => l.status === "Contacted").length,
    Completed: orderLeads.filter((l) => l.status === "Completed").length,
    Cancelled: orderLeads.filter((l) => l.status === "Cancelled").length,
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header & Quick Action Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Customer Order Requests &amp; Leads
            </h2>
            <span className="text-xs bg-[#C69214]/15 text-[#8B6407] font-bold px-2.5 py-0.5 rounded-full border border-[#C69214]/25">
              {leads.length} Total
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Incoming customer inquiries via storefront order requests and direct communication
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={onExportCsv}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#063A23]/15 text-[#063A23] hover:border-[#C69214] text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onOpenAddLead}
            className="flex-1 sm:flex-initial btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Record Lead</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-xs">
        {/* Status Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {["All", "New", "Contacted", "Completed", "Cancelled"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5 ${
                statusFilter === st
                  ? "bg-[#063A23] text-white shadow-xs"
                  : "bg-[#FAF8F5] text-[#4E6558] hover:text-[#063A23] hover:bg-gray-100"
              }`}
            >
              <span>{st}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  statusFilter === st
                    ? "bg-[#C69214] text-[#063A23]"
                    : "bg-white text-[#4E6558] border border-[#063A23]/10"
                }`}
              >
                {statusCounts[st] || 0}
              </span>
            </button>
          ))}
        </div>

        {/* Search & Refresh */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-[#4E6558] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by customer, phone, honey..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#063A23] outline-none"
            />
          </div>

          <button
            onClick={onRefresh}
            className="p-2 rounded-xl text-[#4E6558] hover:text-[#063A23] bg-[#FAF8F5] hover:bg-gray-100 border border-[#063A23]/10 cursor-pointer transition-colors"
            title="Refresh Leads"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-[#C69214]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main Leads Table */}
      <div className="bg-white rounded-2xl border border-[#063A23]/10 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-20 text-center space-y-3 text-[#4E6558]">
            <RefreshCw className="w-8 h-8 mx-auto animate-spin text-[#C69214]" />
            <p className="text-xs">Loading customer inquiries...</p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="py-16 text-center space-y-3 text-[#4E6558] px-4">
            <div className="w-14 h-14 rounded-full bg-[#FAF8F5] border border-[#063A23]/10 flex items-center justify-center mx-auto text-2xl">
              🍯
            </div>
            <h3 className="font-serif font-bold text-lg text-[#063A23]">
              No Matching Inquiries Found
            </h3>
            <p className="text-xs max-w-sm mx-auto">
              {searchTerm || statusFilter !== "All"
                ? "Try clearing your search query or changing the status filter tab."
                : "No inquiries recorded in system yet."}
            </p>
            <button
              onClick={onOpenAddLead}
              className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Record New Lead</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] border-b border-[#063A23]/10 text-[#4E6558] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="py-3.5 px-5">Customer Profile</th>
                  <th className="py-3.5 px-4">Direct Contact</th>
                  <th className="py-3.5 px-4">Honey Requested</th>
                  <th className="py-3.5 px-4">Size &amp; Price</th>
                  <th className="py-3.5 px-4">Date Received</th>
                  <th className="py-3.5 px-4">Order Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063A23]/10">
                {filteredLeads.map((lead) => {
                  const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, "") : "";
                  const formattedPhone =
                    cleanPhone.length === 10 ? `+91 ${cleanPhone}` : lead.phone;
                  const whatsappMsg = `Hi ${lead.customerName}, this is Sodagar Farms regarding your order request for ${lead.productName} (${lead.variantWeight || "500g"}). How can we assist with your delivery?`;

                  return (
                    <tr key={lead._id} className="hover:bg-[#FAF8F5]/80 transition-colors">
                      {/* Customer Info */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#063A23]/15 text-[#063A23] font-serif font-bold text-sm flex items-center justify-center shrink-0">
                            {lead.customerName?.charAt(0)?.toUpperCase() || "C"}
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-[#063A23]">
                              {lead.customerName}
                            </h4>
                            {lead.notes && (
                              <p className="text-[11px] text-[#8B6407] line-clamp-1 italic mt-0.5 max-w-xs">
                                &ldquo;{lead.notes}&rdquo;
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Contact Phone & Actions */}
                      <td className="py-4 px-4">
                        <div className="space-y-1.5">
                          <span className="font-mono text-[#063A23] font-medium block">
                            {formattedPhone}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <a
                              href={`tel:${lead.phone}`}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gray-100 hover:bg-gray-200 text-[#063A23] text-[10px] font-semibold transition-colors"
                              title="Direct Phone Call"
                            >
                              <Phone className="w-3 h-3 text-[#146338]" />
                              <span>Call</span>
                            </a>
                            <a
                              href={`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(whatsappMsg)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#146338] text-[10px] font-bold transition-colors"
                              title="Chat on WhatsApp"
                            >
                              <MessageSquare className="w-3 h-3 text-[#25D366]" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </td>

                      {/* Honey Product Requested */}
                      <td className="py-4 px-4">
                        <span className="font-serif font-bold text-[#063A23] text-sm block">
                          {lead.productName}
                        </span>
                        <span className="text-[10px] text-[#4E6558] block mt-0.5">
                          Single-Origin Harvest
                        </span>
                      </td>

                      {/* Variant Weight & Quoted Price */}
                      <td className="py-4 px-4">
                        <span className="inline-block bg-[#FAF8F5] border border-[#063A23]/10 px-2.5 py-0.5 rounded-lg text-xs font-semibold text-[#063A23]">
                          {lead.variantWeight || "500g"}
                        </span>
                        <span className="font-bold text-sm text-[#063A23] font-serif block mt-1">
                          ₹{lead.price || 0}
                        </span>
                      </td>

                      {/* Timestamp */}
                      <td className="py-4 px-4 text-[#4E6558]">
                        <span className="block font-medium">
                          {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <span className="text-[10px] text-[#4E6558]/70 block">
                          {new Date(lead.createdAt).toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </td>

                      {/* Status Selector */}
                      <td className="py-4 px-4">
                        <select
                          value={lead.status || "New"}
                          onChange={(e) => onUpdateStatus(lead._id, e.target.value)}
                          className={`px-2.5 py-1 rounded-xl text-xs font-bold border outline-none cursor-pointer shadow-2xs ${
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
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onOpenNotes(lead)}
                            className="p-1.5 rounded-lg text-[#4E6558] hover:text-[#063A23] hover:bg-gray-100 cursor-pointer transition-colors"
                            title="Add / View Notes"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteLead(lead._id)}
                            className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 cursor-pointer transition-colors"
                            title="Delete Lead"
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
        )}
      </div>
    </div>
  );
}
