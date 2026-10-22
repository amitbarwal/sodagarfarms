import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import {
  getMemoryGallery,
  addMemoryGalleryItem,
  updateMemoryGalleryItem,
  deleteMemoryGalleryItem,
} from "@/lib/galleryStore";
import connectToDatabase from "@/lib/mongodb";
import mongoose from "mongoose";

const GallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    category: { type: String, default: "Company Activity" },
    imageUrl: { type: String, required: true },
    date: { type: String, default: "" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const GalleryModel =
  mongoose.models.Gallery || mongoose.model("Gallery", GallerySchema);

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
      let items = await GalleryModel.find({}).sort({ order: 1, createdAt: -1 });
      if (items.length === 0) {
        // Seed default gallery items into MongoDB
        const memoryItems = getMemoryGallery().map(({ id, ...rest }) => rest);
        await GalleryModel.insertMany(memoryItems);
        items = await GalleryModel.find({}).sort({ order: 1, createdAt: -1 });
      }
      return NextResponse.json({ success: true, source: "mongodb", items });
    }
  } catch (err) {
    console.warn("MongoDB warning in /api/gallery GET:", err.message);
  }

  return NextResponse.json({
    success: true,
    source: "memory-store",
    items: getMemoryGallery(),
  });
}

export async function POST(req) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { title, description, category, imageUrl, date, order, isActive } = body;

    if (!title || !imageUrl) {
      return NextResponse.json(
        { success: false, error: "Title and Image are required." },
        { status: 400 }
      );
    }

    const payload = {
      title: title.trim(),
      description: description ? description.trim() : "",
      category: category ? category.trim() : "Company Activity",
      imageUrl: imageUrl.trim(),
      date: date ? date.trim() : "",
      order: order !== undefined ? Number(order) : 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    };

    try {
      const conn = await connectToDatabase();
      if (conn) {
        const doc = await GalleryModel.create(payload);
        // Also keep memory in sync
        addMemoryGalleryItem({ ...payload, id: doc._id.toString() });
        return NextResponse.json({ success: true, item: doc });
      }
    } catch (err) {
      console.warn("MongoDB create gallery fallback to memory:", err.message);
    }

    const newItem = addMemoryGalleryItem(payload);
    return NextResponse.json({ success: true, item: newItem });
  } catch (err) {
    console.error("Gallery create error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to create gallery item." },
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { id, _id, ...updates } = body;
    const targetId = id || _id;

    if (!targetId) {
      return NextResponse.json(
        { success: false, error: "Item ID is required for updating." },
        { status: 400 }
      );
    }

    try {
      const conn = await connectToDatabase();
      if (conn) {
        const updated = await GalleryModel.findByIdAndUpdate(targetId, updates, {
          new: true,
        });
        updateMemoryGalleryItem(targetId, updates);
        return NextResponse.json({ success: true, item: updated });
      }
    } catch (err) {
      console.warn("MongoDB update gallery fallback to memory:", err.message);
    }

    const memoryUpdated = updateMemoryGalleryItem(targetId, updates);
    return NextResponse.json({ success: true, item: memoryUpdated });
  } catch (err) {
    console.error("Gallery update error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update gallery item." },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    let id = searchParams.get("id");

    if (!id) {
      const body = await req.json().catch(() => ({}));
      id = body.id || body._id;
    }

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Item ID is required for deletion." },
        { status: 400 }
      );
    }

    try {
      const conn = await connectToDatabase();
      if (conn) {
        await GalleryModel.findByIdAndDelete(id);
      }
    } catch (err) {
      console.warn("MongoDB delete gallery fallback to memory:", err.message);
    }

    deleteMemoryGalleryItem(id);
    return NextResponse.json({ success: true, deletedId: id });
  } catch (err) {
    console.error("Gallery delete error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to delete gallery item." },
      { status: 500 }
    );
  }
}
