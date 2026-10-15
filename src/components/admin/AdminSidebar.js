"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  MessageSquare,
  Tag,
  Settings,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  X,
  LogOut,
  Megaphone,
  BookOpen,
  HelpCircle,
} from "lucide-react";

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  newLeadsCount = 0,
  newEnquiriesCount = 0,
  productsCount = 0,
  isMobileOpen = false,
  setIsMobileOpen,
  onLogout,
}) {
  const navSections = [
    {
      group: "Overview",
      items: [
        {
          id: "dashboard",
          label: "Dashboard",
          icon: LayoutDashboard,
          badge: null,
          badgeColor: "",
        },
      ],
    },
    {
      group: "Commerce & Leads",
      items: [
        {
          id: "orderrequest",
          label: "Order Requests",
          icon: ShoppingBag,
          badge: newLeadsCount > 0 ? `${newLeadsCount} New` : null,
          badgeColor: "bg-[#C69214] text-[#063A23]",
        },
        {
          id: "enquiries",
          label: "Enquiries",
          icon: MessageSquare,
          badge: newEnquiriesCount > 0 ? `${newEnquiriesCount} New` : null,
          badgeColor: "bg-amber-100 text-amber-900",
        },
        {
          id: "products",
          label: "Products",
          icon: Package,
          badge: productsCount > 0 ? `${productsCount}` : null,
          badgeColor: "bg-[#063A23]/10 text-[#063A23]",
        },
        {
          id: "coupons",
          label: "Discounts & Offers",
          icon: Tag,
          badge: null,
          badgeColor: "",
        },
      ],
    },
    {
      group: "Marketing & Content",
      items: [
        {
          id: "adbanner",
          label: "AD Banner",
          icon: Megaphone,
          badge: "Hero Offer",
          badgeColor: "bg-[#C69214]/15 text-[#8B6407]",
        },
        {
          id: "blog",
          label: "Blog",
          icon: BookOpen,
          badge: null,
          badgeColor: "",
        },
        {
          id: "faq",
          label: "FAQ",
          icon: HelpCircle,
          badge: null,
          badgeColor: "",
        },
      ],
    },
    {
      group: "System & Config",
      items: [
        {
          id: "settings",
          label: "Store Settings",
          icon: Settings,
          badge: null,
          badgeColor: "",
        },
      ],
    },
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    if (setIsMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white border-r border-[#063A23]/10 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${isMobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
          }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-[#063A23]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 rounded-2xl bg-[#FAF8F5] p-1.5 flex items-center justify-center border border-[#C69214]/40 shadow-xs">
              <Image
                src="/images/logo-transparent.png"
                alt="Sodagar Farms Logo"
                fill
                sizes="44px"
                className="object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-serif font-bold text-base text-[#063A23] tracking-tight">
                  Sodagar Farms
                </h1>
                <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-full bg-[#146338]/10 text-[#146338]">
                  Admin
                </span>
              </div>
              <p className="text-[11px] text-[#4E6558] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2EA057] animate-pulse" />
                Artisanal Honey Portal
              </p>
            </div>
          </div>

          {/* Close button for mobile */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#4E6558] hover:bg-[#FAF8F5] hover:text-[#063A23]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {navSections.map((section) => (
            <div key={section.group} className="space-y-1">
              <span className="px-3 text-[10px] uppercase font-bold tracking-wider text-[#4E6558]/70">
                {section.group}
              </span>
              <div className="mt-1 space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer group ${isActive
                        ? "bg-[#063A23] text-white shadow-md shadow-[#063A23]/15 font-bold"
                        : "text-[#2C4236] hover:bg-[#FAF8F5] hover:text-[#063A23]"
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? "text-[#E5B842]" : "text-[#4E6558]"
                            }`}
                        />
                        <span>{item.label}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {item.badge && (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {isActive && (
                          <ChevronRight className="w-3.5 h-3.5 text-[#E5B842] opacity-80" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#063A23]/10 bg-[#FAF8F5]/60 space-y-3">
          {/* Admin Profile summary */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-[#063A23] text-[#F5D77F] font-serif font-bold text-sm flex items-center justify-center shadow-xs">
              SF
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#063A23] truncate">Farm Manager</p>
              <div className="flex items-center gap-1.5 text-[10px] text-[#4E6558]">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span>Online &bull; Live Leads Active</span>
              </div>
            </div>
          </div>

          {/* Quick link to storefront & Sign out */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex-1 flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#063A23]/15 text-[#063A23] hover:border-[#C69214] text-xs font-semibold transition-all shadow-2xs group"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
                <span>Live Store</span>
              </div>
              <ExternalLink className="w-3 h-3 text-[#4E6558] group-hover:text-[#063A23]" />
            </Link>

            {onLogout && (
              <button
                onClick={onLogout}
                className="p-2 rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                title="Sign Out of Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
