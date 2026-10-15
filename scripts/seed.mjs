import mongoose from "mongoose";
import fs from "fs";

// Load environment variables from .env.local
try {
  if (fs.existsSync(".env.local")) {
    process.loadEnvFile(".env.local");
  } else if (fs.existsSync(".env")) {
    process.loadEnvFile(".env");
  }
} catch (e) {
  console.warn("Notice: Could not load .env file using process.loadEnvFile", e.message);
}

const uri = process.env.MONGODB_URI;

// Load seed products
const seedProducts = [
  {
    name: "Sodagar Raw Wildflower Honey",
    slug: "sodagar-raw-wildflower-honey",
    subtitle: "Cold-extracted multifloral nectar from undisturbed pristine forest flora",
    description: "Our signature unfiltered raw wildflower honey is harvested straight from ethical apiaries positioned in biodiverse forest reserves. Unheated and unprocessed, it retains every trace of natural bee pollen, propolis, royal jelly enzymes, and potent antioxidants.",
    category: "Wild Harvest",
    floralSource: "Dense Forest Wildflowers & Mountain Flora",
    harvestRegion: "Shivalik Forest Foothills",
    harvestSeason: "Spring Bloom",
    purityScore: 99.9,
    nmrTested: true,
    moistureLevel: "17.1%",
    pollenProfile: "Rich Multiflora Pollen Spectrum",
    tastingNotes: ["Caramelized floral", "Earthy undertones", "Warm woody finish"],
    benefits: ["Soothes seasonal allergies", "Natural metabolic energy", "Rich in active bio-enzymes"],
    image: "/images/hero-honey.jpg",
    variants: [
      { weight: "250g", price: 349, originalPrice: 420, inStock: true, sku: "SF-WF-250" },
      { weight: "500g", price: 649, originalPrice: 799, inStock: true, sku: "SF-WF-500" },
      { weight: "1kg", price: 1199, originalPrice: 1450, inStock: true, sku: "SF-WF-1000" },
    ],
    rating: 4.96,
    reviewCount: 148,
    isBestSeller: true,
    isNewHarvest: false,
  },
  {
    name: "Artisanal Raw Acacia Blossom Honey",
    slug: "artisanal-raw-acacia-blossom-honey",
    subtitle: "Ultra-pure crystal champagne nectar with a delicate, light floral bouquet",
    description: "Harvested during the fleeting 14-day bloom of organic Robinia pseudoacacia groves. Renowned worldwide for its light golden hue, mild non-crystallizing texture, and low glycemic index, making it the gentlest raw honey on digestion.",
    category: "Mono-Floral",
    floralSource: "Organic White Acacia Groves",
    harvestRegion: "Northern Valley Apiaries",
    harvestSeason: "Early Summer",
    purityScore: 100.0,
    nmrTested: true,
    moistureLevel: "16.8%",
    pollenProfile: "> 85% Monofloral Robinia Pollen",
    tastingNotes: ["Vanilla blossom", "Crisp sweetness", "Silky clean finish"],
    benefits: ["Lowest glycemic impact", "Gentle on sensitive stomachs", "Ideal natural beverage sweetener"],
    image: "/images/acacia-honey.jpg",
    variants: [
      { weight: "250g", price: 399, originalPrice: 480, inStock: true, sku: "SF-AC-250" },
      { weight: "500g", price: 749, originalPrice: 899, inStock: true, sku: "SF-AC-500" },
      { weight: "1kg", price: 1399, originalPrice: 1699, inStock: true, sku: "SF-AC-1000" },
    ],
    rating: 4.98,
    reviewCount: 96,
    isBestSeller: false,
    isNewHarvest: true,
  },
  {
    name: "100% Virgin Raw Honeycomb Slice",
    slug: "100-percent-virgin-raw-honeycomb-slice",
    subtitle: "Honey in its most untouched form — capped beeswax combs straight from hive",
    description: "Experience honey exactly as nature created it. Hand-cut honeycomb slices encased in natural virgin beeswax cells overflowing with living liquid nectar, propolis, and freshly stored pollen. Chew the comb like nature's original confection.",
    category: "Raw Honeycomb",
    floralSource: "Wild Orchard & Valley Nectar",
    harvestRegion: "Pristine Mountain Apiaries",
    harvestSeason: "Mid-Summer Peak",
    purityScore: 100.0,
    nmrTested: true,
    moistureLevel: "16.4%",
    pollenProfile: "Intact Hive Pollen & Propolis Cells",
    tastingNotes: ["Chewy honeycomb wax", "Bursting amber floral nectar", "Deep royal undertones"],
    benefits: ["Chewing beeswax cleans teeth & gums", "Concentrated bee propolis", "Completely unhandled virgin harvest"],
    image: "/images/comb-honey.jpg",
    variants: [
      { weight: "350g Comb Box", price: 849, originalPrice: 1050, inStock: true, sku: "SF-COMB-350" },
      { weight: "700g Master Comb", price: 1599, originalPrice: 1999, inStock: true, sku: "SF-COMB-700" },
    ],
    rating: 5.0,
    reviewCount: 64,
    isBestSeller: true,
    isNewHarvest: true,
  },
  {
    name: "Golden Mustard Blossom Creamed Honey",
    slug: "golden-mustard-blossom-creamed-honey",
    subtitle: "Naturally crystallizing buttery smooth spread from winter mustard meadows",
    description: "Harvested across expansive golden yellow mustard flower meadows in peak winter. High in natural glucose, this honey naturally develops a velvety butter-like creamed texture without any artificial churning or additives. A winter breakfast favorite.",
    category: "Mono-Floral",
    floralSource: "Yellow Brassica Mustard Flowers",
    harvestRegion: "Sodagar Valley Meadows",
    harvestSeason: "Winter Harvest",
    purityScore: 99.8,
    nmrTested: true,
    moistureLevel: "17.4%",
    pollenProfile: "Monofloral Brassica Pollen Dominant",
    tastingNotes: ["Malty sweetness", "Velvety butter spread texture", "Warm lingering finish"],
    benefits: ["Provides comforting warmth in winter", "Rich in natural potassium & phosphorus", "Replaces refined spreads naturally"],
    image: "/images/hero-honey.jpg",
    variants: [
      { weight: "250g", price: 299, originalPrice: 380, inStock: true, sku: "SF-MB-250" },
      { weight: "500g", price: 549, originalPrice: 699, inStock: true, sku: "SF-MB-500" },
      { weight: "1kg", price: 999, originalPrice: 1250, inStock: true, sku: "SF-MB-1000" },
    ],
    rating: 4.88,
    reviewCount: 78,
    isBestSeller: false,
    isNewHarvest: false,
  },
];

const sampleLeads = [
  {
    customerName: "Vikram Malhotra",
    phone: "9876543210",
    productName: "Sodagar Raw Wildflower Honey",
    variantWeight: "500g",
    price: 649,
    status: "New",
    notes: "Customer interested in bulk purchase for festive gifting.",
    source: "Website Order Request",
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    customerName: "Ayesha Sen",
    phone: "9812345678",
    productName: "Artisanal Raw Acacia Blossom Honey",
    variantWeight: "1kg",
    price: 1399,
    status: "Contacted",
    notes: "Spoke on phone. Delivery address shared for Delhi NCR.",
    source: "Website Order Request",
    createdAt: new Date(Date.now() - 1000 * 60 * 180),
  },
  {
    customerName: "Rajeev Sharma",
    phone: "9711223344",
    productName: "100% Virgin Raw Honeycomb Slice",
    variantWeight: "700g Master Comb",
    price: 1599,
    status: "Completed",
    notes: "Dispatched via Express Courier. Tracking ID shared.",
    source: "Website Order Request",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];

async function seedDatabase() {
  console.log("\n=======================================================");
  console.log("       SODAGAR FARMS - MONGODB DATABASE SEEDER         ");
  console.log("=======================================================\n");

  if (!uri) {
    console.error("❌ ERROR: MONGODB_URI is not defined in .env.local");
    console.log("👉 Please add MONGODB_URI to your .env.local file first.\n");
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 6000,
    });

    console.log(`✅ Connected to database: "${conn.connection.name}"`);

    // 1. Seed Products
    const productsCollection = conn.connection.db.collection("products");
    const existingCount = await productsCollection.countDocuments();

    console.log(`\n🍯 Products collection has ${existingCount} items.`);
    if (existingCount > 0) {
      console.log("   Re-syncing seed products without duplicates...");
    }

    for (const prod of seedProducts) {
      await productsCollection.updateOne(
        { slug: prod.slug },
        { $set: { ...prod, updatedAt: new Date() }, $setOnInsert: { createdAt: new Date() } },
        { upsert: true }
      );
      console.log(`   ✔ Product synced: ${prod.name}`);
    }

    // 2. Seed Initial Demo Leads if collection is empty
    const leadsCollection = conn.connection.db.collection("orderleads");
    const leadsCount = await leadsCollection.countDocuments();
    if (leadsCount === 0) {
      console.log("\n📋 Seeding sample order leads...");
      await leadsCollection.insertMany(sampleLeads);
      console.log(`   ✔ Added ${sampleLeads.length} sample order leads for testing.`);
    } else {
      console.log(`\n📋 Order leads collection already has ${leadsCount} lead(s). Skipping sample leads.`);
    }

    console.log("\n🎉 Database seeded successfully!\n");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(`\n❌ Failed to seed database: ${error.message}\n`);
    process.exit(1);
  }
}

seedDatabase();
