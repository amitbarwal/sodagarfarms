import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import connectToDatabase from "@/lib/mongodb";
import OrderLead from "@/models/OrderLead";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import {
  getMemoryLeads,
  addMemoryLead,
  updateMemoryLead,
  deleteMemoryLead,
} from "@/lib/leadsStore";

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
  // Protect customer leads and PII from unauthorized access
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  try {
    const conn = await connectToDatabase();
    if (conn) {
      const leads = await OrderLead.find({}).sort({ createdAt: -1 });
      return NextResponse.json({ success: true, leads });
    }
    return NextResponse.json(
      { success: false, error: "Database offline. Check MongoDB connection.", leads: [] },
      { status: 503 }
    );
  } catch (err) {
    console.error("API /api/leads GET error:", err);
    return NextResponse.json(
      { success: false, error: err.message, leads: [] },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { customerName, phone, productName, variantWeight, price, notes } = body;

    if (!customerName || !phone || !productName) {
      return NextResponse.json(
        { success: false, error: "Please provide customer name, phone number, and product name." },
        { status: 400 }
      );
    }

    const leadData = {
      customerName: customerName.trim(),
      phone: phone.trim(),
      productName: productName.trim(),
      variantWeight: variantWeight || "500g",
      price: Number(price) || 0,
      notes: notes || "",
      status: "New",
      source: "Website Order Request",
    };

    const conn = await connectToDatabase();
    if (conn) {
      const newLead = await OrderLead.create(leadData);
      return NextResponse.json({ success: true, lead: newLead }, { status: 201 });
    }

    // Fallback
    const newLead = addMemoryLead(leadData);
    return NextResponse.json({ success: true, lead: newLead, fallback: true }, { status: 201 });
  } catch (err) {
    console.error("API /api/leads POST error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to submit order request. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { id, status, notes } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Lead ID is required" }, { status: 400 });
    }

    const updates = {};
    if (status) updates.status = status;
    if (typeof notes === "string") updates.notes = notes;

    const conn = await connectToDatabase();
    if (conn) {
      const updated = await OrderLead.findByIdAndUpdate(id, updates, { new: true });
      return NextResponse.json({ success: true, lead: updated });
    }

    const updated = updateMemoryLead(id, updates);
    return NextResponse.json({ success: true, lead: updated, fallback: true });
  } catch (err) {
    console.error("API /api/leads PATCH error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to update lead." },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Lead ID is required" }, { status: 400 });
    }

    const conn = await connectToDatabase();
    if (conn) {
      await OrderLead.findByIdAndDelete(id);
      return NextResponse.json({ success: true, message: "Lead deleted successfully" });
    }

    deleteMemoryLead(id);
    return NextResponse.json({ success: true, message: "Lead deleted successfully", fallback: true });
  } catch (err) {
    console.error("API /api/leads DELETE error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to delete lead." },
      { status: 500 }
    );
  }
}
