import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import {
  getMemoryFaqs,
  addMemoryFaq,
  updateMemoryFaq,
  deleteMemoryFaq,
} from "@/lib/faqStore";
import connectToDatabase from "@/lib/mongodb";
import mongoose from "mongoose";

const FaqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    category: { type: String, default: "Purity & Quality" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const FaqModel = mongoose.models.Faq || mongoose.model("Faq", FaqSchema);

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
      let faqs = await FaqModel.find({}).sort({ order: 1, createdAt: 1 });
      if (faqs.length === 0) {
        // Seed default faqs into MongoDB
        const memoryFaqs = getMemoryFaqs().map(({ id, ...rest }) => rest);
        await FaqModel.insertMany(memoryFaqs);
        faqs = await FaqModel.find({}).sort({ order: 1, createdAt: 1 });
      }
      return NextResponse.json({ success: true, source: "mongodb", faqs });
    }
  } catch (err) {
    console.warn("MongoDB warning in /api/faqs GET:", err.message);
  }

  return NextResponse.json({
    success: true,
    source: "memory-store",
    faqs: getMemoryFaqs(),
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
    if (!body.question || !body.answer) {
      return NextResponse.json(
        { success: false, error: "Question and answer are required." },
        { status: 400 }
      );
    }

    let saved = null;
    try {
      const conn = await connectToDatabase();
      if (conn) {
        saved = await FaqModel.create(body);
      }
    } catch (dbErr) {
      console.warn("MongoDB write warning in /api/faqs POST:", dbErr.message);
    }

    if (!saved) {
      saved = addMemoryFaq(body);
      return NextResponse.json({ success: true, faq: saved, fallback: true }, { status: 201 });
    }

    addMemoryFaq(saved.toObject ? saved.toObject() : saved);
    return NextResponse.json({ success: true, faq: saved }, { status: 201 });
  } catch (err) {
    console.error("Error in POST /api/faqs:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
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
    const { id, _id, ...updates } = body;
    const identifier = id || _id;

    if (!identifier) {
      return NextResponse.json(
        { success: false, error: "FAQ ID is required." },
        { status: 400 }
      );
    }

    try {
      const conn = await connectToDatabase();
      if (conn) {
        await FaqModel.findByIdAndUpdate(identifier, updates);
      }
    } catch (dbErr) {
      console.warn("MongoDB write warning in /api/faqs PATCH:", dbErr.message);
    }

    const updated = updateMemoryFaq(identifier, updates);
    return NextResponse.json({ success: true, faq: updated });
  } catch (err) {
    console.error("Error in PATCH /api/faqs:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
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
      return NextResponse.json(
        { success: false, error: "FAQ ID is required." },
        { status: 400 }
      );
    }

    try {
      const conn = await connectToDatabase();
      if (conn) {
        await FaqModel.findByIdAndDelete(id);
      }
    } catch (dbErr) {
      console.warn("MongoDB delete warning in /api/faqs DELETE:", dbErr.message);
    }

    deleteMemoryFaq(id);
    return NextResponse.json({ success: true, message: "FAQ deleted successfully." });
  } catch (err) {
    console.error("Error in DELETE /api/faqs:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
