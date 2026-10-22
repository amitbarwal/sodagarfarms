// Initial memory store for Company Activity & Seminar Gallery with minimum 6 items

let memoryGallery = [
  {
    id: "gal-1",
    title: "National Apiculture Conference & Honeybee Conservation",
    category: "Seminars",
    description: "Sodagar Farms presentation on sustainable nomadic apiculture and native flora conservation at the National Beekeeping Convention.",
    imageUrl: "/images/seminar-apiculture.jpg",
    date: "March 2026",
    order: 1,
    isActive: true,
  },
  {
    id: "gal-2",
    title: "Farmer Training: Practical Beekeeping in Mustard Fields",
    category: "Workshops",
    description: "Hands-on field training session teaching rural farmers ethical hive handling and seasonal honey harvesting in Haryana.",
    imageUrl: "/images/farmer-beekeeping-training.jpg",
    date: "February 2026",
    order: 2,
    isActive: true,
  },
  {
    id: "gal-3",
    title: "Nomadic Apiary Migration & Mountain Wildflower Pastures",
    category: "Company Activity",
    description: "Seasonal migration of healthy bee boxes following blooming wild flora across the Shivalik and Himalayan foothills.",
    imageUrl: "/images/apiary-farm.jpg",
    date: "January 2026",
    order: 3,
    isActive: true,
  },
  {
    id: "gal-4",
    title: "Live Honeycomb Harvest & Brood Protection Workshop",
    category: "Workshops",
    description: "Educating young beekeepers on gentle honeycomb cutting without harming the queen bee or worker brood.",
    imageUrl: "/images/comb-honey.jpg",
    date: "December 2025",
    order: 4,
    isActive: true,
  },
  {
    id: "gal-5",
    title: "Organic Single-Flora Honey & Superfood Exhibition",
    category: "Seminars",
    description: "Exhibiting raw, cold-extracted single-origin acacia honey, raw pollen, and traditional Bilona cow ghee to food scientists.",
    imageUrl: "/images/acacia-honey.jpg",
    date: "November 2025",
    order: 5,
    isActive: true,
  },
  {
    id: "gal-6",
    title: "Raw Honey Diastase & Purity Testing Demonstration",
    category: "Company Activity",
    description: "Interactive lab demonstration showcasing authentic unheated honey tests, invertase enzyme presence, and zero added syrups.",
    imageUrl: "/images/hero-honey.jpg",
    date: "October 2025",
    order: 6,
    isActive: true,
  },
];

export function getMemoryGallery() {
  return [...memoryGallery].sort((a, b) => (a.order || 0) - (b.order || 0));
}

export function addMemoryGalleryItem(item) {
  const newItem = {
    ...item,
    id: `gal-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    createdAt: new Date().toISOString(),
    isActive: item.isActive !== undefined ? item.isActive : true,
    order: item.order !== undefined ? Number(item.order) : memoryGallery.length + 1,
  };
  memoryGallery.push(newItem);
  return newItem;
}

export function updateMemoryGalleryItem(id, updates) {
  const index = memoryGallery.findIndex((g) => g.id === id);
  if (index === -1) return null;
  memoryGallery[index] = { ...memoryGallery[index], ...updates };
  return memoryGallery[index];
}

export function deleteMemoryGalleryItem(id) {
  const initialLen = memoryGallery.length;
  memoryGallery = memoryGallery.filter((g) => g.id !== id && g._id?.toString() !== id);
  return memoryGallery.length < initialLen;
}
