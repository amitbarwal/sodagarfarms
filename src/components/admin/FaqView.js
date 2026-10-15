"use client";

import React, { useState, useEffect } from "react";
import {
  HelpCircle,
  Plus,
  Search,
  Edit3,
  Trash2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Tag,
  X,
  Save,
} from "lucide-react";

export default function FaqView({ triggerNotice }) {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("Purity & Quality");
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    "All",
    "Purity & Quality",
    "Beekeeping & Origin",
    "Orders & Shipping",
    "Storage & Care",
  ];

  const fetchFaqs = async () => {
    try {
      const res = await fetch("/api/faqs");
      const data = await res.json();
      if (data.faqs && Array.isArray(data.faqs)) {
        setFaqs(data.faqs);
      }
    } catch (err) {
      console.error("Failed to fetch FAQs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleOpenAdd = () => {
    setEditingFaq(null);
    setQuestion("");
    setAnswer("");
    setCategory("Purity & Quality");
    setShowModal(true);
  };

  const handleOpenEdit = (faq) => {
    setEditingFaq(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setCategory(faq.category || "Purity & Quality");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;
    setSubmitting(true);

    try {
      if (editingFaq) {
        const id = editingFaq._id || editingFaq.id;
        const res = await fetch("/api/faqs", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id,
            question: question.trim(),
            answer: answer.trim(),
            category,
          }),
        });
        const data = await res.json();
        if (data.success) {
          triggerNotice && triggerNotice("FAQ updated successfully!");
          fetchFaqs();
          setShowModal(false);
        }
      } else {
        const res = await fetch("/api/faqs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: question.trim(),
            answer: answer.trim(),
            category,
          }),
        });
        const data = await res.json();
        if (data.success) {
          triggerNotice && triggerNotice("New FAQ added successfully!");
          fetchFaqs();
          setShowModal(false);
        }
      }
    } catch (err) {
      console.error("FAQ save error:", err);
      alert("Failed to save FAQ.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (faq) => {
    const id = faq._id || faq.id;
    if (!confirm(`Are you sure you want to delete this FAQ?\n"${faq.question}"`)) return;

    try {
      const res = await fetch(`/api/faqs?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        triggerNotice && triggerNotice("FAQ deleted.");
        setFaqs((prev) => prev.filter((f) => (f._id || f.id) !== id));
      }
    } catch (err) {
      console.error("Delete FAQ error:", err);
    }
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCat = selectedCategory === "All" || faq.category === selectedCategory;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      faq.question?.toLowerCase().includes(term) ||
      faq.answer?.toLowerCase().includes(term) ||
      faq.category?.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Frequently Asked Questions (FAQ)
            </h2>
            <span className="text-xs bg-[#C69214]/15 text-[#8B6407] font-bold px-2.5 py-0.5 rounded-full border border-[#C69214]/30">
              {faqs.length} Questions
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Manage customer guidance regarding pure honey, crystallization, nomadic apiaries, and delivery
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#063A23] flex items-center gap-1.5 shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#063A23]/10 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#4E6558] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search FAQs by question or keyword..."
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

      {/* FAQs Accordion / List */}
      {loading ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#063A23]/10">
          <p className="text-sm text-[#4E6558]">Loading FAQs...</p>
        </div>
      ) : filteredFaqs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#063A23]/10 p-8 space-y-2">
          <HelpCircle className="w-10 h-10 text-[#C69214]/50 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-[#063A23]">No FAQs Found</h3>
          <p className="text-xs text-[#4E6558]">Click &quot;Add FAQ&quot; above to create your first question.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const id = faq._id || faq.id;
            const isExpanded = expandedId === id;

            return (
              <div
                key={id}
                className="bg-white rounded-2xl border border-[#063A23]/10 p-4 transition-all shadow-xs hover:border-[#C69214]/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : id)}
                    className="flex-1 cursor-pointer select-none space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#C69214]/10 text-[#8B6407] px-2 py-0.5 rounded-md">
                        {faq.category || "General"}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#063A23] hover:text-[#8B6407] transition-colors">
                      {faq.question}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    <button
                      onClick={() => handleOpenEdit(faq)}
                      className="p-1.5 rounded-lg text-[#4E6558] hover:text-[#063A23] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                      title="Edit question"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(faq)}
                      className="p-1.5 rounded-lg text-[#4E6558] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : id)}
                      className="p-1.5 rounded-lg text-[#4E6558] hover:text-[#063A23] hover:bg-[#FAF8F5] cursor-pointer"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-[#063A23]/10 text-xs sm:text-sm text-[#4E6558] leading-relaxed bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit FAQ Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-lg w-full p-6 text-[#063A23] shadow-2xl relative space-y-4">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] text-[#C69214] font-extrabold uppercase tracking-widest block">
                Knowledge Base
              </span>
              <h3 className="text-xl font-serif font-bold text-[#063A23]">
                {editingFaq ? "Edit FAQ" : "Add New Question & Answer"}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs"
                >
                  <option value="Purity & Quality">Purity &amp; Quality</option>
                  <option value="Beekeeping & Origin">Beekeeping &amp; Origin</option>
                  <option value="Orders & Shipping">Orders &amp; Shipping</option>
                  <option value="Storage & Care">Storage &amp; Care</option>
                </select>
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Question *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Why does raw unpasteurized honey crystallize?"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs font-medium"
                />
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Answer *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Provide clear, authoritative explanation..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-3.5 py-2.5 outline-none shadow-2xs leading-relaxed"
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
                  {submitting ? "Saving..." : editingFaq ? "Save Changes" : "Add FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
