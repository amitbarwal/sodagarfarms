// Initial memory store for Company Activity & Seminar Gallery

let memoryGallery = [
  {
    id: "gal-1",
    title: "National Beekeeping Seminar & Apiary Exhibition",
    category: "Seminars",
    description: "Sodagar Farms founder presenting sustainable nomadic beekeeping techniques and wild flora conservation at the National Apiculture Conference.",
    imageUrl: "/images/apiary-farm.jpg",
    date: "March 2026",
    order: 1,
    isActive: true,
  },
  {
    id: "gal-2",
    title: "Farmer Training: Live Honeycomb Harvesting Workshop",
    category: "Workshops",
    description: "Hands-on field training session educating rural beekeepers on ethical comb honey extraction without damaging bee colonies or native brood.",
    imageUrl: "/images/comb-honey.jpg",
    date: "February 2026",
    order: 2,
    isActive: true,
  },
  {
    id: "gal-3",
    title: "Artisanal Superfood Showcase & Purity Demonstration",
    category: "Company Activity",
    description: "Demonstrating raw, unheated single-origin acacia honey testing and cold-extraction methods to agricultural visitors and food scientists.",
    imageUrl: "/images/acacia-honey.jpg",
    date: "January 2026",
    order: 3,
    isActive: true,
  },
  {
    id: "gal-4",
    title: "Hive Inspection & Nomad Apiary Migration",
    category: "Company Activity",
    description: "Seasonal migration of healthy bee boxes following blooming mustard and wild flora across the Shivalik foothills.",
    imageUrl: "/images/hero-honey.jpg",
    date: "December 2025",
    order: 4,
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
