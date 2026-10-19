"use client";

import React, { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Lock, FileText, CheckCircle, Truck, AlertCircle } from "lucide-react";
import gsap from "gsap";
import { useStoreSettings } from "@/context/StoreSettingsContext";

export default function PrivacyPolicyPage() {
  const headerRef = useRef(null);
  const { settings } = useStoreSettings();

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#FAF8F5] text-[#063A23]">
      <Navbar />

      <main className="flex-1">
        {/* Header Hero */}
        <section className="pt-32 pb-16 bg-[#F5F2EB] border-b border-[#063A23]/10 relative overflow-hidden">
          <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#C69214]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div ref={headerRef} className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-xs">
                <Shield className="w-3.5 h-3.5 text-[#146338]" />
                <span>Customer Trust &amp; Transparency</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#063A23] tracking-tight">
                Privacy Policy &amp; Terms
              </h1>
              <p className="text-[#4E6558] text-sm sm:text-base leading-relaxed">
                At Sodagar Farms, we respect both the delicate nature of the honeybee and the privacy of our customers.
                Here is our transparent commitment to your personal data and purchase security.
              </p>
              <p className="text-xs text-[#8B6407] font-medium">
                Last Updated: October 2026 • FSSAI License Reg. Compliant
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 bg-[#FAF8F5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#063A23]/10 shadow-xl space-y-10 text-sm leading-relaxed text-[#4E6558]">
              
              {/* Section 1 */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-[#063A23]">
                  <Lock className="w-5 h-5 text-[#C69214]" />
                  <h2 className="text-xl font-serif font-bold text-[#063A23]">
                    1. Information We Collect
                  </h2>
                </div>
                <p>
                  When you visit or purchase from <strong>sodagarfarms.com</strong>, we collect necessary personal details
                  required strictly to process and deliver your artisanal honey orders:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#4E6558]">
                  <li><strong>Contact Details:</strong> Your full name, delivery address, pincode, phone number, and email.</li>
                  <li><strong>Order History:</strong> Information on purchased honey varieties, batch numbers, and jar weights.</li>
                  <li><strong>Technical Logs:</strong> Device IP, browser type, and anonymous analytics solely used to improve storefront loading speed.</li>
                </ul>
              </div>

              {/* Section 2 */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-[#063A23]">
                  <FileText className="w-5 h-5 text-[#146338]" />
                  <h2 className="text-xl font-serif font-bold text-[#063A23]">
                    2. How We Use &amp; Protect Your Data
                  </h2>
                </div>
                <p>
                  We treat your personal information with uncompromising integrity. Sodagar Farms will
                  <strong> never sell, rent, or trade your data to third-party marketing companies or brokers</strong>.
                  Your information is utilized solely for:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 text-xs text-[#063A23] font-medium flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#146338] shrink-0" />
                    <span>Dispatching insured glass shipments</span>
                  </div>
                  <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 text-xs text-[#063A23] font-medium flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#146338] shrink-0" />
                    <span>Real-time SMS &amp; WhatsApp tracking</span>
                  </div>
                  <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 text-xs text-[#063A23] font-medium flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#146338] shrink-0" />
                    <span>Batch NMR Certificate access</span>
                  </div>
                  <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#063A23]/10 text-xs text-[#063A23] font-medium flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#146338] shrink-0" />
                    <span>Order support and customer care</span>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-[#063A23]">
                  <Truck className="w-5 h-5 text-[#C69214]" />
                  <h2 className="text-xl font-serif font-bold text-[#063A23]">
                    3. Glass Packaging &amp; Breakage Replacement Guarantee
                  </h2>
                </div>
                <p>
                  Because raw honey is naturally acidic and leaches harmful chemicals from cheap plastics, Sodagar Farms exclusively
                  bottles all honey in heavy food-grade recyclable glass jars.
                </p>
                <p className="text-xs bg-[#FAF3DE] p-4 rounded-xl border border-[#C69214]/30 text-[#063A23]">
                  <strong>100% Transit Protection:</strong> In the rare event that a glass jar arrives cracked or damaged during transit,
                  simply send a photograph of the package to our WhatsApp support at {settings.phone || "+91 98765 43210"} within 48 hours of delivery.
                  We will immediately dispatch a fresh replacement jar at zero extra charge.
                </p>
              </div>

              {/* Section 4 */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-[#063A23]">
                  <AlertCircle className="w-5 h-5 text-[#146338]" />
                  <h2 className="text-xl font-serif font-bold text-[#063A23]">
                    4. Returns &amp; Food Safety Standards
                  </h2>
                </div>
                <p>
                  As an artisanal, consumable food product sealed under strict FSSAI food hygiene conditions, opened honey jars
                  cannot be returned for resale. However, if you have any questions regarding your jar&rsquo;s aroma, floral crystallization,
                  or texture, our beekeeping experts are always on hand to assist and ensure complete satisfaction.
                </p>
              </div>

              {/* Section 5 */}
              <div className="space-y-3 pt-4 border-t border-[#063A23]/10">
                <h3 className="font-serif font-bold text-lg text-[#063A23]">
                  5. Contact Our Privacy Officer
                </h3>
                <p className="text-xs">
                  For questions regarding data privacy, account deletion, or regulatory FSSAI batch documents, write to us at:
                  <br />
                  <span className="font-semibold text-[#063A23]">Email: {settings.email || "orders@sodagarfarms.com"}</span>
                  <br />
                  <span className="text-[#4E6558]">{settings.address || "Sodagar Farms Apiaries, Shivalik Foothills, India"}</span>
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
