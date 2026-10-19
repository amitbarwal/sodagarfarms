import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import { seedProducts } from "@/data/seedProducts";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import {
  getMemoryProducts,
  setMemoryProducts,
  addMemoryProduct,
  updateMemoryProduct,
  deleteMemoryProduct,
  resetMemoryProducts,
} from "@/lib/productsStore";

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

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const shouldSeed = searchParams.get("seed") === "true";

  let conn = null;
  let dbError = null;

  try {
    conn = await connectToDatabase();
  } catch (err) {
    dbError = err.message;
    console.warn("[MongoDB] Connection warning in /api/products:", err.message);
  }

  // 1. If MongoDB is connected, prioritize MongoDB database
  if (conn) {
    try {
      if (shouldSeed) {
        await Product.deleteMany({});
        const cleanSeed = seedProducts.map(({ id, ...rest }) => rest);
        const inserted = await Product.insertMany(cleanSeed);
        setMemoryProducts(inserted.map((p) => (p.toObject ? p.toObject() : p)));
        return NextResponse.json({
          success: true,
          message: `Seeded ${inserted.length} products into MongoDB.`,
          products: inserted,
          source: "mongodb",
        });
      }

      const query = {};
      if (category && category !== "All") {
        query.category = category;
      }

      let products = await Product.find(query).sort({ isBestSeller: -1, createdAt: -1 });

      const hasLegacyDemo = products.some(
        (p) => p.slug === "sodagar-raw-wildflower-honey" || p.slug === "artisanal-raw-acacia-blossom-honey"
      );

      // Auto-migrate legacy categories to the 4 official categories: Honey, Dry Fruits, Masala, Butter
      const hasLegacyCategories = products.some((p) =>
        ["Mono-Floral", "Wild Harvest", "Ghee & Dairy", "Spices", "Reserve Infusions", "Digestive Wellness", "Superfoods"].includes(p.category)
      );

      if (hasLegacyCategories) {
        await Product.updateMany({ category: { $in: ["Mono-Floral", "Wild Harvest", "Raw Honeycomb"] } }, { $set: { category: "Honey" } });
        await Product.updateMany({ category: "Ghee & Dairy" }, { $set: { category: "Butter" } });
        await Product.updateMany({ category: { $in: ["Spices", "Digestive Wellness"] } }, { $set: { category: "Masala" } });
        await Product.updateMany({ category: { $in: ["Reserve Infusions", "Superfoods"] }, slug: { $ne: "raw-bee-pollen" } }, { $set: { category: "Dry Fruits" } });
        await Product.updateMany({ slug: "raw-bee-pollen" }, { $set: { category: "Honey" } });
        
        products = await Product.find(query).sort({ isBestSeller: -1, createdAt: -1 });
      }

      setMemoryProducts(products.map((p) => (p.toObject ? p.toObject() : p)));

      return NextResponse.json({
        success: true,
        source: "mongodb",
        count: products.length,
        products,
      });
    } catch (err) {
      console.error("[MongoDB] Query error in /api/products:", err.message);
      dbError = err.message;
    }
  }

  // 2. Resilient Fallback: If MongoDB Atlas is blocked by IP Whitelist or offline,
  // serve the 5 authentic products from memory so the catalog and admin show the full products
  const memoryProducts = getMemoryProducts(category);
  return NextResponse.json({
    success: true,
    source: "memory-store",
    dbNotice: dbError || "Database connecting or IP whitelist required in Atlas",
    count: memoryProducts.length,
    products: memoryProducts,
  });
}

export async function POST(request) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    // Check if this is a seed request: { action: "seed" }
    if (body.action === "seed") {
      const conn = await connectToDatabase();
      if (conn) {
        await Product.deleteMany({});
        const cleanSeed = seedProducts.map(({ id, ...rest }) => rest);
        const inserted = await Product.insertMany(cleanSeed);
        resetMemoryProducts();
        return NextResponse.json({
          success: true,
          message: `Successfully re-seeded ${inserted.length} artisanal products.`,
          products: inserted,
        });
      } else {
        const resetList = resetMemoryProducts();
        return NextResponse.json({
          success: true,
          message: `Successfully reset ${resetList.length} products in memory.`,
          products: resetList,
          fallback: true,
        });
      }
    }

    // Standard product creation
    const conn = await connectToDatabase();
    if (conn) {
      const product = await Product.create(body);
      addMemoryProduct(product.toObject ? product.toObject() : product);
      return NextResponse.json({ success: true, product }, { status: 201 });
    }

    // Fallback store
    const newProd = addMemoryProduct(body);
    return NextResponse.json({ success: true, product: newProd, fallback: true }, { status: 201 });
  } catch (error) {
    console.error("Error in POST /api/products:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}

export async function PATCH(request) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { id, _id, slug, ...updates } = body;
    const identifier = id || _id || slug;

    if (!identifier) {
      return NextResponse.json(
        { success: false, message: "Product ID or slug is required" },
        { status: 400 }
      );
    }

    const conn = await connectToDatabase();
    if (conn) {
      let updated = null;
      if (id || _id) {
        updated = await Product.findByIdAndUpdate(id || _id, updates, { new: true });
      }
      if (!updated && slug) {
        updated = await Product.findOneAndUpdate({ slug }, updates, { new: true });
      }
      if (updated) {
        updateMemoryProduct(identifier, updates);
        return NextResponse.json({ success: true, product: updated });
      }
    }

    const memoryUpdated = updateMemoryProduct(identifier, updates);
    if (memoryUpdated) {
      return NextResponse.json({ success: true, product: memoryUpdated, fallback: true });
    }

    return NextResponse.json({ success: false, message: "Product not found" }, { status: 404 });
  } catch (error) {
    console.error("Error in PATCH /api/products:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}

export async function DELETE(request) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const slug = searchParams.get("slug");
    const identifier = id || slug;

    if (!identifier) {
      return NextResponse.json(
        { success: false, message: "Product ID or slug is required" },
        { status: 400 }
      );
    }

    const conn = await connectToDatabase();
    if (conn) {
      if (id) {
        await Product.findByIdAndDelete(id);
      } else if (slug) {
        await Product.findOneAndDelete({ slug });
      }
    }

    deleteMemoryProduct(identifier);
    return NextResponse.json({ success: true, message: "Product removed successfully" });
  } catch (error) {
    console.error("Error in DELETE /api/products:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}
