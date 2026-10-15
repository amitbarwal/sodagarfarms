"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  BookOpen,
  Plus,
  Search,
  Edit3,
  Trash2,
  ExternalLink,
  Calendar,
  Clock,
  User,
  Sparkles,
  X,
  Eye,
  CheckCircle2,
} from "lucide-react";

export default function BlogView({ triggerNotice }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("Honey & Health");
  const [author, setAuthor] = useState("Sodagar Farms Apiary Team");
  const [readTime, setReadTime] = useState("4 min read");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("/images/products/himalayan-multi-flora-honey-front.jpg");
  const [submitting, setSubmitting] = useState(false);

  // Article Reader Modal
  const [readingBlog, setReadingBlog] = useState(null);

  const categories = ["All", "Purity & Science", "Apiary Life", "Purity & Testing", "Honey & Health"];

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (data.posts && Array.isArray(data.posts)) {
        setBlogs(data.posts);
      }
    } catch (err) {
      console.error("Failed to load blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleOpenAdd = () => {
    setEditingBlog(null);
    setTitle("");
    setSlug("");
    setCategory("Honey & Health");
    setAuthor("Sodagar Farms Apiary Team");
    setReadTime("4 min read");
    setExcerpt("");
    setContent("");
    setCoverImage("/images/products/himalayan-multi-flora-honey-front.jpg");
    setShowModal(true);
  };

  const handleOpenEdit = (blog) => {
    setEditingBlog(blog);
    setTitle(blog.title);
    setSlug(blog.slug);
    setCategory(blog.category || "Honey & Health");
    setAuthor(blog.author || "Sodagar Farms Apiary Team");
    setReadTime(blog.readTime || "4 min read");
    setExcerpt(blog.excerpt);
    setContent(blog.content);
    setCoverImage(blog.coverImage || "/images/products/himalayan-multi-flora-honey-front.jpg");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSubmitting(true);

    const generatedSlug = slug.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    try {
      if (editingBlog) {
        const id = editingBlog._id || editingBlog.id;
        const res = await fetch("/api/blogs", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id,
            title: title.trim(),
            slug: generatedSlug,
            category,
            author,
            readTime,
            excerpt: excerpt.trim(),
            content: content.trim(),
            coverImage,
          }),
        });
        const data = await res.json();
        if (data.success) {
          triggerNotice && triggerNotice("Article updated successfully!");
          fetchBlogs();
          setShowModal(false);
        }
      } else {
        const res = await fetch("/api/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: title.trim(),
            slug: generatedSlug,
            category,
            author,
            readTime,
            excerpt: excerpt.trim(),
            content: content.trim(),
            coverImage,
          }),
        });
        const data = await res.json();
        if (data.success) {
          triggerNotice && triggerNotice("New blog article published!");
          fetchBlogs();
          setShowModal(false);
        }
      }
    } catch (err) {
      console.error("Blog save error:", err);
      alert("Failed to save article.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (blog) => {
    const id = blog._id || blog.id;
    if (!confirm(`Are you sure you want to delete article:\n"${blog.title}"?`)) return;

    try {
      const res = await fetch(`/api/blogs?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        triggerNotice && triggerNotice("Article deleted.");
        setBlogs((prev) => prev.filter((b) => (b._id || b.id) !== id));
      }
    } catch (err) {
      console.error("Delete blog error:", err);
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCat = selectedCategory === "All" || blog.category === selectedCategory;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      blog.title?.toLowerCase().includes(term) ||
      blog.excerpt?.toLowerCase().includes(term) ||
      blog.category?.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Honey Journal &amp; Educational Blog
            </h2>
            <span className="text-xs bg-[#C69214]/15 text-[#8B6407] font-bold px-2.5 py-0.5 rounded-full border border-[#C69214]/30">
              {blogs.length} Articles
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Educate customers on living enzymes, NMR testing, crystallization science, and nomadic harvesting
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#063A23] flex items-center gap-1.5 shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#4E6558] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search articles by title or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#FAF8F5] border border-[#063A23]/10 focus:border-[#C69214] rounded-xl text-xs text-[#063A23] outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#063A23] text-white"
                  : "bg-[#FAF8F5] text-[#4E6558] hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {loading ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#063A23]/10">
          <p className="text-sm text-[#4E6558]">Loading blog posts...</p>
        </div>
      ) : filteredBlogs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#063A23]/10 p-8 space-y-2">
          <BookOpen className="w-10 h-10 text-[#C69214]/50 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-[#063A23]">No Articles Found</h3>
          <p className="text-xs text-[#4E6558]">Click &quot;New Article&quot; to write your first honey story.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => {
            const id = blog._id || blog.id;

            return (
              <div
                key={id}
                className="bg-white rounded-3xl border border-[#063A23]/10 overflow-hidden hover:border-[#C69214]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Article Thumbnail */}
                  <div className="relative aspect-[16/9] w-full bg-[#FAF8F5]">
                    <Image
                      src={blog.coverImage || "/images/products/himalayan-multi-flora-honey-front.jpg"}
                      alt={blog.title}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 text-[10px] bg-white/95 backdrop-blur-xs font-bold text-[#063A23] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs border border-[#C69214]/30">
                      {blog.category || "Honey Science"}
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] text-[#4E6558]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#C69214]" />
                        {blog.publishedDate}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#146338]" />
                        {blog.readTime || "4 min"}
                      </span>
                    </div>

                    <h3
                      onClick={() => setReadingBlog(blog)}
                      className="font-serif font-bold text-base text-[#063A23] hover:text-[#8B6407] transition-colors cursor-pointer line-clamp-2"
                    >
                      {blog.title}
                    </h3>

                    <p className="text-xs text-[#4E6558] line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between border-t border-[#063A23]/5 mt-3">
                  <button
                    onClick={() => setReadingBlog(blog)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B6407] hover:underline cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Read Article</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(blog)}
                      className="p-1.5 rounded-lg text-[#4E6558] hover:text-[#063A23] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                      title="Edit article"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(blog)}
                      className="p-1.5 rounded-lg text-[#4E6558] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete article"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Article Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-2xl w-full p-6 sm:p-7 text-[#063A23] shadow-2xl relative space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] text-[#C69214] font-extrabold uppercase tracking-widest block">
                Editorial Journal
              </span>
              <h3 className="text-xl font-serif font-bold text-[#063A23]">
                {editingBlog ? "Edit Honey Article" : "Write New Honey Article"}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Why Real Raw Honey Crystallizes"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!editingBlog) {
                      setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
                    }
                  }}
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs font-serif font-bold text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 outline-none shadow-2xs"
                  >
                    <option value="Purity & Science">Purity &amp; Science</option>
                    <option value="Apiary Life">Apiary Life</option>
                    <option value="Purity & Testing">Purity &amp; Testing</option>
                    <option value="Honey & Health">Honey &amp; Health</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    placeholder="e.g. 5 min read"
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 outline-none shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Author Name</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Master Beekeeper"
                    className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3 py-2 outline-none shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Summary Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Brief preview of the article shown on cards..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Full Article Body *</label>
                <textarea
                  rows={8}
                  required
                  placeholder="Write full story or educational content. Supports markdown headers (###) and bullet points..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs leading-relaxed font-sans"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-[#063A23]/15 hover:bg-gray-100 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold px-5 py-2 rounded-xl font-bold uppercase tracking-wider text-[#063A23] cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Publishing..." : editingBlog ? "Update Article" : "Publish Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Article Reader Preview Modal */}
      {readingBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-[#C69214]/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-[#063A23] shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto space-y-5">
            <button
              onClick={() => setReadingBlog(null)}
              className="absolute top-4 right-4 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-full hover:bg-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-[11px] text-[#C69214] font-extrabold uppercase tracking-widest bg-[#C69214]/10 px-2.5 py-0.5 rounded-md">
                {readingBlog.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#063A23]">
                {readingBlog.title}
              </h2>
              <div className="flex items-center gap-4 text-xs text-[#4E6558] pt-1">
                <span>By {readingBlog.author || "Sodagar Farms"}</span>
                <span>•</span>
                <span>{readingBlog.publishedDate}</span>
                <span>•</span>
                <span>{readingBlog.readTime}</span>
              </div>
            </div>

            <div className="border-t border-[#063A23]/10 pt-4 text-xs sm:text-sm text-[#2C4236] leading-relaxed whitespace-pre-line space-y-3">
              {readingBlog.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
