"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  Clock,
  CheckCircle2,
  TrendingUp,
  MessageSquare,
  Phone,
  Plus,
  Package,
  ShieldCheck,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  Download,
  AlertCircle,
  Activity,
  Layers,
} from "lucide-react";

export default function DashboardView({
  leads = [],
  products = [],
  onOpenAddLead,
  onOpenAddProduct,
  onUpdateStatus,
  onOpenNotes,
  onExportCsv,
  setActiveTab,
}) {
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === "New").length;
  const contactedLeads = leads.filter((l) => l.status === "Contacted").length;
  const completedLeads = leads.filter((l) => l.status === "Completed").length;
  const totalPipeline = leads.reduce((acc, l) => acc + (Number(l.price) || 0), 0);

  // Conversion rate
  const conversionRate = totalLeads > 0 ? Math.round((completedLeads / totalLeads) * 100) : 0;

  // Honey product demand breakdown from leads
  const productCounts = leads.reduce((acc, l) => {
    const name = l.productName || "Other Honey";
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {});

  const recentLeads = leads.slice(0, 5);

  return (
    <div className="space-y-7 animate-in fade-in duration-300">
      {/* Top Banner / Welcome Bar */}
      <div className="bg-gradient-to-r from-[#063A23] via-[#0A4D2E] to-[#146338] rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C69214]/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#F5D77F]">
              <Sparkles className="w-3.5 h-3.5 text-[#E5B842]" />
              <span>Sodagar Nomad Apiaries &bull; Live Operations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Artisanal Honey Management Hub
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Track customer inquiries, coordinate direct WhatsApp fulfillment, manage organic harvest batches, and monitor single-origin honey catalog status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenAddLead}
              className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Record Order</span>
            </button>
            <button
              onClick={onOpenAddProduct}
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-semibold flex items-center gap-2 cursor-pointer backdrop-blur-md transition-all"
            >
              <Package className="w-4 h-4 text-[#F5D77F]" />
              <span>Add Product</span>
            </button>
            <button
              onClick={onExportCsv}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer backdrop-blur-md transition-all"
              title="Download Leads CSV"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Inquiries */}
        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs flex flex-col justify-between hover:border-[#C69214]/50 transition-colors">
          <div className="flex items-center justify-between text-[#4E6558] text-xs">
            <span className="font-medium">Total Inquiries</span>
            <Users className="w-4 h-4 text-[#C69214]" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-serif font-bold text-[#063A23]">{totalLeads}</span>
            <span className="text-[11px] text-[#4E6558] block mt-1">Customer order requests</span>
          </div>
        </div>

        {/* New / Action Required */}
        <div className="bg-white p-5 rounded-2xl border border-[#C69214]/40 shadow-xs flex flex-col justify-between hover:border-[#C69214] transition-colors">
          <div className="flex items-center justify-between text-[#8B6407] text-xs">
            <span className="font-bold">New &bull; Pending Call</span>
            <Clock className="w-4 h-4 text-[#C69214]" />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-serif font-bold text-[#C69214]">{newLeads}</span>
              {newLeads > 0 && (
                <span className="text-[10px] bg-[#FAF3DE] text-[#8B6407] px-2 py-0.5 rounded-full font-bold">
                  Action
                </span>
              )}
            </div>
            <span className="text-[11px] text-[#8B6407] block mt-1">Awaiting confirmation</span>
          </div>
        </div>

        {/* Contacted */}
        <div className="bg-white p-5 rounded-2xl border border-blue-200 shadow-xs flex flex-col justify-between hover:border-blue-400 transition-colors">
          <div className="flex items-center justify-between text-blue-700 text-xs">
            <span className="font-bold">In Discussion</span>
            <MessageSquare className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-serif font-bold text-blue-700">{contactedLeads}</span>
            <span className="text-[11px] text-blue-600 block mt-1">WhatsApp / Call active</span>
          </div>
        </div>

        {/* Completed Dispatches */}
        <div className="bg-white p-5 rounded-2xl border border-[#146338]/30 shadow-xs flex flex-col justify-between hover:border-[#146338] transition-colors">
          <div className="flex items-center justify-between text-[#146338] text-xs">
            <span className="font-bold">Fulfilled Orders</span>
            <CheckCircle2 className="w-4 h-4 text-[#146338]" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-serif font-bold text-[#146338]">{completedLeads}</span>
            <span className="text-[11px] text-[#146338] block mt-1">Dispatched to customer</span>
          </div>
        </div>

        {/* Pipeline Value */}
        <div className="col-span-2 lg:col-span-1 bg-[#FAF8F5] p-5 rounded-2xl border border-[#063A23]/15 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#063A23] text-xs">
            <span className="font-bold">Gross Pipeline</span>
            <TrendingUp className="w-4 h-4 text-[#146338]" />
          </div>
          <div className="mt-4">
            <span className="text-2xl font-serif font-bold text-[#063A23]">
              ₹{totalPipeline.toLocaleString("en-IN")}
            </span>
            <span className="text-[11px] text-[#4E6558] block mt-1">Total inquiries value</span>
          </div>
        </div>
      </div>

      {/* Two-Column Mid Section: Funnel & Honey Varieties */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Conversion Funnel & Apiary Quick Status */}
        <div className="bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-[#063A23]/10 pb-4">
            <div>
              <h3 className="font-serif font-bold text-base text-[#063A23]">
                Order Conversion Health
              </h3>
              <p className="text-[11px] text-[#4E6558]">Inquiry to fulfillment performance</p>
            </div>
            <div className="text-right">
              <span className="text-xl font-serif font-bold text-[#146338]">
                {conversionRate}%
              </span>
              <span className="text-[10px] text-[#4E6558] block">Close Rate</span>
            </div>
          </div>

          {/* Funnel Progress Bars */}
          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="font-semibold text-[#063A23]">Received Inquiries</span>
                <span className="text-[#4E6558] font-mono">{totalLeads}</span>
              </div>
              <div className="w-full bg-[#FAF8F5] h-2 rounded-full overflow-hidden">
                <div className="bg-[#063A23] h-full rounded-full w-full" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="font-semibold text-blue-700">Contacted / Quoted</span>
                <span className="text-[#4E6558] font-mono">
                  {contactedLeads + completedLeads} (
                  {totalLeads > 0
                    ? Math.round(((contactedLeads + completedLeads) / totalLeads) * 100)
                    : 0}
                  %)
                </span>
              </div>
              <div className="w-full bg-[#FAF8F5] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      totalLeads > 0
                        ? ((contactedLeads + completedLeads) / totalLeads) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="font-semibold text-[#146338]">Completed Deliveries</span>
                <span className="text-[#4E6558] font-mono">
                  {completedLeads} ({conversionRate}%)
                </span>
              </div>
              <div className="w-full bg-[#FAF8F5] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#146338] h-full rounded-full transition-all duration-500"
                  style={{ width: `${conversionRate}%` }}
                />
              </div>
            </div>
          </div>

          {/* Apiary Quality Metrics Pill */}
          <div className="bg-[#FAF8F5] rounded-xl p-4 border border-[#063A23]/10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#063A23]">
              <ShieldCheck className="w-4 h-4 text-[#146338]" />
              <span>Certified Harvest Quality</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-[#4E6558]">
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#C69214]">Purity Index</span>
                <span className="font-bold text-[#063A23]">99.8% NMR Tested</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#C69214]">Moisture Range</span>
                <span className="font-bold text-[#063A23]">&lt; 17.5% Raw</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle/Right: Honey Demand Distribution & Catalog Quick View */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-[#063A23]/10 pb-4">
            <div>
              <h3 className="font-serif font-bold text-base text-[#063A23]">
                Honey Variety Demand Share
              </h3>
              <p className="text-[11px] text-[#4E6558]">Customer inquiries by botanical origin</p>
            </div>
            <button
              onClick={() => setActiveTab("products")}
              className="text-xs font-bold text-[#063A23] hover:text-[#C69214] flex items-center gap-1 cursor-pointer"
            >
              <span>Manage Products</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Variety Bars */}
          <div className="space-y-4">
            {Object.keys(productCounts).length === 0 ? (
              <p className="text-xs text-[#4E6558] py-8 text-center">
                No orders recorded yet. As orders are submitted, variety demand will appear here.
              </p>
            ) : (
              Object.entries(productCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([prodName, count]) => {
                  const percent = Math.round((count / totalLeads) * 100);
                  return (
                    <div key={prodName} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#063A23] truncate max-w-xs">
                          {prodName}
                        </span>
                        <div className="flex items-center gap-2 font-mono text-[11px] text-[#4E6558]">
                          <span>{count} orders</span>
                          <span className="font-bold text-[#063A23]">{percent}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-[#FAF8F5] h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#C69214] to-[#E5B842] h-full rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })
            )}
          </div>

          {/* Quick stats footer */}
          <div className="pt-4 border-t border-[#063A23]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4E6558]">
            <span className="flex items-center gap-1.5">
              <Package className="w-4 h-4 text-[#C69214]" />
              <strong>{products.length}</strong> active honey products in catalog
            </span>
            <button
              onClick={onOpenAddLead}
              className="font-bold text-[#063A23] hover:text-[#C69214] underline underline-offset-4 cursor-pointer"
            >
              + Record inquiry for any variety
            </button>
          </div>
        </div>
      </div>

      {/* Recent Inquiries Table Preview */}
      <div className="bg-white rounded-2xl border border-[#063A23]/10 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-[#063A23]/10 flex items-center justify-between">
          <div>
            <h3 className="font-serif font-bold text-base text-[#063A23]">
              Recent Customer Order Inquiries
            </h3>
            <p className="text-[11px] text-[#4E6558]">Latest customer leads received from storefront</p>
          </div>
          <button
            onClick={() => setActiveTab("orderrequest")}
            className="btn-gold px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
          >
            <span>View All ({totalLeads})</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentLeads.length === 0 ? (
          <div className="p-12 text-center text-[#4E6558] space-y-3">
            <p className="text-xs">No inquiries recorded yet.</p>
            <button
              onClick={onOpenAddLead}
              className="btn-gold px-4 py-2 rounded-xl text-xs font-bold"
            >
              Record First Lead
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] border-b border-[#063A23]/10 text-[#4E6558] font-semibold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-5">Customer</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Honey Requested</th>
                  <th className="py-3 px-4">Value</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Quick Connect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063A23]/10">
                {recentLeads.map((lead) => {
                  const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, "") : "";
                  const whatsappMsg = `Hi ${lead.customerName}, this is Sodagar Farms regarding your request for ${lead.productName} (${lead.variantWeight || "500g"}). How can we assist with your delivery?`;

                  return (
                    <tr key={lead._id} className="hover:bg-[#FAF8F5]/80 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-[#063A23]">
                        {lead.customerName}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#4E6558]">
                        {lead.phone}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-medium text-[#063A23] block">{lead.productName}</span>
                        <span className="text-[10px] text-[#4E6558]">{lead.variantWeight || "500g"}</span>
                      </td>
                      <td className="py-3.5 px-4 font-bold font-serif text-[#063A23]">
                        ₹{lead.price || 0}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            lead.status === "New"
                              ? "bg-[#FAF3DE] text-[#8B6407]"
                              : lead.status === "Contacted"
                              ? "bg-blue-50 text-blue-700"
                              : lead.status === "Completed"
                              ? "bg-[#146338]/10 text-[#146338]"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(whatsappMsg)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#146338] text-[10px] font-bold"
                          >
                            <MessageSquare className="w-3 h-3 text-[#25D366]" />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={`tel:${lead.phone}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-[#063A23] text-[10px] font-medium"
                          >
                            <Phone className="w-3 h-3 text-[#146338]" />
                          </a>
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
