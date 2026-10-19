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
  XCircle,
  ShoppingBag,
  Award,
  Flame,
  IndianRupee,
  HelpCircle,
  Calendar,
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
  // 1. Separate Order Requests and Website Enquiries
  const orderRequests = leads.filter(
    (l) => l.type !== "enquiry" && (!l.source || !l.source.includes("Contact"))
  );
  const enquiries = leads.filter(
    (l) => l.type === "enquiry" || (l.source && l.source.includes("Contact"))
  );

  // 2. Order Requests Insights Breakdown
  const totalOrders = orderRequests.length;
  const newOrders = orderRequests.filter((l) => l.status === "New").length;
  const contactedOrders = orderRequests.filter((l) => l.status === "Contacted").length;
  const completedOrders = orderRequests.filter((l) => l.status === "Completed");
  const completedOrdersCount = completedOrders.length;
  const cancelledOrders = orderRequests.filter((l) => l.status === "Cancelled").length;

  // Total Earnings strictly counted from Completed order status
  const totalEarnings = completedOrders.reduce(
    (acc, l) => acc + (Number(l.price) || 0),
    0
  );

  // 3. Enquiries Insights Breakdown (New, Contacted, Completed, Closed)
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const contactedEnquiries = enquiries.filter((e) => e.status === "Contacted").length;
  const completedEnquiries = enquiries.filter(
    (e) => e.status === "Completed" || e.status === "Solved"
  ).length;
  const closedEnquiries = enquiries.filter(
    (e) => e.status === "Cancelled" || e.status === "Closed"
  ).length;

  // 4. Most Selling Products (Ranked by order count and completed revenue)
  const salesMap = {};
  orderRequests.forEach((order) => {
    const key = (order.productName || "Honey Product").trim();
    if (!salesMap[key]) {
      salesMap[key] = {
        name: key,
        totalOrders: 0,
        completedOrders: 0,
        totalRevenue: 0,
        completedRevenue: 0,
      };
    }
    salesMap[key].totalOrders += 1;
    const price = Number(order.price) || 0;
    salesMap[key].totalRevenue += price;
    if (order.status === "Completed") {
      salesMap[key].completedOrders += 1;
      salesMap[key].completedRevenue += price;
    }
  });

  // Merge with product catalog to get images, categories, and prices
  const productSalesList = products.map((prod) => {
    const salesInfo =
      salesMap[prod.name] ||
      Object.entries(salesMap).find(
        ([k]) => k.toLowerCase() === prod.name?.toLowerCase()
      )?.[1] || {
        name: prod.name,
        totalOrders: 0,
        completedOrders: 0,
        totalRevenue: 0,
        completedRevenue: 0,
      };

    return {
      id: prod._id || prod.id || prod.slug,
      name: prod.name,
      slug: prod.slug,
      image: prod.image || prod.frontImage || "/images/acacia-honey.jpg",
      category: prod.category || "Honey",
      price: prod.variants?.[0]?.price || prod.price || 0,
      totalOrders: salesInfo.totalOrders,
      completedOrders: salesInfo.completedOrders,
      totalRevenue: salesInfo.totalRevenue,
      completedRevenue: salesInfo.completedRevenue,
    };
  });

  // Include any products found in orders that aren't currently in catalog
  Object.keys(salesMap).forEach((name) => {
    const exists = productSalesList.some(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );
    if (!exists) {
      productSalesList.push({
        id: name,
        name: name,
        slug: "",
        image: "/images/acacia-honey.jpg",
        category: "Honey",
        price:
          salesMap[name].totalRevenue / (salesMap[name].totalOrders || 1),
        totalOrders: salesMap[name].totalOrders,
        completedOrders: salesMap[name].completedOrders,
        totalRevenue: salesMap[name].totalRevenue,
        completedRevenue: salesMap[name].completedRevenue,
      });
    }
  });

  // Sort by highest sales (completed orders first, then total orders, then revenue)
  productSalesList.sort((a, b) => {
    if (b.completedOrders !== a.completedOrders) {
      return b.completedOrders - a.completedOrders;
    }
    if (b.totalOrders !== a.totalOrders) {
      return b.totalOrders - a.totalOrders;
    }
    return b.totalRevenue - a.totalRevenue;
  });

  const maxSalesCount = Math.max(
    ...productSalesList.map((p) => p.totalOrders),
    1
  );

  // 5. Combined Recent Stream (Order Requests & Website Enquiries)
  const combinedRecent = leads
    .map((item) => {
      const isEnquiry =
        item.type === "enquiry" ||
        (item.source && item.source.includes("Contact"));

      return {
        id: item._id || item.id,
        raw: item,
        name: item.customerName || "Valued Customer",
        phone: item.phone || "",
        email: item.email || "",
        type: isEnquiry ? "enquiry" : "order",
        typeLabel: isEnquiry ? "Website Enquiry" : "Order Request",
        status: item.status || "New",
        date: item.createdAt,
        details: isEnquiry
          ? (item.status === "Closed" || item.status === "Cancelled") && item.closeReason
            ? `${item.subject || "Enquiry"} • Reason: ${item.closeReason}`
            : item.subject || item.message || "Customer Question / Feedback"
          : `${item.productName || "Honey Product"} • ${
              item.variantWeight || "500g"
            } (₹${item.price || 0})`,
        price: item.price || 0,
      };
    })
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
    .slice(0, 8);

  const formatDate = (dateStr) => {
    if (!dateStr) return "Just now";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Welcome / Operations Header */}
      <div className="bg-gradient-to-r from-[#063A23] via-[#0A4D2E] to-[#146338] rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C69214]/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#F5D77F]">
              <Sparkles className="w-3.5 h-3.5 text-[#E5B842]" />
              <span>Sodagar Nomad Apiaries &bull; Live Operations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Artisanal Honey &amp; Farm Dashboard
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Track customer order requests, fulfill direct WhatsApp dispatches, monitor visitor enquiries, and review best-selling harvest items.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenAddProduct}
              className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Package className="w-4 h-4 text-[#063A23]" />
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

      {/* ======================================================== */}
      {/* SECTION 1: ORDER REQUESTS INSIGHTS (WITH TOTAL EARNINGS) */}
      {/* ======================================================== */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif font-bold text-lg text-[#063A23]">
                Order Requests Insights
              </h3>
              <span className="text-xs bg-[#063A23]/10 text-[#063A23] font-bold px-2.5 py-0.5 rounded-full">
                {totalOrders} Orders
              </span>
            </div>
            <p className="text-xs text-[#4E6558]">
              Status breakdown across customer orders with total earnings counted from completed orders
            </p>
          </div>

          <button
            onClick={() => setActiveTab("orderrequest")}
            className="text-xs font-bold text-[#063A23] hover:text-[#C69214] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>View Orders</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {/* Total Order Requests */}
          <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs hover:border-[#063A23]/30 transition-all">
            <div className="flex items-center justify-between text-[#4E6558] text-xs">
              <span className="font-semibold">Total Requests</span>
              <Users className="w-4 h-4 text-[#063A23]" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#063A23]">
                {totalOrders}
              </span>
              <span className="text-[11px] text-[#4E6558] block mt-0.5">
                All order requests
              </span>
            </div>
          </div>

          {/* New Orders */}
          <div className="bg-white p-4 rounded-2xl border border-amber-300 shadow-2xs hover:border-amber-400 transition-all bg-amber-50/20">
            <div className="flex items-center justify-between text-amber-800 text-xs">
              <span className="font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping inline-block" />
                New
              </span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-3">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-800">
                  {newOrders}
                </span>
                {newOrders > 0 && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded-full font-bold">
                    Action
                  </span>
                )}
              </div>
              <span className="text-[11px] text-amber-700 block mt-0.5">
                Awaiting first call
              </span>
            </div>
          </div>

          {/* Contacted */}
          <div className="bg-white p-4 rounded-2xl border border-blue-200 shadow-2xs hover:border-blue-400 transition-all bg-blue-50/10">
            <div className="flex items-center justify-between text-blue-700 text-xs">
              <span className="font-bold">Contacted</span>
              <MessageSquare className="w-4 h-4 text-blue-600" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-blue-700">
                {contactedOrders}
              </span>
              <span className="text-[11px] text-blue-600 block mt-0.5">
                In WhatsApp / Call
              </span>
            </div>
          </div>

          {/* Completed */}
          <div className="bg-white p-4 rounded-2xl border border-green-300 shadow-2xs hover:border-green-500 transition-all bg-green-50/15">
            <div className="flex items-center justify-between text-green-800 text-xs">
              <span className="font-bold">Completed</span>
              <CheckCircle2 className="w-4 h-4 text-green-700" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-green-800">
                {completedOrdersCount}
              </span>
              <span className="text-[11px] text-green-700 block mt-0.5">
                Fulfilled &amp; delivered
              </span>
            </div>
          </div>

          {/* Cancelled */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs hover:border-gray-400 transition-all bg-gray-50/30">
            <div className="flex items-center justify-between text-gray-600 text-xs">
              <span className="font-bold">Cancelled</span>
              <XCircle className="w-4 h-4 text-gray-500" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-gray-700">
                {cancelledOrders}
              </span>
              <span className="text-[11px] text-gray-500 block mt-0.5">
                Declined or cancelled
              </span>
            </div>
          </div>

          {/* Total Earnings (COUNTED ONLY BY COMPLETED ORDER STATUS) */}
          <div className="col-span-2 sm:col-span-1 bg-gradient-to-br from-[#063A23] to-[#146338] text-white p-4 rounded-2xl shadow-sm border border-[#C69214]/40 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#F5D77F] text-xs">
              <span className="font-bold uppercase tracking-wider text-[10px]">
                Total Earnings
              </span>
              <TrendingUp className="w-4 h-4 text-[#F5D77F]" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                ₹{totalEarnings.toLocaleString("en-IN")}
              </span>
              <span className="text-[10px] text-white/80 block mt-0.5">
                From {completedOrdersCount} completed orders
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* SECTION 2: ENQUIRIES RELATED INSIGHTS                   */}
      {/* ======================================================== */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif font-bold text-lg text-[#063A23]">
                Customer Enquiries Insights
              </h3>
              <span className="text-xs bg-[#C69214]/15 text-[#8B6407] font-bold px-2.5 py-0.5 rounded-full border border-[#C69214]/25">
                {totalEnquiries} Enquiries
              </span>
            </div>
            <p className="text-xs text-[#4E6558]">
              Status breakdown of visitor messages submitted via website contact and enquiry forms
            </p>
          </div>

          <button
            onClick={() => setActiveTab("enquiries")}
            className="text-xs font-bold text-[#063A23] hover:text-[#C69214] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>View Enquiries</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          {/* Total Received Enquiries */}
          <div className="bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs hover:border-[#063A23]/30 transition-all">
            <div className="flex items-center justify-between text-[#4E6558] text-xs">
              <span className="font-semibold">Total Received</span>
              <MessageSquare className="w-4 h-4 text-[#C69214]" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#063A23]">
                {totalEnquiries}
              </span>
              <span className="text-[11px] text-[#4E6558] block mt-0.5">
                Website form messages
              </span>
            </div>
          </div>

          {/* New Enquiries */}
          <div className="bg-white p-4 rounded-2xl border border-amber-300 shadow-2xs hover:border-amber-400 transition-all bg-amber-50/20">
            <div className="flex items-center justify-between text-amber-800 text-xs">
              <span className="font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping inline-block" />
                New
              </span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-3">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-800">
                  {newEnquiries}
                </span>
                {newEnquiries > 0 && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded-full font-bold">
                    Pending
                  </span>
                )}
              </div>
              <span className="text-[11px] text-amber-700 block mt-0.5">
                Needs first response
              </span>
            </div>
          </div>

          {/* Contacted Enquiries */}
          <div className="bg-white p-4 rounded-2xl border border-blue-200 shadow-2xs hover:border-blue-400 transition-all bg-blue-50/10">
            <div className="flex items-center justify-between text-blue-700 text-xs">
              <span className="font-bold">Contacted</span>
              <MessageSquare className="w-4 h-4 text-blue-600" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-blue-700">
                {contactedEnquiries}
              </span>
              <span className="text-[11px] text-blue-600 block mt-0.5">
                In discussion / reply sent
              </span>
            </div>
          </div>

          {/* Completed / Solved Enquiries */}
          <div className="bg-white p-4 rounded-2xl border border-green-300 shadow-2xs hover:border-green-500 transition-all bg-green-50/15">
            <div className="flex items-center justify-between text-green-800 text-xs">
              <span className="font-bold">Completed</span>
              <CheckCircle2 className="w-4 h-4 text-green-700" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-green-800">
                {completedEnquiries}
              </span>
              <span className="text-[11px] text-green-700 block mt-0.5">
                Question solved / addressed
              </span>
            </div>
          </div>

          {/* Closed Enquiries */}
          <div className="col-span-2 sm:col-span-1 bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs hover:border-gray-400 transition-all bg-gray-50/30">
            <div className="flex items-center justify-between text-gray-600 text-xs">
              <span className="font-bold">Closed</span>
              <XCircle className="w-4 h-4 text-gray-500" />
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-gray-700">
                {closedEnquiries}
              </span>
              <span className="text-[11px] text-gray-500 block mt-0.5">
                Archived / resolved
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* SECTION 3: TWO COLUMNS (MOST SELLING & RECENT ACTIVITY)  */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* COLUMN 1: MOST SELLING PRODUCTS */}
        <div className="bg-white rounded-3xl border border-[#063A23]/10 shadow-xs p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between border-b border-[#063A23]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FAF3DE] text-[#C69214] flex items-center justify-center border border-[#C69214]/30 shadow-2xs">
                  <Flame className="w-5 h-5 text-[#C69214]" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#063A23]">
                    Most Selling Products
                  </h3>
                  <p className="text-[11px] text-[#4E6558]">
                    Ranked by customer order requests and completed sales
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab("products")}
                className="text-xs font-bold text-[#063A23] hover:text-[#C69214] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Catalog</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* List of Most Selling Products */}
            <div className="divide-y divide-[#063A23]/10 mt-2">
              {productSalesList.length === 0 ? (
                <div className="py-12 text-center text-[#4E6558] space-y-2">
                  <Package className="w-8 h-8 mx-auto text-[#C69214]/60" />
                  <p className="text-xs">No products in catalog yet.</p>
                </div>
              ) : (
                productSalesList.slice(0, 5).map((prod, idx) => {
                  const percentOfMax = Math.round(
                    (prod.totalOrders / maxSalesCount) * 100
                  );

                  return (
                    <div
                      key={prod.id || idx}
                      className="py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF8F5]/60 px-2 rounded-xl transition-colors"
                    >
                      {/* Left: Rank & Image & Name */}
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Rank Badge */}
                        <div
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                            idx === 0
                              ? "bg-gradient-to-br from-[#C69214] to-[#E5B842] text-white shadow-xs"
                              : idx === 1
                              ? "bg-gray-200 text-gray-800"
                              : idx === 2
                              ? "bg-amber-100 text-amber-800"
                              : "bg-[#FAF8F5] text-[#4E6558] border border-[#063A23]/10"
                          }`}
                        >
                          {idx === 0 ? <Award className="w-3.5 h-3.5" /> : idx + 1}
                        </div>

                        {/* Thumbnail */}
                        <div className="relative w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10 overflow-hidden shrink-0">
                          <Image
                            src={prod.image || "/images/acacia-honey.jpg"}
                            alt={prod.name}
                            fill
                            className="object-cover"
                            sizes="44px"
                          />
                        </div>

                        {/* Name and Category */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <a
                              href={`/products/${prod.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-serif font-bold text-sm text-[#063A23] hover:text-[#8B6407] hover:underline truncate"
                              title={`View ${prod.name} on storefront`}
                            >
                              {prod.name}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-[#4E6558] mt-0.5">
                            <span className="px-2 py-0.2 rounded-md bg-[#FAF8F5] border border-[#063A23]/10 font-semibold text-[10px] text-[#063A23]">
                              {prod.category}
                            </span>
                            <span className="font-bold text-[#063A23]">
                              ₹{prod.price}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Orders Count & Revenue & Visual bar */}
                      <div className="text-right shrink-0">
                        <div className="flex items-center justify-end gap-1.5 font-serif font-bold text-sm text-[#063A23]">
                          <span>{prod.totalOrders}</span>
                          <span className="text-xs font-sans text-[#4E6558] font-normal">
                            orders
                          </span>
                        </div>
                        <div className="text-[11px] text-[#146338] font-bold mt-0.5">
                          ₹{prod.completedRevenue.toLocaleString("en-IN")}{" "}
                          <span className="text-[10px] text-[#4E6558] font-normal">
                            earned
                          </span>
                        </div>
                        {/* Mini sales indicator */}
                        <div className="w-20 bg-[#FAF8F5] h-1.5 rounded-full overflow-hidden ml-auto mt-1 border border-[#063A23]/5">
                          <div
                            className="bg-gradient-to-r from-[#C69214] to-[#146338] h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.max(percentOfMax, 8)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Quick Footer for Column 1 */}
          <div className="pt-3 border-t border-[#063A23]/10 flex items-center justify-between text-xs text-[#4E6558]">
            <span>
              Catalog contains <strong>{products.length}</strong> active products
            </span>
            <button
              onClick={onOpenAddProduct}
              className="text-xs font-bold text-[#063A23] hover:text-[#C69214] underline underline-offset-4 cursor-pointer"
            >
              + Add New Harvest Item
            </button>
          </div>
        </div>

        {/* COLUMN 2: RECENT CUSTOMER ORDER REQUESTS AND ENQUIRIES */}
        <div className="bg-white rounded-3xl border border-[#063A23]/10 shadow-xs p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between border-b border-[#063A23]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#146338] flex items-center justify-center border border-emerald-200 shadow-2xs">
                  <Phone className="w-4 h-4 text-[#146338]" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#063A23]">
                    Recent Requests &amp; Enquiries
                  </h3>
                  <p className="text-[11px] text-[#4E6558]">
                    Unified customer feed with direct 1-tap phone call connect
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab("orderrequest")}
                  className="text-[11px] font-bold text-[#063A23] hover:text-[#C69214] cursor-pointer"
                >
                  All Orders
                </button>
                <span className="text-gray-300">&bull;</span>
                <button
                  onClick={() => setActiveTab("enquiries")}
                  className="text-[11px] font-bold text-[#063A23] hover:text-[#C69214] cursor-pointer"
                >
                  All Enquiries
                </button>
              </div>
            </div>

            {/* List of Recent Inquiries & Orders */}
            <div className="divide-y divide-[#063A23]/10 mt-2">
              {combinedRecent.length === 0 ? (
                <div className="py-12 text-center text-[#4E6558] space-y-2">
                  <Users className="w-8 h-8 mx-auto text-[#C69214]/60" />
                  <p className="text-xs">No recent customer activity yet.</p>
                </div>
              ) : (
                combinedRecent.map((item) => {
                  const isOrder = item.type === "order";
                  const cleanPhone = (item.phone || "").replace(/\D/g, "");

                  return (
                    <div
                      key={item.id}
                      className="py-3 flex items-center justify-between gap-3 hover:bg-[#FAF8F5]/60 px-2 rounded-xl transition-colors"
                    >
                      {/* Left: Initial, Name, Number, Request Type, Subject */}
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Initial Avatar */}
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-serif font-bold text-xs shrink-0 border ${
                            isOrder
                              ? "bg-emerald-50 text-[#146338] border-emerald-200"
                              : "bg-blue-50 text-blue-700 border-blue-200"
                          }`}
                        >
                          {item.name ? item.name.charAt(0).toUpperCase() : "C"}
                        </div>

                        {/* Customer Info */}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-semibold text-xs sm:text-sm text-[#063A23] truncate">
                              {item.name}
                            </h4>

                            {/* Request Type Badge */}
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${
                                isOrder
                                  ? "bg-[#FAF3DE] text-[#8B6407] border border-[#C69214]/30"
                                  : "bg-blue-50 text-blue-700 border border-blue-200"
                              }`}
                            >
                              {isOrder ? (
                                <ShoppingBag className="w-2.5 h-2.5" />
                              ) : (
                                <MessageSquare className="w-2.5 h-2.5" />
                              )}
                              <span>{item.typeLabel}</span>
                            </span>

                            {/* Status Pill */}
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.2 rounded-md ${
                                item.status === "Completed"
                                  ? "bg-green-100 text-green-800"
                                  : item.status === "Contacted"
                                  ? "bg-blue-100 text-blue-800"
                                  : item.status === "Cancelled" || item.status === "Closed"
                                  ? "bg-gray-100 text-gray-600"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>

                          {/* Detail / Product / Subject */}
                          <p className="text-[11px] text-[#4E6558] truncate mt-0.5">
                            {item.details}
                          </p>

                          {/* Phone & Date */}
                          <div className="flex items-center gap-2.5 text-[10px] text-[#4E6558]/80 mt-0.5">
                            <span className="font-mono text-[#063A23] font-semibold">
                              {item.phone || "No phone provided"}
                            </span>
                            <span>&bull;</span>
                            <span>{formatDate(item.date)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Quick Direct Call Icon Action */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.phone ? (
                          <a
                            href={`tel:${item.phone}`}
                            className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#146338] border border-emerald-200 transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
                            title={`Direct Call: ${item.name} (${item.phone})`}
                          >
                            <Phone className="w-4 h-4 text-[#146338]" />
                          </a>
                        ) : (
                          <span
                            className="p-2.5 rounded-xl bg-gray-100 text-gray-400 border border-gray-200"
                            title="No phone number available"
                          >
                            <Phone className="w-4 h-4" />
                          </span>
                        )}

                        {cleanPhone && (
                          <a
                            href={`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
                              `Hello ${item.name}, this is Sodagar Farms regarding your ${item.typeLabel.toLowerCase()}. How can we assist you?`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/30 transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95 hidden sm:inline-flex"
                            title="WhatsApp Chat"
                          >
                            <MessageSquare className="w-4 h-4 text-[#25D366]" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Quick Footer for Column 2 */}
          <div className="pt-3 border-t border-[#063A23]/10 flex items-center justify-between text-xs text-[#4E6558]">
            <span>
              Total records: <strong>{leads.length}</strong> (Orders + Enquiries)
            </span>
            <button
              onClick={() => setActiveTab("enquiries")}
              className="text-xs font-bold text-[#063A23] hover:text-[#C69214] underline underline-offset-4 cursor-pointer"
            >
              Go to Enquiries &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
