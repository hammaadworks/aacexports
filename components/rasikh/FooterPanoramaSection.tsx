"use client";

import { RASIKH_CONFIG, withBasePath } from "@/lib/rasikh/data";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { BrandMark } from "./BrandMark";
import { MagneticButton } from "./MotionPrimitives";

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
      className="relative overflow-hidden bg-[#F6F7F2] pt-16 sm:pt-24 lg:pt-28"
    >
      <div className="rasikh-contact-stage relative min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col justify-between will-change-transform">
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={withBasePath("/rasikh/footer-panorama.webp")}
            alt=""
            width={1800}
            height={1013}
            loading="lazy"
            className="rasikh-footer-bg w-full h-[114%] -mt-[3%] object-cover object-bottom will-change-transform"
          />
          <div
            className="absolute inset-x-0 top-0 h-[58%]"
            style={{
              background:
                "linear-gradient(to bottom, #F6F7F2 0%, rgba(246,247,242,0.9) 38%, rgba(246,247,242,0) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[30%]"
            style={{
              background:
                "linear-gradient(to top, rgba(16,22,18,0.65) 0%, rgba(16,22,18,0.22) 55%, rgba(16,22,18,0) 100%)",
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
            className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.15rem,5vw,3.75rem)] leading-[1.02] tracking-[-0.035em]"
          >
            Granite took millions of years.{" "}
            <span className="text-[#4C6B46]">Your quote won&apos;t.</span>
          </motion.h2>

          <p className="mt-4 text-[15px] sm:text-[16.5px] text-[#3E4941] max-w-[40ch] mx-auto leading-relaxed">
            Send variety, finish, and port. Reply lands on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              onClick={onOpenWhatsApp}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-13 px-7 text-[15px] font-semibold shadow-[0_16px_34px_-12px_rgba(20,26,22,0.5)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7F2]"
            >
              <MessageCircle className="w-4 h-4 text-[#B9914A]" />
              <span>Start on WhatsApp</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-2 rounded-full rasikh-pill-surface h-13 px-5 text-[13.5px] font-semibold text-[#141A16] hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#4C6B46]" />
                  <span>Copied</span>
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

        {/* Bottom bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-24 md:pb-8 pt-20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <div className="inline-flex items-center gap-2.5 bg-white/92 rounded-full px-3 py-1 shadow-sm">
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
              className="h-10 w-10 rounded-[12px] bg-white/88 hover:bg-white backdrop-blur-md text-[#1E3021] inline-flex items-center justify-center shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleCopyPhone}
              aria-label="Copy WhatsApp number"
              className="h-10 w-10 rounded-[12px] bg-white/88 hover:bg-white backdrop-blur-md text-[#1E3021] inline-flex items-center justify-center shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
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
              className="h-10 px-3 rounded-[12px] bg-white/88 hover:bg-white backdrop-blur-md text-[#1E3021] inline-flex items-center gap-1.5 text-[12px] font-semibold shadow-md transition-transform hover:-translate-y-0.5"
            >
              <span>AAC</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={onScrollTop}
              aria-label="Scroll back to top"
              className="h-10 w-10 rounded-[12px] bg-[#1E3021]/92 hover:bg-[#141A16] backdrop-blur-md text-[#F6F7F2] inline-flex items-center justify-center shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
