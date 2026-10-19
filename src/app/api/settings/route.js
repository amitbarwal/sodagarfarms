import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import { getMemorySettings, updateMemorySettings } from "@/lib/settingsStore";
import connectToDatabase from "@/lib/mongodb";
import StoreSettings from "@/models/StoreSettings";

async function checkAdminAuth() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(COOKIE_NAME);
    if (!sessionCookie || !sessionCookie.value) return false;
    return verifySessionToken(sessionCookie.value) !== null;
  } catch {
    return false;
  }
}

// GET: Publicly accessible for storefront & admin
export async function GET() {
  try {
    const conn = await connectToDatabase();
    if (conn) {
      let settings = await StoreSettings.findOne({ key: "global_store_settings" });
      if (settings) {
        // Keep in-memory cache synchronized with MongoDB
        updateMemorySettings(settings.toObject ? settings.toObject() : settings);
        return NextResponse.json({
          success: true,
          source: "mongodb",
          settings,
        });
      }
    }
  } catch (err) {
    console.warn("MongoDB warning in /api/settings GET:", err.message);
  }

  // Resilient fallback to memory store
  return NextResponse.json({
    success: true,
    source: "memory-store",
    settings: getMemorySettings(),
  });
}

// POST: Admin updates store & apiary settings
export async function POST(req) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();

    // Update in-memory store
    const updated = updateMemorySettings(body);

    // Upsert to MongoDB if available
    try {
      const conn = await connectToDatabase();
      if (conn) {
        const saved = await StoreSettings.findOneAndUpdate(
          { key: "global_store_settings" },
          { ...body, key: "global_store_settings" },
          { upsert: true, new: true }
        );
        return NextResponse.json({
          success: true,
          source: "mongodb",
          message: "Store settings saved successfully!",
          settings: saved,
        });
      }
    } catch (dbErr) {
      console.warn("MongoDB write warning in /api/settings POST:", dbErr.message);
    }

    return NextResponse.json({
      success: true,
      source: "memory-store",
      message: "Store settings saved in memory store!",
      settings: updated,
    });
  } catch (err) {
    console.error("Error in POST /api/settings:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update settings" },
      { status: 500 }
    );
  }
}
