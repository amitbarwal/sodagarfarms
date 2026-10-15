import mongoose from "mongoose";
import fs from "fs";
import dns from "node:dns";
import { seedProducts } from "../src/data/seedProducts.js";

// Ensure Node's DNS resolver can resolve MongoDB Atlas SRV records on Windows/local networks
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch {
  // Ignore if restricted
}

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

const sampleLeads = [
  {
    customerName: "Vikram Malhotra",
    phone: "9876543210",
    productName: "Indian Jujube Honey",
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
    productName: "Indian Rosewood Honey",
    variantWeight: "900g",
    price: 1199,
    status: "Contacted",
    notes: "Spoke on phone. Delivery address shared for Delhi NCR.",
    source: "Website Order Request",
    createdAt: new Date(Date.now() - 1000 * 60 * 180),
  },
  {
    customerName: "Rajeev Sharma",
    phone: "9711223344",
    productName: "Himalayan Multi Flora Honey",
    variantWeight: "500g",
    price: 749,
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
      serverSelectionTimeoutMS: 20000,
    });

    console.log(`✅ Connected to database: "${conn.connection.name}"`);

    // 1. Seed Products - remove old demo products and insert authentic photos catalog
    const productsCollection = conn.connection.db.collection("products");
    
    // Remove old demo products
    await productsCollection.deleteMany({
      slug: {
        $in: [
          "sodagar-raw-wildflower-honey",
          "artisanal-raw-acacia-blossom-honey",
          "100-percent-virgin-raw-honeycomb-slice",
          "golden-mustard-blossom-creamed-honey",
        ],
      },
    });

    for (const prod of seedProducts) {
      const { id, ...prodDoc } = prod;
      await productsCollection.updateOne(
        { slug: prod.slug },
        { $set: { ...prodDoc, updatedAt: new Date() }, $setOnInsert: { createdAt: new Date() } },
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

    console.log("\n🎉 Database seeded successfully with authentic Sodagar products!\n");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(`\n❌ Failed to seed database: ${error.message}\n`);
    process.exit(1);
  }
}

seedDatabase();
