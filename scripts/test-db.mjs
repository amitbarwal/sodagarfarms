import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import dns from "node:dns";

// Ensure Node's DNS resolver can resolve MongoDB Atlas SRV records on Windows/local networks
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {
  // Ignore in environments where setServers is restricted
}

// Load environment variables from .env.local if present
try {
  if (fs.existsSync(".env.local")) {
    process.loadEnvFile(".env.local");
  } else if (fs.existsSync(".env")) {
    process.loadEnvFile(".env");
  }
} catch (e) {
  console.warn("Notice: Could not load .env file using process.loadEnvFile, falling back to process.env", e.message);
}

const uri = process.env.MONGODB_URI;

async function testConnection() {
  console.log("\n=======================================================");
  console.log("       SODAGAR FARMS - MONGODB CONNECTION TEST        ");
  console.log("=======================================================\n");

  if (!uri) {
    console.error("❌ ERROR: MONGODB_URI is not defined in .env.local");
    console.log("👉 Please add MONGODB_URI to your .env.local file:");
    console.log("   Example (Atlas): MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/sodagarfarms?retryWrites=true&w=majority");
    console.log("   Example (Local): MONGODB_URI=mongodb://127.0.0.1:27017/sodagarfarms\n");
    process.exit(1);
  }

  // Mask password in log output for security
  const maskedUri = uri.replace(/\/\/(.*):(.*)@/, "//$1:****@");
  console.log(`Connecting to: ${maskedUri}...`);

  const startTime = Date.now();

  try {
    const conn = await mongoose.connect(uri, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 20000,
    });

    const elapsed = Date.now() - startTime;
    console.log(`\n✅ Connected successfully in ${elapsed}ms!`);
    console.log(`📦 Database Name: "${conn.connection.name}"`);
    console.log(`🌐 Host: ${conn.connection.host}`);
    console.log(`🔌 Ready State: Connected (1)`);

    // List collections
    const collections = await conn.connection.db.listCollections().toArray();
    console.log(`\n📊 Existing Collections (${collections.length}):`);
    if (collections.length === 0) {
      console.log("   (No collections found yet. Run 'npm run db:seed' to populate honey catalog & leads)");
    } else {
      for (const col of collections) {
        const count = await conn.connection.db.collection(col.name).countDocuments();
        console.log(`   - ${col.name}: ${count} document(s)`);
      }
    }

    console.log("\n✨ MongoDB is properly configured and operational!\n");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(`\n❌ Failed to connect to MongoDB: ${error.message}\n`);
    console.log("💡 Troubleshooting Tips:");
    console.log("1. For MongoDB Atlas: Ensure Network Access whitelist includes '0.0.0.0/0' (Allow Access From Anywhere) or your current IP.");
    console.log("2. Verify your database username and password in MONGODB_URI.");
    console.log("3. For local MongoDB: Ensure your MongoDB server/daemon service is running.\n");
    process.exit(1);
  }
}

testConnection();
