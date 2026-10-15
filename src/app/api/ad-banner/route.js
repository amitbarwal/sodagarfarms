import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import { getMemoryBanner, updateMemoryBanner } from "@/lib/adBannerStore";
import connectToDatabase from "@/lib/mongodb";
import mongoose from "mongoose";

// Simple Schema for Ad Banner in MongoDB
const BannerSchema = new mongoose.Schema(
  {
    key: { type: String, default: "home_hero_banner", unique: true },
    isActive: { type: Boolean, default: true },
    badge: { type: String, default: "Festival Harvest Special" },
    title: { type: String, default: "Festive Season Nectar: Flat 15% OFF On All Single-Origin Honeys!" },
    description: { type: String, default: "Experience 100% pure, unpasteurized honey harvested straight from ethical apiaries." },
    couponCode: { type: String, default: "SODAGAR15" },
    buttonText: { type: String, default: "Claim 15% OFF Honey" },
    buttonLink: { type: String, default: "#products" },
    bannerStyle: { type: String, default: "gold-festive" },
  },
  { timestamps: true }
);

const AdBanner = mongoose.models.AdBanner || mongoose.model("AdBanner", BannerSchema);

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

export async function GET() {
  try {
    const conn = await connectToDatabase();
    if (conn) {
      const banner = await AdBanner.findOne({ key: "home_hero_banner" });
      if (banner) {
        return NextResponse.json({ success: true, source: "mongodb", banner });
      }
    }
  } catch (err) {
    console.warn("MongoDB warning in /api/ad-banner GET:", err.message);
  }

  return NextResponse.json({
    success: true,
    source: "memory-store",
    banner: getMemoryBanner(),
  });
}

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
    const updated = updateMemoryBanner(body);

    try {
      const conn = await connectToDatabase();
      if (conn) {
        await AdBanner.findOneAndUpdate(
          { key: "home_hero_banner" },
          { ...body, key: "home_hero_banner" },
          { upsert: true, new: true }
        );
      }
    } catch (dbErr) {
      console.warn("MongoDB write warning in /api/ad-banner POST:", dbErr.message);
    }

    return NextResponse.json({
      success: true,
      message: "Promotional banner updated successfully!",
      banner: updated,
    });
  } catch (err) {
    console.error("Error in POST /api/ad-banner:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update banner." },
      { status: 500 }
    );
  }
}
