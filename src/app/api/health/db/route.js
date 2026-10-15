import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import mongoose from "mongoose";

export async function GET() {
  const startTime = Date.now();
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    return NextResponse.json({
      status: "unconfigured",
      connected: false,
      message: "MONGODB_URI is not set in .env.local. The application is operating in in-memory fallback mode.",
      recommendation: "Add MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/sodagarfarms to your .env.local file.",
    });
  }

  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({
        status: "disconnected",
        connected: false,
        message: "Database connection returned null.",
      });
    }

    const elapsed = Date.now() - startTime;
    const db = mongoose.connection.db;
    const adminDb = db.admin();
    
    // Quick ping command
    const pingResult = await adminDb.ping();

    // Fetch collection counts
    const productsCount = await db.collection("products").countDocuments();
    const leadsCount = await db.collection("orderleads").countDocuments();

    return NextResponse.json({
      status: "connected",
      connected: true,
      database: mongoose.connection.name,
      host: mongoose.connection.host,
      ping: pingResult,
      latencyMs: elapsed,
      collections: {
        products: productsCount,
        orderleads: leadsCount,
      },
      message: "MongoDB connected and healthy.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        connected: false,
        error: error.message,
        message: "Failed to connect to MongoDB. Check credentials, network access / IP whitelisting.",
      },
      { status: 500 }
    );
  }
}
