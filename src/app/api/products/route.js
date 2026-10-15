import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import { seedProducts } from "@/data/seedProducts";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import {
  getMemoryProducts,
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
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const shouldSeed = searchParams.get("seed") === "true";

    const conn = await connectToDatabase();

    // If MongoDB is not connected, fail explicitly with empty array
    if (!conn) {
      return NextResponse.json({
        success: false,
        source: "database-offline",
        message: "Database connection unavailable. Please verify MONGODB_URI in .env.local",
        count: 0,
        products: [],
      });
    }

    // Manual reseed trigger via ?seed=true
    if (shouldSeed) {
      await Product.deleteMany({});
      const cleanSeed = seedProducts.map(({ id, ...rest }) => rest);
      const inserted = await Product.insertMany(cleanSeed);
      resetMemoryProducts();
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

    // Check if database contains outdated legacy demo products
    const hasLegacyDemo = products.some((p) => p.slug === "sodagar-raw-wildflower-honey" || p.slug === "artisanal-raw-acacia-blossom-honey");

    // Auto-seed if collection is empty or contains old demo data
    if ((products.length === 0 || hasLegacyDemo) && (!category || category === "All")) {
      await Product.deleteMany({
        slug: {
          $in: [
            "sodagar-raw-wildflower-honey",
            "artisanal-raw-acacia-blossom-honey",
            "100-percent-virgin-raw-honeycomb-slice",
            "golden-mustard-blossom-creamed-honey",
          ],
        },
      });
      const cleanSeed = seedProducts.map(({ id, ...rest }) => rest);
      await Product.insertMany(cleanSeed);
      products = await Product.find(query).sort({ isBestSeller: -1, createdAt: -1 });
    }

    return NextResponse.json({
      success: true,
      source: "mongodb",
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Error in GET /api/products:", error);
    return NextResponse.json(
      {
        success: false,
        source: "mongodb-error",
        count: 0,
        products: [],
        error: error.message,
      },
      { status: 500 }
    );
  }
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
