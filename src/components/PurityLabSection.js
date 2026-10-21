"use client";

import React, { useState } from "react";
import { ShieldCheck, FileText, CheckCircle, Award, Activity } from "lucide-react";

export default function PurityLabSection() {
  const [activeTab, setActiveTab] = useState("lab_test");

  const labTests = [
    {
      id: "lab_test",
      name: "Laboratory Purity Testing",
      badge: "Lab Certified",
      description:
        "Rigorous comprehensive testing conducted by accredited analytical laboratories. Tests verify 100% authenticity and mathematically rule out all forms of concealed sugar syrups (rice syrup, invert sugar, golden syrup) with 99.9% certainty.",
      metric: "Syrup Adulteration: 0.0%",
      status: "PASSED",
    },
    {
      id: "c4",
      name: "C3 / C4 Stable Isotope Test",
      badge: "Zero Corn/Cane",
      description:
        "Measures 13C/12C isotopic carbon ratios to detect any added cane sugar or corn syrup derived from C4 photosynthetic cycle plants.",
      metric: "C4 Plant Sugars: Not Detected",
      status: "PASSED",
    },
    {
      id: "hmf",
      name: "HMF Heat Degradation",
      badge: "Unheated Proof",
      description:
        "Hydroxymethylfurfural (HMF) increases dramatically when honey is pasteurized or boiled. Our cold-extracted honey maintains low HMF levels (< 15 mg/kg), proving live enzyme integrity.",
      metric: "HMF Level: 8.4 mg/kg (Max: 80)",
      status: "PASSED",
    },
    {
      id: "pollen",
      name: "Microscopic Melissopalynology",
      badge: "Authentic Flora",
      description:
        "Microscopic pollen grain analysis verifies the exact floral nectar sources and geographic origin, proving genuine single-source blossoms.",
      metric: "Pollen Density: > 120,000 grains/10g",
      status: "AUTHENTIC",
    },
  ];

  return (
    <section id="purity" className="py-24 bg-[#FAF8F5] text-[#063A23] relative border-b border-[#063A23]/10 overflow-hidden">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C69214]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-sm backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-[#146338]" />
            <span>Radical Purity Transparency</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#063A23] tracking-tight">
            Certified Pure. Every Single Batch.
          </h2>
          <p className="text-[#4E6558] text-sm sm:text-base leading-relaxed">
            Over 80% of commercial honey in global markets fails purity tests due to added sugar syrups.
            At Sodagar Farms, we subject every seasonal harvest to accredited international laboratory scrutiny.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Test Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {labTests.map((test) => (
              <button
                key={test.id}
                onClick={() => setActiveTab(test.id)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 flex items-start gap-4 cursor-pointer ${
                  activeTab === test.id
                    ? "bg-white border-[#C69214] shadow-lg shadow-[#C69214]/15 translate-x-1"
                    : "bg-white/70 border-[#063A23]/10 hover:border-[#C69214]/40 hover:bg-white text-[#4E6558]"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    activeTab === test.id
                      ? "btn-gold text-[#063A23] shadow-sm"
                      : "bg-[#FAF8F5] text-[#4E6558] border border-[#063A23]/10"
                  }`}
                >
                  <Activity className="w-5 h-5 text-[#8B6407]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-sm sm:text-base font-semibold ${
                        activeTab === test.id ? "text-[#063A23]" : "text-[#2D4B39]"
                      }`}
                    >
                      {test.name}
                    </h3>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#146338]/10 text-[#146338] border border-[#146338]/20">
                      {test.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#4E6558] mt-1.5 line-clamp-2 leading-relaxed">
                    {test.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Detailed Certificate View */}
          <div className="lg:col-span-7">
            <div className="glass-panel-gold rounded-3xl p-6 sm:p-8 shadow-xl relative border border-[#C69214]/35">
              {/* Certificate Header Banner */}
              <div className="flex items-center justify-between pb-6 border-b border-[#063A23]/10">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#C69214]/40 flex items-center justify-center text-[#8B6407] shadow-sm">
                    <Award className="w-6 h-6 text-[#C69214]" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg sm:text-xl text-[#063A23]">
                      Sodagar Analytical Quality Dossier
                    </h4>
                    <p className="text-xs text-[#4E6558] font-medium">
                      Batch ID: <span className="font-mono text-[#8B6407] font-bold">#SF-2026-SP1</span> • Intertek / NABL Accr.
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1 bg-[#146338]/10 border border-[#146338]/30 rounded-full text-[#146338] text-xs font-semibold">
                  <CheckCircle className="w-4 h-4 text-[#146338]" />
                  <span>100% Compliant</span>
                </div>
              </div>

              {/* Certificate Test Parameters Table */}
              <div className="py-6 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="bg-white/90 p-4 rounded-xl border border-[#063A23]/10 text-center shadow-xs">
                    <p className="text-[11px] text-[#4E6558] font-medium">Lab Analysis</p>
                    <p className="text-base font-serif font-bold text-[#146338] mt-1">Authentic</p>
                  </div>
                  <div className="bg-white/90 p-4 rounded-xl border border-[#063A23]/10 text-center shadow-xs">
                    <p className="text-[11px] text-[#4E6558] font-medium">C4 Cane Sugars</p>
                    <p className="text-base font-serif font-bold text-[#146338] mt-1">0.0%</p>
                  </div>
                  <div className="bg-white/90 p-4 rounded-xl border border-[#063A23]/10 text-center shadow-xs">
                    <p className="text-[11px] text-[#4E6558] font-medium">Moisture Level</p>
                    <p className="text-base font-serif font-bold text-[#8B6407] mt-1">17.1%</p>
                  </div>
                  <div className="bg-white/90 p-4 rounded-xl border border-[#063A23]/10 text-center shadow-xs">
                    <p className="text-[11px] text-[#4E6558] font-medium">Antibiotics</p>
                    <p className="text-base font-serif font-bold text-[#146338] mt-1">Zero</p>
                  </div>
                </div>

                <div className="bg-white/95 p-5 rounded-2xl border border-[#063A23]/10 text-xs text-[#2D4B39] space-y-2 shadow-xs">
                  <p className="font-semibold text-[#8B6407] flex items-center gap-2 text-sm">
                    <FileText className="w-4 h-4 text-[#C69214]" />
                    Laboratory Finding Summary:
                  </p>
                  <p className="leading-relaxed text-[#4E6558]">
                    The submitted sample exhibits characteristic aromatic chemical shifts consistent with pure,
                    unadulterated natural floral honey. No exogenous mono-, di-, or oligosaccharides detected.
                    Enzyme retention confirms extraction occurred at low ambient temperatures without thermal pasteurization.
                  </p>
                </div>
              </div>

              {/* Bottom Guarantee Banner */}
              <div className="pt-4 border-t border-[#063A23]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <span className="text-[#4E6558] text-center sm:text-left">
                  Every jar delivered includes a scannable QR code linking to its batch laboratory certificate.
                </span>
                <a
                  href="/products"
                  className="px-5 py-2.5 rounded-xl btn-gold text-xs font-bold tracking-wide transition-all shrink-0 shadow-sm"
                >
                  Taste The Difference
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
