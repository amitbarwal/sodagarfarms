"use client";

import React, { useState } from "react";
import {
  Users,
  Search,
  Phone,
  MessageSquare,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Calendar,
  Clock,
  TrendingUp,
} from "lucide-react";

export default function CustomersView({
  leads = [],
  onOpenAddLead,
  onSelectCustomer,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  // Aggregate leads by phone number to create customer profiles
  const customerMap = {};
  leads.forEach((lead) => {
    const rawPhone = lead.phone || "Unknown";
    const cleanPhone = rawPhone.replace(/[^0-9]/g, "");
    const key = cleanPhone || rawPhone;

    if (!customerMap[key]) {
      customerMap[key] = {
        key,
        customerName: lead.customerName || "Customer",
        phone: rawPhone,
        cleanPhone,
        leads: [],
        totalValue: 0,
        latestStatus: lead.status,
        latestDate: lead.createdAt,
      };
    }

    customerMap[key].leads.push(lead);
    customerMap[key].totalValue += Number(lead.price) || 0;

    // keep latest status
    if (new Date(lead.createdAt) > new Date(customerMap[key].latestDate)) {
      customerMap[key].latestDate = lead.createdAt;
      customerMap[key].latestStatus = lead.status;
    }
  });

  const customers = Object.values(customerMap);

  const filteredCustomers = customers.filter((c) => {
    const term = searchTerm.toLowerCase();
    return (
      c.customerName.toLowerCase().includes(term) ||
      c.phone.includes(term)
    );
  });

  const repeatCustomersCount = customers.filter((c) => c.leads.length > 1).length;
  const avgValue =
    customers.length > 0
      ? Math.round(
          customers.reduce((acc, c) => acc + c.totalValue, 0) / customers.length
        )
      : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Customers Directory &amp; CRM
            </h2>
            <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded-full">
              {customers.length} Profiles
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Aggregated buyers and inquiries with order frequency and lifetime value
          </p>
        </div>

        <button
          onClick={onOpenAddLead}
          className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md cursor-pointer"
        >
          <Users className="w-4 h-4" />
          <span>New Customer Lead</span>
        </button>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] font-medium block">Total Unique Buyers</span>
          <span className="text-2xl font-serif font-bold text-[#063A23] block mt-1">
            {customers.length}
          </span>
          <span className="text-[11px] text-[#4E6558] block mt-0.5">Direct farm contacts</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] font-medium block">Repeat Inquirers</span>
          <span className="text-2xl font-serif font-bold text-[#146338] block mt-1">
            {repeatCustomersCount}
          </span>
          <span className="text-[11px] text-[#146338] block mt-0.5">
            {customers.length > 0 ? Math.round((repeatCustomersCount / customers.length) * 100) : 0}% loyalty rate
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] font-medium block">Avg Order Value (AOV)</span>
          <span className="text-2xl font-serif font-bold text-[#C69214] block mt-1">
            ₹{avgValue.toLocaleString("en-IN")}
          </span>
          <span className="text-[11px] text-[#8B6407] block mt-0.5">Per client inquiry</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-xs flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-[#4E6558] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search customers by name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#063A23] outline-none"
          />
        </div>
      </div>

      {/* Customer Directory Table */}
      <div className="bg-white rounded-2xl border border-[#063A23]/10 shadow-xs overflow-hidden">
        {filteredCustomers.length === 0 ? (
          <div className="py-16 text-center space-y-3 text-[#4E6558]">
            <Users className="w-10 h-10 mx-auto text-[#4E6558]/50" />
            <p className="text-xs">No customer profiles match your search.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] border-b border-[#063A23]/10 text-[#4E6558] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="py-3.5 px-5">Customer Profile</th>
                  <th className="py-3.5 px-4">Contact Phone</th>
                  <th className="py-3.5 px-4">Total Inquiries</th>
                  <th className="py-3.5 px-4">Lifetime Pipeline</th>
                  <th className="py-3.5 px-4">Latest Status</th>
                  <th className="py-3.5 px-4 text-right">Quick Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063A23]/10">
                {filteredCustomers.map((cust) => {
                  const latestProduct = cust.leads[0]?.productName || "Honey";
                  const whatsappMsg = `Hi ${cust.customerName}, this is Sodagar Farms following up on your honey inquiry. May we provide you with any assistance?`;

                  return (
                    <tr
                      key={cust.key}
                      onClick={() => onSelectCustomer && onSelectCustomer(cust)}
                      className="hover:bg-[#FAF8F5]/80 transition-colors cursor-pointer"
                    >
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#063A23] to-[#0A4D2E] text-[#F5D77F] font-serif font-bold text-sm flex items-center justify-center shrink-0">
                            {cust.customerName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-[#063A23]">
                              {cust.customerName}
                            </h4>
                            <span className="text-[10px] text-[#4E6558] block mt-0.5">
                              Prefers: {latestProduct}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 font-mono text-[#063A23] font-medium">
                        {cust.phone}
                      </td>

                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#FAF8F5] border border-[#063A23]/10 text-xs font-semibold text-[#063A23]">
                          <ShoppingBag className="w-3 h-3 text-[#C69214]" />
                          <span>{cust.leads.length} {cust.leads.length === 1 ? "order" : "orders"}</span>
                        </span>
                      </td>

                      <td className="py-4 px-4 font-bold font-serif text-sm text-[#063A23]">
                        ₹{cust.totalValue.toLocaleString("en-IN")}
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            cust.latestStatus === "New"
                              ? "bg-[#FAF3DE] text-[#8B6407]"
                              : cust.latestStatus === "Contacted"
                              ? "bg-blue-50 text-blue-700"
                              : cust.latestStatus === "Completed"
                              ? "bg-[#146338]/10 text-[#146338]"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {cust.latestStatus}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={`https://wa.me/91${cust.cleanPhone}?text=${encodeURIComponent(whatsappMsg)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#146338] text-[10px] font-bold"
                          >
                            <MessageSquare className="w-3 h-3 text-[#25D366]" />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={`tel:${cust.phone}`}
                            className="p-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-[#063A23]"
                            title="Call Customer"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#146338]" />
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
