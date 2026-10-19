// In-memory runtime cache for promotional and festival ad banner
// Can be backed by MongoDB when configured

let globalBanner = {
  isActive: true,
  badge: "Fresh Seasonal Harvest 2026",
  title: "100% Pure, Raw & Unheated Artisanal Honey — Directly From Ethical Apiaries",
  description: "Harvested in small batches with nomadic bee boxes across Haryana flora. 100% NMR laboratory tested pure with zero added sugar.",
  buttonText: "Explore Pure Honey",
  buttonLink: "#products",
  bannerStyle: "gold-festive",
  updatedAt: new Date().toISOString(),
};

export function getMemoryBanner() {
  return globalBanner;
}

export function updateMemoryBanner(updates) {
  globalBanner = {
    ...globalBanner,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return globalBanner;
}
