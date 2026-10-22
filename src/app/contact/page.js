"use client";

import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2, Clock, Sparkles } from "lucide-react";
import gsap from "gsap";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export default function ContactPage() {
  const headerRef = useRef(null);
  const { settings, cleanPhone } = useStoreSettings();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Order Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          type: "enquiry",
          source: "Website Contact Form",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(data.error || "Could not submit enquiry. Please try again.");
      }
    } catch (err) {
      console.error("Contact submission error:", err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const faqs = [
    {
      q: "Where are the Sodagar Farms apiaries located?",
      a: "Our apiaries are nomadic! We maintain base orchards along the pristine Shivalik foothills of Himachal and Punjab, and migrate wooden hives into the high-altitude Kashmir valleys during the wild acacia blossoming season.",
    },
    {
      q: "Do you ship to all pincodes in India?",
      a: "Yes, we ship nationwide across India using insured express glass-safe couriers. Free delivery applies automatically to all orders above ₹999.",
    },
    {
      q: "Can I order custom hampers or bulk corporate gifting?",
      a: "Absolutely! We curate bespoke raw honeycomb gift boxes and custom engraved wooden boxes for weddings, corporate gifting, and private wellness retreats.",
    },
    {
      q: "How can I inspect the laboratory certificate of my batch?",
      a: "Every single glass jar of Sodagar honey features a batch code and QR sticker on the lid. Scanning it brings up the independent accredited laboratory test certificates.",
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#FAF8F5] text-[#063A23]">
      <Navbar />

      <main className="flex-1">
        {/* Header Hero */}
        <section className="pt-20 sm:pt-28 lg:pt-32 pb-10 sm:pb-16 bg-[#F5F2EB] border-b border-[#063A23]/10 relative overflow-hidden">
          <div className="ambient-glow top-1/4 -left-24 sm:-left-32 w-72 sm:w-96 h-72 sm:h-96 bg-[#C69214]/10 blur-3xl" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div ref={headerRef} className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/90 border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-xs">
                <MessageSquare className="w-3.5 h-3.5 text-[#146338]" />
                <span>We Love Hearing From You</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#063A23] tracking-tight leading-tight">
                Connect with {settings.farmName || "Sodagar Farms"}
              </h1>
              <p className="text-[#4E6558] text-xs sm:text-sm md:text-base leading-relaxed px-2 max-w-2xl mx-auto">
                Have questions about our nomadic beekeeping, need help with an order, or interested in bulk artisanal gifting?
                Reach out to our apiary team directly.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Layout */}
        <section className="py-20 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

              {/* Left Contact Information Cards */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#063A23] mb-2">
                    Direct Apiary Channels
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4E6558] leading-relaxed">
                    Our team is available Monday through Saturday to answer questions regarding hive health, seasonal harvest timelines, and order status.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="glass-panel p-5 rounded-2xl flex items-start gap-4 hover:border-[#C69214]/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] text-[#8B6407] border border-[#C69214]/30 flex items-center justify-center shrink-0 shadow-xs">
                      <Mail className="w-5 h-5 text-[#8B6407]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#063A23]">Email Inquiries</h4>
                      <p className="text-xs text-[#4E6558] mt-0.5">
                        <a
                          href={`mailto:${settings.email || "orders@sodagarfarms.com"}`}
                          className="hover:text-[#C69214] transition-colors"
                        >
                          {settings.email || "orders@sodagarfarms.com"}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-2xl flex items-start gap-4 hover:border-[#C69214]/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] text-[#146338] border border-[#146338]/30 flex items-center justify-center shrink-0 shadow-xs">
                      <Phone className="w-5 h-5 text-[#146338]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#063A23]">Customer Care &amp; WhatsApp</h4>
                      <p className="text-xs text-[#4E6558] mt-0.5 font-mono">
                        <a
                          href={`tel:${settings.phone || "+919876543210"}`}
                          className="hover:text-[#146338] transition-colors"
                        >
                          {settings.phone || "+91 98765 43210"}
                        </a>
                      </p>
                      <p className="text-[11px] text-[#8B6407] mt-1 font-medium">WhatsApp direct ordering available</p>
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-2xl flex items-start gap-4 hover:border-[#C69214]/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] text-[#8B6407] border border-[#C69214]/30 flex items-center justify-center shrink-0 shadow-xs">
                      <MapPin className="w-5 h-5 text-[#8B6407]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#063A23]">Apiary Headquarters</h4>
                      <p className="text-xs text-[#4E6558] mt-0.5 leading-relaxed">
                        {settings.address || "Sodagar Farms, Tohana, Haryana, India"}
                      </p>
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-2xl flex items-start gap-4 hover:border-[#C69214]/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] text-[#146338] border border-[#146338]/30 flex items-center justify-center shrink-0 shadow-xs">
                      <Clock className="w-5 h-5 text-[#146338]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#063A23]">Hours of Operation</h4>
                      <p className="text-xs text-[#4E6558] mt-0.5">{settings.operatingHours || "Mon – Sat: 9:00 AM – 5:00 PM IST"}</p>
                      <p className="text-[11px] text-[#4E6558]">Closed on Sundays &amp; National Holidays</p>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp Action */}
                <a
                  href={`https://wa.me/91${cleanPhone || "9876543210"}?text=${encodeURIComponent(
                    `Hi ${settings.farmName || "Sodagar Farms"}, I would like to inquire about pure raw honey!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>

              {/* Right Interactive Contact Form */}
              <div className="lg:col-span-7">
                <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-[#063A23]/10 shadow-xl">
                  {submitted ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-[#146338]/10 border border-[#146338] text-[#146338] flex items-center justify-center mx-auto text-3xl">
                        <CheckCircle2 className="w-8 h-8 text-[#146338]" />
                      </div>
                      <h4 className="text-2xl font-serif font-bold text-[#063A23]">
                        Message Received with Gratitude!
                      </h4>
                      <p className="text-xs sm:text-sm text-[#4E6558] max-w-sm mx-auto leading-relaxed">
                        Thank you for reaching out to Sodagar Farms. One of our beekeeping family members will respond within 24 hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: "", email: "", phone: "", subject: "Order Inquiry", message: "" });
                        }}
                        className="px-6 py-2.5 rounded-xl btn-gold text-xs uppercase font-bold tracking-wider transition-all shadow-sm"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <span className="text-[11px] text-[#8B6407] font-bold tracking-widest uppercase">
                          Get In Touch
                        </span>
                        <h3 className="text-2xl font-serif font-bold text-[#063A23]">
                          Send Us a Note
                        </h3>
                        <p className="text-xs text-[#4E6558] mt-1">
                          Fill out the form below and we will get back to you promptly.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#063A23] mb-1.5">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Priya Sharma"
                            className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-2.5 text-xs text-[#063A23] outline-none shadow-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[#063A23] mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="priya@example.com"
                            className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-2.5 text-xs text-[#063A23] outline-none shadow-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#063A23] mb-1.5">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                            className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-2.5 text-xs text-[#063A23] outline-none shadow-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[#063A23] mb-1.5">
                            Inquiry Type
                          </label>
                          <select
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-2.5 text-xs text-[#063A23] outline-none shadow-xs cursor-pointer"
                          >
                            <option value="Order Inquiry">Order Status &amp; Tracking</option>
                            <option value="Product Question">Honey Purity &amp; Lab Testing Question</option>
                            <option value="Bulk & Corporate Gifting">Bulk &amp; Corporate Gifting</option>
                            <option value="Apiary Visit">Apiary Visit Inquiry</option>
                            <option value="Other">Other Query</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#063A23] mb-1.5">
                          Your Message *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="How can our beekeeping team help you today?"
                          className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-xl px-4 py-3 text-xs text-[#063A23] outline-none resize-none shadow-xs"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl btn-gold text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99]"
                      >
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-20 bg-[#F5F2EB] border-t border-[#063A23]/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12 space-y-2">
              <span className="text-xs font-bold text-[#8B6407] uppercase tracking-wider">
                Common Inquiries
              </span>
              <h3 className="text-3xl font-serif font-bold text-[#063A23]">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl">
                  <h4 className="font-serif font-bold text-base text-[#063A23] mb-2">
                    {faq.q}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4E6558] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
