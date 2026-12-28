"use client";

import { RASIKH_CONFIG } from "@/lib/rasikh/data";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { BrandMark } from "./BrandMark";

interface FooterPanoramaSectionProps {
  onOpenWhatsApp: () => void;
  onScrollTop: () => void;
}

export function FooterPanoramaSection({
  onOpenWhatsApp,
  onScrollTop,
}: FooterPanoramaSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(RASIKH_CONFIG.whatsappDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#F6F7F2] pt-24 sm:pt-32 lg:pt-40"
    >
      {/* Sweeping panoramic Karnataka granite hills rising from cream mist */}
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col justify-between">
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <img
            src="/rasikh/footer-panorama.webp"
            alt=""
            width={1800}
            height={1013}
            loading="lazy"
            className="rasikh-footer-bg w-full h-[112%] -mt-[2%] object-cover object-bottom"
          />
          {/* Seamless top fade directly into #F6F7F2 canvas */}
          <div
            className="absolute inset-x-0 top-0 h-[58%]"
            style={{
              background:
                "linear-gradient(to bottom, #F6F7F2 0%, rgba(246,247,242,0.88) 38%, rgba(246,247,242,0) 100%)",
            }}
          />
          {/* Subtle bottom contrast anchor for crisp footer text */}
          <div
            className="absolute inset-x-0 bottom-0 h-[28%]"
            style={{
              background:
                "linear-gradient(to top, rgba(16,22,18,0.62) 0%, rgba(16,22,18,0.22) 55%, rgba(16,22,18,0) 100%)",
            }}
          />
        </div>

        {/* Center closing CTA block */}
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center pt-4">
          <motion.h2
            initial={{ opacity: 1, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.2rem,5.2vw,3.9rem)] leading-[1.02] tracking-[-0.03em]"
          >
            Ready to source{" "}
            <span className="text-[#4C6B46]">real stone?</span>
          </motion.h2>

          <p className="mt-4 text-[15px] sm:text-[16.5px] text-[#3E4941] max-w-[44ch] mx-auto leading-relaxed">
            Share your preferred granite variety, finish, and port — we&apos;ll
            respond directly on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={onOpenWhatsApp}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-13 px-7 text-[15px] font-semibold shadow-[0_16px_34px_-12px_rgba(20,26,22,0.5)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7F2]"
            >
              <MessageCircle className="w-4 h-4 text-[#B9914A]" />
              <span>Start on WhatsApp</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-2 rounded-full rasikh-pill-surface h-13 px-5 text-[13.5px] font-semibold text-[#141A16] hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#4C6B46]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#4F5B52]" />
                  <span className="rasikh-mono text-[12.5px]">
                    {RASIKH_CONFIG.whatsappDisplay}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom bar with subtle frosted glass icon cluster (echoing reference bottom-right pills) */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-24 md:pb-8 pt-20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center sm:items-start gap-1 text-[#F6F7F2]">
            <div className="inline-flex items-center gap-2.5 bg-white/90 rounded-full px-3 py-1 shadow-sm">
              <BrandMark compact />
              <span className="text-[12.5px] font-semibold text-[#141A16]">
                {RASIKH_CONFIG.legalName}
              </span>
            </div>
            <p className="text-[11.5px] text-[#F6F7F2] bg-[#141A16]/55 backdrop-blur-sm px-3 py-1 rounded-full mt-1">
              {RASIKH_CONFIG.city} · {RASIKH_CONFIG.legalNote}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenWhatsApp}
              aria-label="Open WhatsApp enquiry builder"
              className="h-10 w-10 rounded-[12px] bg-white/85 hover:bg-white backdrop-blur-md text-[#1E3021] inline-flex items-center justify-center shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleCopyPhone}
              aria-label="Copy WhatsApp number"
              className="h-10 w-10 rounded-[12px] bg-white/85 hover:bg-white backdrop-blur-md text-[#1E3021] inline-flex items-center justify-center shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[#4C6B46]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>

            <Link
              href={RASIKH_CONFIG.parentHref}
              title={`Visit ${RASIKH_CONFIG.parentLabel}`}
              aria-label={`Visit ${RASIKH_CONFIG.parentLabel}`}
              className="h-10 px-3 rounded-[12px] bg-white/85 hover:bg-white backdrop-blur-md text-[#1E3021] inline-flex items-center gap-1.5 text-[12px] font-semibold shadow-md transition-transform hover:-translate-y-0.5"
            >
              <span>AAC</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={onScrollTop}
              aria-label="Scroll back to top"
              className="h-10 w-10 rounded-[12px] bg-[#1E3021]/90 hover:bg-[#141A16] backdrop-blur-md text-[#F6F7F2] inline-flex items-center justify-center shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
