// In-memory runtime cache for promotional and festival ad banner
// Can be backed by MongoDB when configured

let globalBanner = {
  isActive: true,
  badge: "Festival Harvest Special",
  title: "Festive Season Nectar: Flat 15% OFF On All Single-Origin Honeys!",
  description: "Experience 100% pure, unpasteurized honey harvested straight from ethical apiaries. Use code SODAGAR15 at order request or WhatsApp inquiry.",
  couponCode: "SODAGAR15",
  buttonText: "Claim 15% OFF Honey",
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
