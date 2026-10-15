"use client";

import React from "react";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  ShoppingBag,
  Users,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Globe,
  Smartphone,
  PhoneCall,
  Calendar,
} from "lucide-react";

export default function AnalyticsView({ leads = [], products = [] }) {
  const totalLeads = leads.length;
  const completedLeads = leads.filter((l) => l.status === "Completed").length;
  const contactedLeads = leads.filter((l) => l.status === "Contacted").length;
  const newLeads = leads.filter((l) => l.status === "New").length;
  const totalValue = leads.reduce((acc, l) => acc + (Number(l.price) || 0), 0);
  const realizedRevenue = leads
    .filter((l) => l.status === "Completed")
    .reduce((acc, l) => acc + (Number(l.price) || 0), 0);
  const aov = totalLeads > 0 ? Math.round(totalValue / totalLeads) : 0;
  const closeRate = totalLeads > 0 ? Math.round((completedLeads / totalLeads) * 100) : 0;

  // Breakdown by products
  const productStats = {};
  leads.forEach((l) => {
    const name = l.productName || "Other";
    if (!productStats[name]) {
      productStats[name] = { count: 0, revenue: 0 };
    }
    productStats[name].count += 1;
    productStats[name].revenue += Number(l.price) || 0;
  });

  const channels = [
    { name: "Direct WhatsApp Inquiries", percentage: 58, icon: Smartphone, color: "bg-[#25D366]" },
    { name: "Storefront Cart & Order Requests", percentage: 32, icon: ShoppingBag, color: "bg-[#C69214]" },
    { name: "Direct Phone Inbound", percentage: 10, icon: PhoneCall, color: "bg-[#063A23]" },
  ];

  const regions = [
    { region: "Delhi NCR", count: "38%", status: "High Demand" },
    { region: "Mumbai & Pune", count: "24%", status: "Growing" },
    { region: "Punjab & Chandigarh", count: "18%", status: "Core Apiary Zone" },
    { region: "Bangalore & South Metro", count: "14%", status: "Steady" },
    { region: "Rest of India", count: "6%", status: "Express Courier" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Sales Intelligence &amp; Analytics
            </h2>
            <span className="text-xs bg-[#146338]/10 text-[#146338] font-bold px-2.5 py-0.5 rounded-full border border-[#146338]/20">
              Live Metrics
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Customer acquisition, revenue realization, and honey product demand trends
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#4E6558] bg-[#FAF8F5] px-3 py-1.5 rounded-xl border border-[#063A23]/10">
          <Calendar className="w-4 h-4 text-[#C69214]" />
          <span>Nomad Flow Season 2026</span>
        </div>
      </div>

      {/* Main KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">Realized Revenue</span>
          <span className="text-2xl font-serif font-bold text-[#146338] block mt-1">
            ₹{realizedRevenue.toLocaleString("en-IN")}
          </span>
          <span className="text-[11px] text-[#146338] block mt-0.5">
            {completedLeads} completed orders
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">Total Inquiry Pipeline</span>
          <span className="text-2xl font-serif font-bold text-[#063A23] block mt-1">
            ₹{totalValue.toLocaleString("en-IN")}
          </span>
          <span className="text-[11px] text-[#4E6558] block mt-0.5">
            Across {totalLeads} total inquiries
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">Conversion Close Rate</span>
          <span className="text-2xl font-serif font-bold text-[#C69214] block mt-1">
            {closeRate}%
          </span>
          <span className="text-[11px] text-[#8B6407] block mt-0.5">Lead to dispatch</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">Average Order Value (AOV)</span>
          <span className="text-2xl font-serif font-bold text-[#063A23] block mt-1">
            ₹{aov.toLocaleString("en-IN")}
          </span>
          <span className="text-[11px] text-[#4E6558] block mt-0.5">Per order request</span>
        </div>
      </div>

      {/* Product Revenue Share & Channels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product Sales Share */}
        <div className="bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-[#063A23]/10 pb-3">
            <div>
              <h3 className="font-serif font-bold text-base text-[#063A23]">
                Revenue Contribution by Variety
              </h3>
              <p className="text-[11px] text-[#4E6558]">Honey sales breakdown</p>
            </div>
            <TrendingUp className="w-4 h-4 text-[#146338]" />
          </div>

          <div className="space-y-4">
            {Object.keys(productStats).length === 0 ? (
              <p className="text-xs text-[#4E6558] py-8 text-center">
                Awaiting order requests to populate revenue distribution.
              </p>
            ) : (
              Object.entries(productStats)
                .sort((a, b) => b[1].revenue - a[1].revenue)
                .map(([name, data]) => {
                  const share =
                    totalValue > 0 ? Math.round((data.revenue / totalValue) * 100) : 0;
                  return (
                    <div key={name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#063A23] truncate max-w-[200px]">
                          {name}
                        </span>
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="font-bold text-[#063A23]">
                            ₹{data.revenue.toLocaleString("en-IN")}
                          </span>
                          <span className="text-[#4E6558]">({share}%)</span>
                        </div>
                      </div>
                      <div className="w-full bg-[#FAF8F5] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#063A23] to-[#146338] h-full rounded-full"
                          style={{ width: `${share}%` }}
                        />
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>

        {/* Lead Source Channels */}
        <div className="bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-[#063A23]/10 pb-3">
            <div>
              <h3 className="font-serif font-bold text-base text-[#063A23]">
                Customer Lead Acquisition Channels
              </h3>
              <p className="text-[11px] text-[#4E6558]">Where customers discover and reach out</p>
            </div>
            <Globe className="w-4 h-4 text-[#C69214]" />
          </div>

          <div className="space-y-4">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <div key={ch.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-[#063A23] font-semibold">
                      <Icon className="w-3.5 h-3.5 text-[#C69214]" />
                      <span>{ch.name}</span>
                    </span>
                    <span className="font-mono font-bold text-[#063A23]">
                      {ch.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-[#FAF8F5] h-2 rounded-full overflow-hidden">
                    <div
                      className={`${ch.color} h-full rounded-full`}
                      style={{ width: `${ch.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Regional Demand Highlights */}
          <div className="pt-4 border-t border-[#063A23]/10">
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#4E6558] block mb-2">
              Top Geographic Delivery Zones
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {regions.slice(0, 4).map((r) => (
                <div key={r.region} className="p-2 rounded-lg bg-[#FAF8F5] border border-[#063A23]/5">
                  <span className="font-semibold text-[#063A23] block">{r.region}</span>
                  <span className="text-[10px] text-[#146338]">{r.count} &bull; {r.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
