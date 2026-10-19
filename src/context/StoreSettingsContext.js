"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const defaultSettings = {
  farmName: "Sodagar Farms",
  tagline: "100% Pure, Natural & Organic Artisanal Bee Honey",
  phone: "+91 98765 43210",
  email: "orders@sodagarfarms.com",
  address: "Shivalik Forest Foothills Apiary Reserve, Post Box #4, Punjab / H.P. Border",
  enableWhatsAppAlerts: true,
  enableFreeShippingNudge: true,
  freeShippingMin: 999,
  operatingHours: "Mon – Sat: 9:00 AM – 5:00 PM IST",
};

const StoreSettingsContext = createContext({
  settings: defaultSettings,
  cleanPhone: "9876543210",
  loading: true,
  refreshSettings: async () => {},
  updateSettings: async () => {},
});

export function StoreSettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem("sodagar_store_settings");
        if (cached) {
          return { ...defaultSettings, ...JSON.parse(cached) };
        }
      } catch (e) {
        console.warn("Could not read store settings from localStorage:", e);
      }
    }
    return defaultSettings;
  });

  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/settings");
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings((prev) => {
            const merged = { ...prev, ...data.settings };
            if (typeof window !== "undefined") {
              try {
                localStorage.setItem("sodagar_store_settings", JSON.stringify(merged));
              } catch (e) {
                console.warn("Could not cache settings to localStorage:", e);
              }
            }
            return merged;
          });
        }
      }
    } catch (err) {
      console.warn("Failed to fetch store settings:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (newSettings) => {
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSettings),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const merged = { ...settings, ...(data.settings || newSettings) };
        setSettings(merged);
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem("sodagar_store_settings", JSON.stringify(merged));
          } catch (e) {
            console.warn("Could not cache settings to localStorage:", e);
          }
        }
        return { success: true, settings: merged };
      } else {
        return { success: false, error: data.error || "Failed to update settings" };
      }
    } catch (err) {
      console.error("Error updating settings:", err);
      return { success: false, error: err.message };
    }
  };

  const cleanPhone = (settings.phone || "").replace(/\D/g, "");

  return (
    <StoreSettingsContext.Provider
      value={{
        settings,
        cleanPhone,
        loading,
        refreshSettings: fetchSettings,
        updateSettings,
      }}
    >
      {children}
    </StoreSettingsContext.Provider>
  );
}

export function useStoreSettings() {
  const context = useContext(StoreSettingsContext);
  if (!context) {
    return {
      settings: defaultSettings,
      cleanPhone: "9876543210",
      loading: false,
      refreshSettings: async () => {},
      updateSettings: async () => {},
    };
  }
  return context;
}
