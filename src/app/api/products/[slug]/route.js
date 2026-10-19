import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import { getProductBySlugOrId } from "@/lib/productsStore";

export async function GET(request, { params }) {
  const { slug } = await params;

  if (!slug) {
    return NextResponse.json(
      { success: false, error: "Product slug is required" },
      { status: 400 }
    );
  }

  try {
    const conn = await connectToDatabase();
    if (conn) {
      let product = await Product.findOne({ slug });
      if (!product && slug.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(slug);
      }
      if (product) {
        return NextResponse.json({
          success: true,
          source: "mongodb",
          product,
        });
      }
    }
  } catch (err) {
    console.warn("[MongoDB] Single product query error:", err.message);
  }

  // Fallback to memory store
  const fallbackProduct = getProductBySlugOrId(slug);
  if (fallbackProduct) {
    return NextResponse.json({
      success: true,
      source: "memory-store",
      product: fallbackProduct,
    });
  }

  return NextResponse.json(
    { success: false, error: "Product not found" },
    { status: 404 }
  );
}
