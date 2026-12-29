"use client";

import { RASIKH_CONFIG, withBasePath } from "@/lib/rasikh/data";
import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import React from "react";
import { HeroContourStrata, HeroStrataWave } from "./LayeredSvg";
import { MagneticButton } from "./MotionPrimitives";

interface HeroSectionProps {
  onExploreStones: () => void;
  onOpenWhatsApp: () => void;
}

const EASE_STONE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({
  onExploreStones,
  onOpenWhatsApp,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24 lg:pt-20 overflow-hidden bg-[#F6F7F2]"
    >
      {/* Layer 1: Architectural quarry survey grid */}
      <div
        className="rasikh-drafting-grid absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Layer 2: Oversized mineral background watermark gliding horizontally on scroll */}
      <div
        aria-hidden="true"
        className="rasikh-hero-watermark rasikh-watermark absolute bottom-[8%] left-[-4%] text-[#4C6B46]/[0.045]"
      >
        RASIKH
      </div>

      {/* Layer 3: Cinematic warm sunlit key-light beam */}
      <div
        className="rasikh-sunbeam rasikh-hero-beam absolute inset-0"
        aria-hidden="true"
      />

      {/* Layer 4: Warm pale sun halo behind monument */}
      <div
        className="rasikh-hero-sun pointer-events-none absolute -top-12 right-[-8%] w-[620px] h-[620px] sm:w-[860px] sm:h-[860px] rounded-full opacity-95"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(235, 207, 152, 0.36) 0%, rgba(213, 226, 204, 0.24) 42%, rgba(246, 247, 242, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Layer 5: Self-drawing geological contour strata SVG */}
      <HeroContourStrata className="rasikh-hero-contours absolute inset-0 w-full h-full" />

      {/* Main asymmetric hero grid — graphic FIRST on mobile, copy FIRST on desktop */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto pt-2 pb-20 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-6 items-center">
          {/* Editorial headline column */}
          <div className="rasikh-hero-copy order-2 lg:order-1 lg:col-span-5 flex flex-col items-start">
            <motion.h1
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_STONE }}
              className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.55rem,5vw,4.35rem)] leading-[0.98] tracking-[-0.036em]"
            >
              Square Blocks.
              <br />
              <span className="text-[#4C6B46] whitespace-nowrap">Zero Guesswork.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE_STONE }}
              className="mt-4 sm:mt-5 text-[clamp(1.05rem,1.8vw,1.3rem)] leading-[1.45] font-medium text-[#2A332D] max-w-[34ch]"
            >
              South Indian granite blocks and slabs, dressed clean for export.
            </motion.p>

            <motion.p
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_STONE }}
              className="mt-2.5 text-[14px] leading-relaxed text-[#4F5B52] max-w-[40ch]"
            >
              Wet photos sell blocks. Dry photos keep buyers. We send both on
              WhatsApp before dispatch.
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_STONE }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-5"
            >
              <MagneticButton
                onClick={onOpenWhatsApp}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-12 sm:h-13 px-6 sm:px-7 text-[14.5px] font-semibold shadow-[0_14px_30px_-12px_rgba(20,26,22,0.45)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7F2]"
              >
                <span>Ask for Block Photos</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </MagneticButton>

              <button
                type="button"
                onClick={onExploreStones}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#4F5B52] hover:text-[#141A16] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] rounded-full py-2 px-1"
              >
                <span className="hidden sm:inline-flex h-7 w-4.5 rounded-full border border-[#7D9674]/70 justify-center pt-1.5">
                  <motion.span
                    animate={{ y: [0, 6, 0], opacity: [1, 0.35, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-1.5 w-1 rounded-full bg-[#4C6B46]"
                  />
                </span>
                <span>View Granite</span>
              </button>
            </motion.div>
          </div>

          {/* Floating terraced granite monument — shown FIRST on mobile */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 1, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.04, ease: EASE_STONE }}
              className="rasikh-hero-plateau relative w-full max-w-[330px] sm:max-w-[460px] lg:max-w-[600px]"
            >
              <svg
                viewBox="0 0 220 60"
                fill="none"
                aria-hidden="true"
                className="rasikh-anim-drift absolute -left-4 sm:-left-10 bottom-[22%] w-24 sm:w-40 opacity-75 pointer-events-none"
              >
                <path
                  d="M28 46h156c16 0 26-10 26-21 0-10-8-18-19-19-5-9-16-14-28-11-9-8-25-9-36-2-8-3-19-1-26 5-14 0-26 9-29 21-10 2-17 10-17 18 0 6 4 9 13 9z"
                  fill="#FFFFFF"
                />
              </svg>

              <div className="rasikh-anim-float-slow relative">
                <img
                  src={withBasePath("/rasikh/hero-plateau.webp")}
                  alt="Terraced dimensional South Indian granite block plateau in daylight"
                  width={1200}
                  height={1100}
                  decoding="async"
                  fetchPriority="high"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 54% 56% at 50% 52%, #000 68%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 54% 56% at 50% 52%, #000 68%, transparent 100%)",
                  }}
                  className="w-full max-h-[34svh] sm:max-h-[54svh] lg:max-h-[72svh] h-auto object-contain select-none drop-shadow-[0_28px_36px_rgba(20,26,22,0.14)]"
                />
              </div>

              <motion.div
                initial={{ opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE_STONE }}
                className="hidden sm:flex absolute bottom-6 right-6 rasikh-pill-surface rounded-full px-3.5 py-2 items-center gap-2 text-[12.5px] font-medium text-[#1E3021]"
              >
                <span className="inline-flex h-2 w-2 rounded-full bg-[#4C6B46] shadow-[0_0_0_3px_rgba(76,107,70,0.18)]" />
                <MapPin className="w-3.5 h-3.5 text-[#4C6B46]" />
                <span>{RASIKH_CONFIG.city}</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full -mt-4 pointer-events-none">
        <HeroStrataWave />
      </div>
    </section>
  );
}
