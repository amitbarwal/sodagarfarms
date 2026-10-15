"use client";

import React, { useState } from "react";
import { X, FileText } from "lucide-react";

function NotesModalContent({ lead, onClose, onSaveNotes }) {
  const [text, setText] = useState(lead?.notes || "");

  const handleSave = () => {
    onSaveNotes(lead._id, text);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#FAF8F5] border border-[#063A23]/15 rounded-3xl max-w-md w-full p-6 text-[#063A23] space-y-4 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-xl hover:bg-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="text-[10px] text-[#C69214] font-extrabold tracking-widest uppercase block">
            Internal Communication Log
          </span>
          <h3 className="text-xl font-serif font-bold text-[#063A23]">
            Notes for {lead.customerName}
          </h3>
          <p className="text-xs text-[#4E6558] mt-0.5">
            Phone: <span className="font-mono text-[#063A23]">{lead.phone}</span> &bull; {lead.productName}
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#063A23]">
            Customer Conversation / Fulfillment Notes:
          </label>
          <textarea
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Spoke to customer on phone. Confirmed delivery for Thursday morning. Requested extra bubble wrap..."
            className="w-full bg-white border border-[#063A23]/15 focus:border-[#C69214] rounded-2xl p-3.5 text-xs text-[#063A23] outline-none resize-none shadow-2xs leading-relaxed"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#063A23]/15 text-xs text-[#4E6558] hover:text-[#063A23]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="btn-gold px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
          >
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
}

export default function NotesModal({
  lead,
  isOpen,
  onClose,
  onSaveNotes,
}) {
  if (!isOpen || !lead) return null;

  return (
    <NotesModalContent
      key={lead._id}
      lead={lead}
      onClose={onClose}
      onSaveNotes={onSaveNotes}
    />
  );
}
