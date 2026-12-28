"use client";

import {
  buildWhatsAppUrl,
  ENQUIRY_FORMATS,
  RASIKH_CONFIG,
  STONE_SPECIMENS,
} from "@/lib/rasikh/data";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Copy, MessageCircle, X } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

interface WhatsAppDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialStone?: string;
  initialNotes?: string;
}

const STONE_CHOICES = [
  ...STONE_SPECIMENS.map((s) => s.name),
  "Multiple / Custom",
];

export function WhatsAppDrawer({
  isOpen,
  onClose,
  initialStone = "",
  initialNotes = "",
}: WhatsAppDrawerProps) {
  const [name, setName] = useState("");
  const [stone, setStone] = useState(initialStone || STONE_SPECIMENS[0].name);
  const [format, setFormat] = useState<string>(ENQUIRY_FORMATS[0]);
  const [port, setPort] = useState("");
  const [notes, setNotes] = useState(initialNotes);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialStone) setStone(initialStone);
      if (initialNotes) setNotes(initialNotes);
    }
  }, [isOpen, initialStone, initialNotes]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const previewText = useMemo(() => {
    const parts = [
      `Stone: ${stone}`,
      `Format: ${format}`,
      port.trim() ? `Destination: ${port.trim()}` : null,
      name.trim() ? `From: ${name.trim()}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);
    return parts.join(" · ");
  }, [stone, format, port, name, notes]);

  const waHref = useMemo(
    () => buildWhatsAppUrl({ name, stone, format, port, notes }),
    [name, stone, format, port, notes]
  );

  const handleCopyMessage = async () => {
    try {
      const fullMessage = decodeURIComponent(waHref.split("?text=")[1] || "");
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rasikh-wa-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141A16]/45 backdrop-blur-sm"
          />

          {/* Sheet (mobile bottom sheet → desktop centered modal) */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="relative z-10 w-full sm:max-w-[500px] max-h-[90svh] overflow-y-auto rounded-t-[28px] sm:rounded-[26px] bg-[#F6F7F2] shadow-[0_30px_80px_-20px_rgba(20,26,22,0.45)] p-6 sm:p-7"
          >
            {/* Mobile drag handle indicator */}
            <div
              className="sm:hidden w-10 h-1 rounded-full bg-[#DCE2D8] mx-auto mb-4"
              aria-hidden="true"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="rasikh-wa-title"
                  className="rasikh-display text-[24px] font-bold text-[#141A16] leading-tight"
                >
                  WhatsApp Enquiry
                </h2>
                <p className="mt-1 text-[13.5px] text-[#4F5B52]">
                  Build your stone brief in seconds — opens directly in WhatsApp
                  (no server or login needed).
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="h-9 w-9 rounded-full bg-white text-[#4F5B52] hover:text-[#141A16] hover:bg-[#E9EFE5] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              {/* Stone variety selector */}
              <div>
                <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4F5B52] mb-2">
                  Stone Variety
                </label>
                <div className="flex flex-wrap gap-2">
                  {STONE_CHOICES.map((choice) => {
                    const active = stone === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setStone(choice)}
                        className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                          active
                            ? "bg-[#1E3021] text-[#F6F7F2] shadow-sm"
                            : "bg-white text-[#2A332D] hover:bg-[#E9EFE5]"
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Format selector */}
              <div>
                <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4F5B52] mb-2">
                  Required Format
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ENQUIRY_FORMATS.map((fmt) => {
                    const active = format === fmt;
                    return (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setFormat(fmt)}
                        className={`px-3.5 py-2.5 rounded-[12px] text-[12.5px] font-medium text-left transition-all cursor-pointer ${
                          active
                            ? "bg-[#E9EFE5] text-[#1E3021] ring-1 ring-[#4C6B46]/50"
                            : "bg-white text-[#4F5B52] hover:bg-white/80"
                        }`}
                      >
                        {fmt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional quick details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="rasikh-name"
                    className="block text-[12px] font-medium text-[#4F5B52] mb-1"
                  >
                    Your name / company
                  </label>
                  <input
                    id="rasikh-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Optional"
                    className="w-full h-11 rounded-[12px] bg-white px-3.5 text-[14px] text-[#141A16] placeholder:text-[#8E9A90] focus:outline-none focus:ring-2 focus:ring-[#4C6B46]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rasikh-port"
                    className="block text-[12px] font-medium text-[#4F5B52] mb-1"
                  >
                    Port / city
                  </label>
                  <input
                    id="rasikh-port"
                    type="text"
                    value={port}
                    onChange={(e) => setPort(e.target.value)}
                    placeholder="e.g. Dubai, Chennai"
                    className="w-full h-11 rounded-[12px] bg-white px-3.5 text-[14px] text-[#141A16] placeholder:text-[#8E9A90] focus:outline-none focus:ring-2 focus:ring-[#4C6B46]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rasikh-notes"
                  className="block text-[12px] font-medium text-[#4F5B52] mb-1"
                >
                  Quantity, thickness, or notes
                </label>
                <textarea
                  id="rasikh-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional — e.g. 20mm polished slabs, 1x20ft container"
                  className="w-full rounded-[12px] bg-white p-3.5 text-[14px] text-[#141A16] placeholder:text-[#8E9A90] resize-none focus:outline-none focus:ring-2 focus:ring-[#4C6B46]"
                />
              </div>

              {/* Compact live summary */}
              <div className="rounded-[12px] bg-[#E9EFE5]/80 px-3.5 py-2.5 text-[12px] text-[#2A332D] leading-relaxed">
                <span className="font-semibold text-[#1E3021]">Message: </span>
                {previewText}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setTimeout(onClose, 250)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-12 px-5 text-[14px] font-semibold shadow-[0_12px_26px_-10px_rgba(20,26,22,0.45)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#B9914A]" />
                  <span>Open WhatsApp ({RASIKH_CONFIG.whatsappDisplay})</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#E9EFE5] text-[#141A16] h-12 px-4 text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#4C6B46]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#4F5B52]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
