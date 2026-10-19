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

export async function GET(req) {
  // Protect customer leads and PII from unauthorized access
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access. Admin login required." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(req.url);
  const typeFilter = searchParams.get("type"); // "order" | "enquiry"

  try {
    const conn = await connectToDatabase();
    if (conn) {
      const query = {};
      if (typeFilter) {
        query.type = typeFilter;
      }
      const leads = await OrderLead.find(query).sort({ createdAt: -1 });
      return NextResponse.json({ success: true, source: "mongodb", leads });
    }
  } catch (err) {
    console.warn("MongoDB warning in /api/leads GET:", err.message);
  }

  // Resilient in-memory fallback
  const memoryLeads = getMemoryLeads();
  const filtered = typeFilter
    ? memoryLeads.filter((l) => (l.type || "order") === typeFilter)
    : memoryLeads;
  return NextResponse.json({ success: true, source: "memory-store", leads: filtered });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      customerName,
      phone,
      email,
      type = "order",
      subject,
      message,
      productName,
      variantWeight,
      price,
      notes,
      source,
    } = body;

    // Validation
    if (!customerName || (!phone && !email)) {
      return NextResponse.json(
        { success: false, error: "Please provide your name and phone number or email." },
        { status: 400 }
      );
    }

    if (type === "order" && !productName) {
      return NextResponse.json(
        { success: false, error: "Please specify the honey variety." },
        { status: 400 }
      );
    }

    const leadData = {
      customerName: customerName.trim(),
      phone: (phone || "").trim(),
      email: (email || "").trim(),
      type: type === "enquiry" ? "enquiry" : "order",
      subject: (subject || (type === "enquiry" ? "General Website Inquiry" : "Order Inquiry")).trim(),
      message: (message || notes || "").trim(),
      productName: (productName || subject || "Artisanal Honey Inquiry").trim(),
      variantWeight: variantWeight || "500g",
      price: Number(price) || 0,
      notes: (notes || message || "").trim(),
      status: "New",
      source: source || (type === "enquiry" ? "Website Contact Form" : "Website Order Request"),
    };

    let savedLead = null;
    try {
      const conn = await connectToDatabase();
      if (conn) {
        savedLead = await OrderLead.create(leadData);
      }
    } catch (dbErr) {
      console.warn("MongoDB write warning in /api/leads POST:", dbErr.message);
    }

    if (!savedLead) {
      savedLead = addMemoryLead(leadData);
      return NextResponse.json({ success: true, lead: savedLead, fallback: true }, { status: 201 });
    }

    addMemoryLead(savedLead.toObject ? savedLead.toObject() : savedLead);
    return NextResponse.json({ success: true, lead: savedLead }, { status: 201 });
  } catch (err) {
    console.error("API /api/leads POST error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to submit request. Please try again." },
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
    const { id, status, notes, closeReason } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Lead ID is required" }, { status: 400 });
    }

    const updates = {};
    if (status) updates.status = status;
    if (typeof notes === "string") updates.notes = notes;
    if (typeof closeReason === "string") updates.closeReason = closeReason;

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
