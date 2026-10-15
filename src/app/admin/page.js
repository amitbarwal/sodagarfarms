"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  Sparkles,
  ExternalLink,
  Plus,
  Package,
  Bell,
  Search,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Lock,
} from "lucide-react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminLogin from "@/components/admin/AdminLogin";
import DashboardView from "@/components/admin/DashboardView";
import LeadsView from "@/components/admin/LeadsView";
import EnquiriesView from "@/components/admin/EnquiriesView";
import ProductsView from "@/components/admin/ProductsView";
import CouponsView from "@/components/admin/CouponsView";
import AdBannerView from "@/components/admin/AdBannerView";
import BlogView from "@/components/admin/BlogView";
import FaqView from "@/components/admin/FaqView";
import SettingsView from "@/components/admin/SettingsView";

import ProductModal from "@/components/admin/ProductModal";
import LeadModal from "@/components/admin/LeadModal";
import NotesModal from "@/components/admin/NotesModal";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(null); // null = verifying, true = logged in, false = locked
  const [currentUser, setCurrentUser] = useState(null);

  const [leads, setLeads] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [actionNotice, setActionNotice] = useState(null);

  // Modals state
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [selectedLeadForNotes, setSelectedLeadForNotes] = useState(null);

  const triggerNotice = (msg) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  // 1. Fetch Leads
  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.success && Array.isArray(data.leads)) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error("Failed to fetch leads:", err);
    }
  };

  // 2. Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  // 3. Verify Session on Initial Mount
  useEffect(() => {
    const verifySession = async () => {
      try {
        const res = await fetch("/api/admin/session");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
            setCurrentUser(data.user);
            await Promise.all([fetchLeads(), fetchProducts()]);
            setLoading(false);
            return;
          }
        }
        setIsAuthenticated(false);
        setLoading(false);
      } catch (err) {
        console.error("Session verification error:", err);
        setIsAuthenticated(false);
        setLoading(false);
      }
    };

    verifySession();
  }, []);

  // Handle successful login
  const handleLoginSuccess = async (user) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    triggerNotice(`Authenticated as ${user.username}. High security session active.`);
    setLoading(true);
    await Promise.all([fetchLeads(), fetchProducts()]);
    setLoading(false);
  };

  // Handle Logout
  const handleLogout = async () => {
    if (!confirm("Are you sure you want to sign out and lock the admin workspace?")) return;
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setIsAuthenticated(false);
      setCurrentUser(null);
      triggerNotice("Admin signed out securely.");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  // Update lead status
  const handleUpdateStatus = async (leadId, newStatus) => {
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: leadId, status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l._id === leadId ? { ...l, status: newStatus } : l))
        );
        triggerNotice(`Order status set to "${newStatus}"`);
      }
    } catch (err) {
      console.error("Status update error:", err);
      triggerNotice("Error updating lead status");
    }
  };

  // Save lead internal notes
  const handleSaveNotes = async (leadId, notesText) => {
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: leadId, notes: notesText }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l._id === leadId ? { ...l, notes: notesText } : l))
        );
        setSelectedLeadForNotes(null);
        triggerNotice("Customer notes saved successfully");
      }
    } catch (err) {
      console.error("Save notes error:", err);
    }
  };

  // Delete lead
  const handleDeleteLead = async (leadId) => {
    if (!confirm("Are you sure you want to delete this order request?")) return;
    try {
      const res = await fetch(`/api/leads?id=${leadId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l._id !== leadId));
        triggerNotice("Order request removed");
      }
    } catch (err) {
      console.error("Delete lead error:", err);
    }
  };

  // Record manual lead
  const handleCreateLead = async (leadData) => {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadData),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.lead) {
          setLeads((prev) => [data.lead, ...prev]);
        }
        triggerNotice("New customer order recorded!");
      }
    } catch (err) {
      console.error("Create lead error:", err);
    }
  };

  // Save product (Add or Edit)
  const handleSaveProduct = async (productData, isEditing) => {
    try {
      const method = isEditing ? "PATCH" : "POST";
      const res = await fetch("/api/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      if (res.ok) {
        const data = await res.json();
        if (isEditing) {
          setProducts((prev) =>
            prev.map((p) =>
              (p._id === productData.id || p.id === productData.id || p.slug === productData.slug)
                ? (data.product || { ...p, ...productData })
                : p
            )
          );
          triggerNotice(`Product "${productData.name}" updated successfully!`);
        } else {
          if (data.product) {
            setProducts((prev) => [data.product, ...prev]);
          }
          triggerNotice(`New honey "${productData.name}" added to catalog!`);
        }
        setShowProductModal(false);
        setEditingProduct(null);
      } else {
        const errorData = await res.json();
        alert(errorData.message || "Failed to save product");
      }
    } catch (err) {
      console.error("Save product error:", err);
    }
  };

  // Delete product
  const handleDeleteProduct = async (product) => {
    const identifier = product._id || product.id || product.slug;
    if (!confirm(`Are you sure you want to delete "${product.name}" from catalog?`)) return;

    try {
      const res = await fetch(`/api/products?id=${identifier}&slug=${product.slug || ""}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProducts((prev) =>
          prev.filter(
            (p) => p._id !== identifier && p.id !== identifier && p.slug !== product.slug
          )
        );
        triggerNotice(`"${product.name}" deleted from catalog`);
      }
    } catch (err) {
      console.error("Delete product error:", err);
    }
  };

  // Reseed products
  const handleReseedProducts = async () => {
    if (!confirm("Reset honey catalog to factory single-origin items?")) return;
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "seed" }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        setProducts(data.products);
        triggerNotice("Catalog reset to factory default products!");
      }
    } catch (err) {
      console.error("Reseed error:", err);
    }
  };

  // Export CSV
  const handleExportCsv = () => {
    if (leads.length === 0) {
      alert("No leads available to export.");
      return;
    }
    const headers = ["Customer Name", "Phone", "Product Name", "Weight", "Price", "Status", "Notes", "Date"];
    const rows = leads.map((l) => [
      `"${(l.customerName || "").replace(/"/g, '""')}"`,
      `"${l.phone || ""}"`,
      `"${(l.productName || "").replace(/"/g, '""')}"`,
      `"${l.variantWeight || "500g"}"`,
      l.price || 0,
      `"${l.status || "New"}"`,
      `"${(l.notes || "").replace(/"/g, '""')}"`,
      `"${new Date(l.createdAt).toLocaleString("en-IN")}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `sodagar-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerNotice("Leads exported to CSV file!");
  };

  // 4. Session Loading Screen
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center space-y-4 text-[#063A23]">
        <div className="relative w-14 h-14 rounded-2xl bg-white border border-[#C69214]/40 p-2 flex items-center justify-center shadow-md">
          <Image
            src="/images/logo-transparent.png"
            alt="Sodagar Farms"
            fill
            className="object-contain p-2"
          />
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#4E6558]">
          <RefreshCw className="w-4 h-4 animate-spin text-[#C69214]" />
          <span>Verifying high-security admin credentials...</span>
        </div>
      </div>
    );
  }

  // 5. Unauthenticated State -> Show Secure Login Gate
  if (isAuthenticated === false) {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
  }

  // 6. Authenticated State -> Render Full Admin Workspace
  const orderLeads = leads.filter(
    (l) => l.type !== "enquiry" && (!l.source || !l.source.includes("Contact"))
  );
  const enquiryLeads = leads.filter(
    (l) => l.type === "enquiry" || (l.source && l.source.includes("Contact"))
  );
  const newOrderRequestsCount = orderLeads.filter((l) => l.status === "New").length;
  const newEnquiriesCount = enquiryLeads.filter((l) => l.status === "New").length;

  const tabTitles = {
    dashboard: "Overview & Dashboard",
    orderrequest: "Customer Order Requests",
    leads: "Customer Order Requests",
    enquiries: "Website Customer Enquiries",
    products: "Honey Product Catalog",
    coupons: "Discounts & Offers",
    adbanner: "Storefront Promotional & Festival Ad Banner",
    blog: "Honey Journal & Blog Stories",
    faq: "Frequently Asked Questions (FAQ)",
    settings: "Store & Apiary Settings",
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#063A23] font-sans flex flex-col">
      {/* Toast Notice */}
      {actionNotice && (
        <div className="fixed top-6 right-6 z-60 bg-[#063A23] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 border border-[#C69214]/40">
          <span className="text-xl">🍯</span>
          <span className="text-xs sm:text-sm font-semibold">{actionNotice}</span>
        </div>
      )}

      {/* Left Sidebar with Sign Out */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        newLeadsCount={newOrderRequestsCount}
        newEnquiriesCount={newEnquiriesCount}
        productsCount={products.length}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        onLogout={handleLogout}
      />

      {/* Main Content Area (offset by sidebar width on desktop) */}
      <div className="lg:pl-72 flex-1 flex flex-col min-h-screen">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#063A23]/10 px-4 sm:px-8 py-3.5 shadow-2xs">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Mobile hamburger & breadcrumbs */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-2 rounded-xl text-[#063A23] hover:bg-[#FAF8F5] border border-[#063A23]/10 cursor-pointer"
                title="Toggle Menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#4E6558]">
                  <span>Admin</span>
                  <span>/</span>
                  <span className="font-semibold text-[#063A23] capitalize">
                    {activeTab}
                  </span>
                </div>
                <h1 className="font-serif font-bold text-base sm:text-lg text-[#063A23] leading-tight">
                  {tabTitles[activeTab] || "Admin Portal"}
                </h1>
              </div>
            </div>

            {/* Right: Quick actions & Security Session Badge */}
            <div className="flex items-center gap-2.5">
              {/* Authenticated user pill */}
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10 text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#146338]" />
                <span className="font-bold text-[#063A23]">{currentUser?.username || "admin"}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse ml-0.5" />
              </div>

              <button
                onClick={() => setShowLeadModal(true)}
                className="hidden sm:inline-flex items-center gap-1.5 btn-gold px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer active:scale-95 transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Record Lead</span>
              </button>

              <button
                onClick={() => {
                  setEditingProduct(null);
                  setShowProductModal(true);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#063A23]/15 hover:border-[#C69214] text-[#063A23] text-xs font-semibold cursor-pointer shadow-2xs transition-colors"
              >
                <Package className="w-3.5 h-3.5 text-[#C69214]" />
                <span>Add Product</span>
              </button>

              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#063A23]/15 hover:border-[#C69214] text-[#063A23] text-xs font-semibold shadow-2xs transition-colors"
                title="Open storefront"
              >
                <span className="hidden md:inline">Storefront</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#4E6558]" />
              </Link>

              {/* Header Sign Out Button */}
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </header>

        {/* Dynamic Main View */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === "dashboard" && (
            <DashboardView
              leads={leads}
              products={products}
              onOpenAddLead={() => setShowLeadModal(true)}
              onOpenAddProduct={() => {
                setEditingProduct(null);
                setShowProductModal(true);
              }}
              onUpdateStatus={handleUpdateStatus}
              onOpenNotes={(lead) => setSelectedLeadForNotes(lead)}
              onExportCsv={handleExportCsv}
              setActiveTab={setActiveTab}
            />
          )}

          {(activeTab === "orderrequest" || activeTab === "leads") && (
            <LeadsView
              leads={leads}
              loading={loading}
              onRefresh={fetchLeads}
              onUpdateStatus={handleUpdateStatus}
              onOpenNotes={(lead) => setSelectedLeadForNotes(lead)}
              onDeleteLead={handleDeleteLead}
              onOpenAddLead={() => setShowLeadModal(true)}
              onExportCsv={handleExportCsv}
            />
          )}

          {activeTab === "enquiries" && (
            <EnquiriesView
              leads={leads}
              loading={loading}
              onRefresh={fetchLeads}
              onUpdateStatus={handleUpdateStatus}
              onDeleteLead={handleDeleteLead}
              onExportCsv={handleExportCsv}
            />
          )}

          {activeTab === "products" && (
            <ProductsView
              products={products}
              loading={loading}
              onRefresh={fetchProducts}
              onOpenAddProduct={() => {
                setEditingProduct(null);
                setShowProductModal(true);
              }}
              onOpenEditProduct={(prod) => {
                setEditingProduct(prod);
                setShowProductModal(true);
              }}
              onDeleteProduct={handleDeleteProduct}
              onReseedProducts={handleReseedProducts}
            />
          )}

          {activeTab === "coupons" && <CouponsView />}

          {activeTab === "adbanner" && (
            <AdBannerView triggerNotice={triggerNotice} />
          )}

          {activeTab === "blog" && (
            <BlogView triggerNotice={triggerNotice} />
          )}

          {activeTab === "faq" && (
            <FaqView triggerNotice={triggerNotice} />
          )}

          {activeTab === "settings" && (
            <SettingsView
              onReseedProducts={handleReseedProducts}
              triggerNotice={triggerNotice}
            />
          )}
        </main>
      </div>

      {/* Modals & Drawers */}
      <ProductModal
        isOpen={showProductModal}
        product={editingProduct}
        onClose={() => {
          setShowProductModal(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
      />

      <LeadModal
        isOpen={showLeadModal}
        products={products}
        onClose={() => setShowLeadModal(false)}
        onCreateLead={handleCreateLead}
      />

      <NotesModal
        isOpen={Boolean(selectedLeadForNotes)}
        lead={selectedLeadForNotes}
        onClose={() => setSelectedLeadForNotes(null)}
        onSaveNotes={handleSaveNotes}
      />
    </div>
  );
}
