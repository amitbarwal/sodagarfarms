"use client";

import React, { useState } from "react";
import {
  Layers,
  ShieldCheck,
  Calendar,
  Sparkles,
  Plus,
  CheckCircle2,
  FileText,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

export default function HarvestsView() {
  const [batches, setBatches] = useState([
    {
      batchId: "SF-2026-JJ01",
      varietyName: "Indian Jujube Honey",
      floralSource: "Pure Indian Jujube Blossom (Ziziphus mauritiana)",
      region: "Fatehabad, Haryana Apiary Reserve",
      harvestDate: "Autumn Harvest 2026",
      purityScore: 100.0,
      moistureLevel: "< 18%",
      pollenDensity: "Monofloral Jujube Pollen Dominant",
      bottledUnits: 450,
      remainingStock: 180,
      status: "Certified Laboratory Pure",
    },
    {
      batchId: "SF-2026-RW02",
      varietyName: "Indian Rosewood Honey",
      floralSource: "Dalbergia sissoo (Sheesham Blossom)",
      region: "Northern Forest Woodlands",
      harvestDate: "Spring Nectar Harvest",
      purityScore: 100.0,
      moistureLevel: "< 18%",
      pollenDensity: "Monofloral Sheesham Pollen",
      bottledUnits: 320,
      remainingStock: 95,
      status: "Certified Laboratory Pure",
    },
    {
      batchId: "SF-2026-HM03",
      varietyName: "Himalayan Multi Flora Honey",
      floralSource: "Wild Himalayan Meadows & Alpine Herbs",
      region: "High-Altitude Himalayan Valley",
      harvestDate: "Late Summer Harvest",
      purityScore: 100.0,
      moistureLevel: "< 18%",
      pollenDensity: "Wild Himalayan Polyfloral Matrix",
      bottledUnits: 380,
      remainingStock: 140,
      status: "Certified Laboratory Pure",
    },
    {
      batchId: "SF-2026-MH04",
      varietyName: "Mustard Honey",
      floralSource: "Brassica juncea (Winter Mustard Blossom)",
      region: "Organic Mustard Fields",
      harvestDate: "Winter Cold Harvest",
      purityScore: 100.0,
      moistureLevel: "< 18%",
      pollenDensity: "Brassica Pollen Dominant",
      bottledUnits: 500,
      remainingStock: 210,
      status: "Naturally Crystallizing",
    },
    {
      batchId: "SF-2026-EH05",
      varietyName: "Eucalyptus Honey",
      floralSource: "Eucalyptus Tree Blossoms",
      region: "Pristine Forest Apiary Reserve",
      harvestDate: "Seasonal Woodland Harvest",
      purityScore: 100.0,
      moistureLevel: "< 18%",
      pollenDensity: "Eucalyptus Dominant Profile",
      bottledUnits: 290,
      remainingStock: 115,
      status: "Certified Laboratory Pure",
    },
  ]);

  const [showAddBatchModal, setShowAddBatchModal] = useState(false);
  const [newBatchId, setNewBatchId] = useState("SF-2026-H06");
  const [newVariety, setNewVariety] = useState("Indian Jujube Honey");
  const [newRegion, setNewRegion] = useState("Fatehabad, Haryana Apiary Reserve");
  const [newPurity, setNewPurity] = useState(99.9);
  const [newMoisture, setNewMoisture] = useState("17.0%");
  const [newUnits, setNewUnits] = useState(300);

  const handleAddBatch = (e) => {
    e.preventDefault();
    const newEntry = {
      batchId: newBatchId,
      varietyName: newVariety,
      floralSource: "Single-Origin Controlled Apiary",
      region: newRegion,
      harvestDate: "Current Season Extraction",
      purityScore: Number(newPurity) || 99.8,
      moistureLevel: newMoisture,
      pollenDensity: "NMR Verified Pollen Matrix",
      bottledUnits: Number(newUnits) || 250,
      remainingStock: Number(newUnits) || 250,
      status: "Certified Laboratory Pure",
    };
    setBatches([newEntry, ...batches]);
    setShowAddBatchModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-serif font-bold text-[#063A23]">
              Harvest Batches &amp; NMR Purity Records
            </h2>
            <span className="text-xs bg-[#146338]/10 text-[#146338] font-bold px-2.5 py-0.5 rounded-full border border-[#146338]/20">
              {batches.length} Batches Tracked
            </span>
          </div>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Full traceability from nomadic hive locations to NMR laboratory purity certification
          </p>
        </div>

        <button
          onClick={() => setShowAddBatchModal(true)}
          className="btn-gold px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Harvest Batch</span>
        </button>
      </div>

      {/* KPI Specs Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">Apiary Locations</span>
          <span className="text-2xl font-serif font-bold text-[#063A23] block mt-1">
            4 Nomad Zones
          </span>
          <span className="text-[11px] text-[#146338] block mt-0.5">Shivalik, Kashmir, Punjab</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">NMR Purity Verification</span>
          <span className="text-2xl font-serif font-bold text-[#146338] block mt-1">
            99.9% Average
          </span>
          <span className="text-[11px] text-[#146338] block mt-0.5">Zero added sugar / syrup</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">Average Moisture</span>
          <span className="text-2xl font-serif font-bold text-[#C69214] block mt-1">
            16.9%
          </span>
          <span className="text-[11px] text-[#8B6407] block mt-0.5">Below 18% export grade</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#063A23]/10 shadow-xs">
          <span className="text-xs text-[#4E6558] block">Available Glass Jars</span>
          <span className="text-2xl font-serif font-bold text-[#063A23] block mt-1">
            {batches.reduce((acc, b) => acc + b.remainingStock, 0)} Units
          </span>
          <span className="text-[11px] text-[#4E6558] block mt-0.5">Ready for dispatch</span>
        </div>
      </div>

      {/* Batches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {batches.map((batch) => (
          <div
            key={batch.batchId}
            className="bg-white rounded-2xl border border-[#063A23]/10 p-5 space-y-4 shadow-xs hover:border-[#C69214]/40 transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#063A23]/10 text-[#063A23]">
                  Batch #{batch.batchId}
                </span>
                <h3 className="font-serif font-bold text-base text-[#063A23] mt-2">
                  {batch.varietyName}
                </h3>
                <p className="text-xs text-[#4E6558]">{batch.floralSource}</p>
              </div>

              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#146338]/10 text-[#146338] text-[10px] font-bold border border-[#146338]/20 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{batch.purityScore}% NMR Pure</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#FAF8F5] text-xs text-[#4E6558]">
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#063A23]">Harvest Region</span>
                <span className="text-[#063A23] font-medium">{batch.region}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#063A23]">Moisture Content</span>
                <span className="text-[#063A23] font-medium">{batch.moistureLevel} (Raw Grade)</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#063A23]">Extraction Period</span>
                <span className="text-[#063A23] font-medium">{batch.harvestDate}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-[#063A23]">Inventory Status</span>
                <span className="text-[#146338] font-bold">
                  {batch.remainingStock} / {batch.bottledUnits} jars left
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-[#063A23]/10">
              <span className="text-[11px] text-[#4E6558] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#146338]" />
                Unheated &bull; Unfiltered &bull; Glass Bottled
              </span>
              <span className="text-[10px] font-bold text-[#C69214] uppercase tracking-wider">
                Full Certificate on File
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Batch Modal */}
      {showAddBatchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-md w-full p-6 text-[#063A23] space-y-4 shadow-2xl relative">
            <h3 className="text-xl font-serif font-bold text-[#063A23]">
              Record New Harvest Batch
            </h3>
            <p className="text-xs text-[#4E6558]">
              Add NMR lab tested batch details for traceability and customer certificates.
            </p>

            <form onSubmit={handleAddBatch} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Batch Code</label>
                <input
                  type="text"
                  required
                  value={newBatchId}
                  onChange={(e) => setNewBatchId(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                />
              </div>

              <div>
                <label className="block text-[#063A23] font-semibold mb-1">Honey Variety</label>
                <input
                  type="text"
                  required
                  value={newVariety}
                  onChange={(e) => setNewVariety(e.target.value)}
                  className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Harvest Region</label>
                  <input
                    type="text"
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">NMR Score (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newPurity}
                    onChange={(e) => setNewPurity(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Moisture %</label>
                  <input
                    type="text"
                    value={newMoisture}
                    onChange={(e) => setNewMoisture(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#063A23] font-semibold mb-1">Bottled Jars</label>
                  <input
                    type="number"
                    value={newUnits}
                    onChange={(e) => setNewUnits(e.target.value)}
                    className="w-full bg-white border border-[#063A23]/15 rounded-xl px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddBatchModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#063A23]/15 text-xs text-[#4E6558]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-gold px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider"
                >
                  Save Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
