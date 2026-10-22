"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { HelpCircle, ChevronDown, Sparkles, MessageSquare, ArrowRight } from "lucide-react";

export default function FaqSection() {
  const [faqs, setFaqs] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaqId, setOpenFaqId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Default fallback FAQs if API is pending
  const defaultFaqs = [
    {
      id: "faq_1",
      question: "Where are the Sodagar Farms apiaries located and how do you harvest?",
      answer: "Our apiaries are nomadic! We move our wooden bee colonies seasonally along the pristine Shivalik foothills of Himachal Pradesh, Punjab, and high-altitude Kashmir valleys following natural wild bloom flushes without any synthetic intervention.",
      category: "Apiary & Harvest",
    },
    {
      id: "faq_2",
      question: "Is your honey 100% pure raw and unheated?",
      answer: "Yes, absolutely. Every batch is cold-extracted below 40°C (the hive's natural temperature) and coarse cloth-filtered. We never pasteurize or micro-filter, leaving all active living invertase enzymes and beneficial raw pollens 100% intact.",
      category: "Purity & Quality",
    },
    {
      id: "faq_3",
      question: "Why does my honey form crystals or turn semi-solid at the bottom?",
      answer: "Crystallization is the single most definitive sign of 100% genuine raw unpasteurized honey. Glucose naturally binds around microscopic pollen particles. Industrial syrups with synthetic corn/rice sugar never crystallize because they lack natural pollen.",
      category: "Purity & Quality",
    },
    {
      id: "faq_4",
      question: "Do you use plastic bottles or lead-free glass jars?",
      answer: "Raw honey is naturally acidic (pH 3.4 - 6.1) and can leach toxins from cheap plastics. Every harvest of Sodagar Farms is vacuum-sealed in lead-free recyclable glass jars to preserve botanical aroma and freshness.",
      category: "Purity & Quality",
    },
    {
      id: "faq_5",
      question: "How do I request an order or get delivery across India?",
      answer: "Simply click 'Request Order' on any product card or contact our team via WhatsApp. We ship nationwide across India using insured express glass-safe couriers. Free delivery applies automatically to all orders above ₹999.",
      category: "Ordering & Delivery",
    },
    {
      id: "faq_6",
      question: "What lab tests are performed on each batch?",
      answer: "Every single harvest reserve undergoes independent accredited laboratory testing, LC-IRMS (C4/C3 sugar profile), and SMR/TMR foreign syrup testing to guarantee absolute purity before release.",
      category: "Purity & Quality",
    },
  ];

  useEffect(() => {
    async function loadFaqs() {
      try {
        const res = await fetch("/api/faqs");
        if (res.ok) {
          const data = await res.json();
          if (data.faqs && Array.isArray(data.faqs) && data.faqs.length > 0) {
            setFaqs(data.faqs);
            setOpenFaqId(data.faqs[0]._id || data.faqs[0].id);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback default
      }
      setFaqs(defaultFaqs);
      setOpenFaqId(defaultFaqs[0].id);
      setLoading(false);
    }
    loadFaqs();
  }, []);

  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category || "General")))];

  const filteredFaqs = faqs.filter((faq) => {
    if (activeCategory === "All") return true;
    return (faq.category || "General") === activeCategory;
  });

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] relative overflow-hidden border-t border-[#063A23]/10">
      {/* Decorative Blur Backgrounds with mobile performance class */}
      <div className="ambient-glow top-1/4 -right-24 sm:-right-32 w-64 sm:w-80 h-64 sm:h-80 bg-[#C69214]/10 blur-3xl" />
      <div className="ambient-glow bottom-1/4 -left-24 sm:-left-32 w-64 sm:w-80 h-64 sm:h-80 bg-[#146338]/10 blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
            <span>Honest Answers &amp; Education</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#063A23] tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#4E6558] max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our raw nomadic harvesting, lab purity testing, crystallization science, and glass jar delivery.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3 sm:pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-all cursor-pointer min-h-[36px] ${
                  activeCategory === cat
                    ? "bg-[#063A23] text-white shadow-sm font-bold"
                    : "bg-white text-[#4E6558] border border-[#063A23]/10 hover:border-[#C69214] hover:text-[#063A23]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 sm:space-y-3.5">
          {filteredFaqs.map((faq) => {
            const id = faq._id || faq.id;
            const isOpen = openFaqId === id;

            return (
              <div
                key={id}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? "bg-white border-[#C69214]/50 shadow-md shadow-[#C69214]/5"
                    : "bg-white/80 border-[#063A23]/10 hover:border-[#C69214]/30 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(id)}
                  className="w-full text-left p-4 sm:p-6 flex items-center justify-between gap-3 sm:gap-4 cursor-pointer min-h-[60px]"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-[#FAF8F5] border border-[#063A23]/10 text-[#C69214] font-serif font-bold text-xs flex items-center justify-center shrink-0">
                      Q
                    </span>
                    <span className="font-serif font-bold text-sm sm:text-base text-[#063A23] leading-snug">
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#063A23] text-white" : "bg-[#FAF8F5] text-[#4E6558]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-[#4E6558] leading-relaxed border-t border-[#063A23]/5 space-y-3 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                    {faq.category && (
                      <div className="pt-1">
                        <span className="inline-block text-[10px] font-bold text-[#8B6407] bg-[#C69214]/10 px-2.5 py-0.5 rounded-full border border-[#C69214]/20 uppercase tracking-wider">
                          {faq.category}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Ask Question Card */}
        <div className="mt-10 sm:mt-12 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-[#063A23]/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-serif font-bold text-base sm:text-lg text-[#063A23]">
              Have a question not listed here?
            </h4>
            <p className="text-xs sm:text-sm text-[#4E6558]">
              Connect directly with our apiary beekeepers and certified testing specialists.
            </p>
          </div>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm transition-all shrink-0 cursor-pointer min-h-[44px]"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask A Question</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
