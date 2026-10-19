// In-memory runtime cache for Store & Apiary Settings
// Synchronized with MongoDB when available

let memorySettings = {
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

export function getMemorySettings() {
  return { ...memorySettings };
}

export function updateMemorySettings(updates = {}) {
  memorySettings = {
    ...memorySettings,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return { ...memorySettings };
}
