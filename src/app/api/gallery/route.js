import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import connectToDatabase from "@/lib/mongodb";
import Gallery from "@/models/Gallery";
import {
  getMemoryGallery,
  addMemoryGalleryItem,
  updateMemoryGalleryItem,
  deleteMemoryGalleryItem,
} from "@/lib/galleryStore";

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
    await connectToDatabase();
    let items = await Gallery.find({}).sort({ order: 1, createdAt: -1 }).lean();

    if (!items || items.length === 0) {
      // Seed default gallery items into MongoDB database
      const initialItems = getMemoryGallery().map(({ id, ...rest }) => rest);
      await Gallery.insertMany(initialItems);
      items = await Gallery.find({}).sort({ order: 1, createdAt: -1 }).lean();
    } else if (items.length < 6) {
      // Ensure minimum 6 items exist in database
      const existingUrls = new Set(items.map((i) => i.imageUrl));
      const missing = getMemoryGallery()
        .filter((i) => !existingUrls.has(i.imageUrl))
        .map(({ id, ...rest }) => rest);
      if (missing.length > 0) {
        await Gallery.insertMany(missing);
        items = await Gallery.find({}).sort({ order: 1, createdAt: -1 }).lean();
      }
    }

    return NextResponse.json({
      success: true,
      source: "database",
      items,
      count: items.length,
    });
  } catch (err) {
    console.error("Database error in /api/gallery GET:", err);
    // Fallback to memory store if DB has an unexpected transient error
    return NextResponse.json({
      success: true,
      source: "memory-fallback",
      items: getMemoryGallery(),
      error: err.message,
    });
  }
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

    await connectToDatabase();
    const doc = await Gallery.create(payload);

    // Keep memory fallback in sync
    addMemoryGalleryItem({ ...payload, id: doc._id.toString() });

    return NextResponse.json({
      success: true,
      source: "database",
      item: doc,
    });
  } catch (err) {
    console.error("Database error in /api/gallery POST:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to save gallery item to database." },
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

    await connectToDatabase();
    const updated = await Gallery.findByIdAndUpdate(targetId, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Gallery item not found in database." },
        { status: 404 }
      );
    }

    updateMemoryGalleryItem(targetId, updates);

    return NextResponse.json({
      success: true,
      source: "database",
      item: updated,
    });
  } catch (err) {
    console.error("Database error in /api/gallery PUT:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update gallery item in database." },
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

    await connectToDatabase();
    await Gallery.findByIdAndDelete(id);
    deleteMemoryGalleryItem(id);

    return NextResponse.json({
      success: true,
      source: "database",
      deletedId: id,
    });
  } catch (err) {
    console.error("Database error in /api/gallery DELETE:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to delete gallery item from database." },
      { status: 500 }
    );
  }
}
