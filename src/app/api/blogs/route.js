import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifySessionToken } from "@/lib/adminSecurity";
import {
  getMemoryBlogs,
  addMemoryBlog,
  updateMemoryBlog,
  deleteMemoryBlog,
} from "@/lib/blogStore";
import connectToDatabase from "@/lib/mongodb";
import mongoose from "mongoose";

const BlogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, default: "Honey & Health" },
    author: { type: String, default: "Sodagar Farms Apiary Team" },
    readTime: { type: String, default: "4 min read" },
    publishedDate: { type: String, default: () => new Date().toDateString() },
    isPublished: { type: Boolean, default: true },
    coverImage: { type: String, default: "/images/products/himalayan-multi-flora-honey-front.jpg" },
  },
  { timestamps: true }
);

const BlogPost = mongoose.models.BlogPost || mongoose.model("BlogPost", BlogPostSchema);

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
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  try {
    const conn = await connectToDatabase();
    if (conn) {
      if (slug) {
        const post = await BlogPost.findOne({ slug });
        if (post) return NextResponse.json({ success: true, post });
      }

      let posts = await BlogPost.find({}).sort({ createdAt: -1 });
      if (posts.length === 0) {
        const memoryPosts = getMemoryBlogs().map(({ id, ...rest }) => rest);
        await BlogPost.insertMany(memoryPosts);
        posts = await BlogPost.find({}).sort({ createdAt: -1 });
      }
      return NextResponse.json({ success: true, source: "mongodb", posts });
    }
  } catch (err) {
    console.warn("MongoDB warning in /api/blogs GET:", err.message);
  }

  const memoryPosts = getMemoryBlogs();
  if (slug) {
    const post = memoryPosts.find((p) => p.slug === slug);
    return NextResponse.json({ success: !!post, post });
  }

  return NextResponse.json({
    success: true,
    source: "memory-store",
    posts: memoryPosts,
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
    if (!body.title || !body.content) {
      return NextResponse.json(
        { success: false, error: "Title and content are required." },
        { status: 400 }
      );
    }

    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const blogData = {
      ...body,
      slug,
      publishedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    };

    let saved = null;
    try {
      const conn = await connectToDatabase();
      if (conn) {
        saved = await BlogPost.create(blogData);
      }
    } catch (dbErr) {
      console.warn("MongoDB write warning in /api/blogs POST:", dbErr.message);
    }

    if (!saved) {
      saved = addMemoryBlog(blogData);
      return NextResponse.json({ success: true, post: saved, fallback: true }, { status: 201 });
    }

    addMemoryBlog(saved.toObject ? saved.toObject() : saved);
    return NextResponse.json({ success: true, post: saved }, { status: 201 });
  } catch (err) {
    console.error("Error in POST /api/blogs:", err);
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
    const { id, _id, slug, ...updates } = body;
    const identifier = id || _id;

    if (!identifier && !slug) {
      return NextResponse.json(
        { success: false, error: "Blog ID or slug is required." },
        { status: 400 }
      );
    }

    try {
      const conn = await connectToDatabase();
      if (conn) {
        if (identifier) {
          await BlogPost.findByIdAndUpdate(identifier, updates);
        } else if (slug) {
          await BlogPost.findOneAndUpdate({ slug }, updates);
        }
      }
    } catch (dbErr) {
      console.warn("MongoDB write warning in /api/blogs PATCH:", dbErr.message);
    }

    const updated = updateMemoryBlog(identifier || slug, updates);
    return NextResponse.json({ success: true, post: updated });
  } catch (err) {
    console.error("Error in PATCH /api/blogs:", err);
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
    const slug = searchParams.get("slug");

    if (!id && !slug) {
      return NextResponse.json(
        { success: false, error: "Blog ID or slug is required." },
        { status: 400 }
      );
    }

    try {
      const conn = await connectToDatabase();
      if (conn) {
        if (id) await BlogPost.findByIdAndDelete(id);
        else if (slug) await BlogPost.findOneAndDelete({ slug });
      }
    } catch (dbErr) {
      console.warn("MongoDB delete warning in /api/blogs DELETE:", dbErr.message);
    }

    deleteMemoryBlog(id || slug);
    return NextResponse.json({ success: true, message: "Blog post removed." });
  } catch (err) {
    console.error("Error in DELETE /api/blogs:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
