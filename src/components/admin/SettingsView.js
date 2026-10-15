"use client";

import React, { useState } from "react";
import {
  Settings,
  Database,
  Save,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Bell,
} from "lucide-react";

export default function SettingsView({ onReseedProducts, triggerNotice }) {
  const [farmName, setFarmName] = useState("Sodagar Farms");
  const [tagline, setTagline] = useState("100% Pure, Natural & Organic Artisanal Bee Honey");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [email, setEmail] = useState("orders@sodagarfarms.com");
  const [address, setAddress] = useState(
    "Shivalik Forest Foothills Apiary Reserve, Post Box #4, Punjab / H.P. Border"
  );
  const [enableWhatsAppAlerts, setEnableWhatsAppAlerts] = useState(true);
  const [enableFreeShippingNudge, setEnableFreeShippingNudge] = useState(true);
  const [freeShippingMin, setFreeShippingMin] = useState(999);
  const [saving, setSaving] = useState(false);
  const [dbStatus, setDbStatus] = useState(null);
  const [checkingDb, setCheckingDb] = useState(false);

  const checkDb = async () => {
    setCheckingDb(true);
    try {
      const res = await fetch("/api/health/db");
      const data = await res.json();
      setDbStatus(data);
    } catch (e) {
      setDbStatus({ status: "error", error: e.message, connected: false });
    } finally {
      setCheckingDb(false);
    }
  };

  React.useEffect(() => {
    checkDb();
  }, []);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      triggerNotice("Farm settings saved successfully!");
    }, 600);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-serif font-bold text-[#063A23]">
            Store &amp; Apiary Workspace Settings
          </h2>
          <span className="text-xs bg-[#146338]/10 text-[#146338] font-bold px-2.5 py-0.5 rounded-full border border-[#146338]/20">
            System Config
          </span>
        </div>
        <p className="text-xs text-[#4E6558] mt-0.5">
          Manage farm contact channels, WhatsApp ordering thresholds, and database synchronization
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Brand & Contact Settings */}
        <div className="bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-4">
          <h3 className="font-serif font-bold text-base text-[#063A23] border-b border-[#063A23]/10 pb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C69214]" />
            <span>Farm Identity &amp; Contact Credentials</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Apiary Brand Name</label>
              <input
                type="text"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none"
              />
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Brand Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none"
              />
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Customer Support Phone / WhatsApp</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#4E6558] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3.5 py-2.5 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#063A23] font-semibold mb-1">Support Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#4E6558] absolute left-3 top-2.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3.5 py-2.5 outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[#063A23] font-semibold mb-1">Nomad Apiary HQ Address</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#4E6558] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-xl pl-9 pr-3.5 py-2.5 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Fulfillment & Checkout Options */}
        <div className="bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-4">
          <h3 className="font-serif font-bold text-base text-[#063A23] border-b border-[#063A23]/10 pb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#146338]" />
            <span>Ordering &amp; Fulfillment Experience</span>
          </h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10 cursor-pointer">
              <div>
                <span className="font-semibold text-[#063A23] block">Direct WhatsApp Order Routing</span>
                <span className="text-[11px] text-[#4E6558]">
                  Enables customers to instantly trigger an inquiry with pre-filled honey jar and size details
                </span>
              </div>
              <input
                type="checkbox"
                checked={enableWhatsAppAlerts}
                onChange={(e) => setEnableWhatsAppAlerts(e.target.checked)}
                className="w-4 h-4 accent-[#063A23] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10 cursor-pointer">
              <div>
                <span className="font-semibold text-[#063A23] block">Free Shipping Threshold Progress Bar</span>
                <span className="text-[11px] text-[#4E6558]">
                  Displays progress bar in cart toward free shipping (e.g. ₹{freeShippingMin})
                </span>
              </div>
              <input
                type="checkbox"
                checked={enableFreeShippingNudge}
                onChange={(e) => setEnableFreeShippingNudge(e.target.checked)}
                className="w-4 h-4 accent-[#063A23] cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Database & Catalog Reseed Utility */}
        <div className="bg-white p-6 rounded-2xl border border-[#063A23]/10 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#063A23]/10 pb-3">
            <h3 className="font-serif font-bold text-base text-[#063A23] flex items-center gap-2">
              <Database className="w-4 h-4 text-[#C69214]" />
              <span>MongoDB Database &amp; Storage Architecture</span>
            </h3>

            <button
              type="button"
              onClick={checkDb}
              disabled={checkingDb}
              className="text-[11px] text-[#063A23] font-semibold hover:text-[#146338] flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#063A23]/10 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${checkingDb ? "animate-spin text-[#C69214]" : ""}`} />
              <span>Check Connection</span>
            </button>
          </div>

          {/* Database Live Status Indicator */}
          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    dbStatus?.connected
                      ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                      : dbStatus?.status === "unconfigured"
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                />
                <span className="text-xs font-bold text-[#063A23]">
                  {dbStatus?.connected
                    ? `Connected to MongoDB (${dbStatus.database})`
                    : dbStatus?.status === "unconfigured"
                    ? "Operating in Fallback Mode (MONGODB_URI pending in .env.local)"
                    : "Database Connection Error"}
                </span>
              </div>
              {dbStatus?.latencyMs && (
                <span className="text-[11px] font-mono text-[#4E6558] bg-white px-2 py-0.5 rounded border border-[#063A23]/10">
                  ⚡ {dbStatus.latencyMs}ms latency
                </span>
              )}
            </div>

            {dbStatus?.connected ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-[#063A23]/10 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-[#063A23]/10">
                  <span className="text-[10px] text-[#4E6558] block">Database Host</span>
                  <span className="font-semibold text-[#063A23] truncate block text-[11px]">{dbStatus.host || "Atlas Cluster"}</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[#063A23]/10">
                  <span className="text-[10px] text-[#4E6558] block">Catalog Products</span>
                  <span className="font-bold text-[#146338] text-[12px]">{dbStatus.collections?.products ?? 0} in DB</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[#063A23]/10 col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-[#4E6558] block">Order Leads Captured</span>
                  <span className="font-bold text-[#C69214] text-[12px]">{dbStatus.collections?.orderleads ?? 0} in DB</span>
                </div>
              </div>
            ) : (
              <div className="text-[11px] text-[#4E6558] bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg">
                💡 <span className="font-semibold text-amber-900">Next Step:</span> Add your MongoDB Atlas connection string to <code className="text-[10px] bg-white px-1.5 py-0.5 rounded font-mono">.env.local</code> as <code className="text-[10px] bg-white px-1.5 py-0.5 rounded font-mono">MONGODB_URI</code>. The store gracefully runs with mock storage until credentials are provided.
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#063A23]/10">
              <p className="text-[11px] text-[#4E6558]">
                Restore official Sodagar single-origin catalog products into MongoDB or in-memory store.
              </p>
              <button
                type="button"
                onClick={onReseedProducts}
                className="px-3.5 py-1.5 rounded-xl bg-[#063A23] hover:bg-[#0A4D2E] text-white text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#E5B842]" />
                <span>Reseed Default Products</span>
              </button>
            </div>
          </div>
        </div>

        {/* Save Changes button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="btn-gold px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer"
          >
            {saving ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{saving ? "Saving..." : "Save Settings"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
