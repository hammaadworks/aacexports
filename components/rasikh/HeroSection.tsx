"use client";

import { RASIKH_CONFIG } from "@/lib/rasikh/data";
import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import React from "react";
import { HeroContourStrata, HeroStrataWave } from "./LayeredSvg";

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
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-20 overflow-hidden bg-[#F6F7F2]"
    >
      {/* Subtle architectural quarry survey grid */}
      <div
        className="rasikh-drafting-grid absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Warm pale sunlit glow halo behind hero monument (scroll parallax target) */}
      <div
        className="rasikh-hero-sun pointer-events-none absolute -top-12 right-[-8%] w-[680px] h-[680px] sm:w-[820px] sm:h-[820px] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(235, 207, 152, 0.34) 0%, rgba(213, 226, 204, 0.24) 40%, rgba(246, 247, 242, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Self-drawing geological contour strata SVG */}
      <HeroContourStrata className="rasikh-hero-contours absolute inset-0 w-full h-full" />

      {/* Main asymmetric hero grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto pt-4 pb-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left editorial headline column */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-start">
            <motion.h1
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_STONE }}
              className="rasikh-display font-extrabold text-[#141A16] text-[clamp(3.3rem,8vw,5.7rem)] leading-[0.94] tracking-[-0.035em]"
            >
              Rasikh
              <span className="inline-block ml-2.5 align-middle">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 -translate-y-1.5"
                >
                  <path d="M18 3L32 11L18 19L4 11L18 3Z" fill="#7D9674" />
                  <path d="M4 11L18 19V33L4 25V11Z" fill="#4C6B46" />
                  <path d="M32 11L18 19V33L32 25V11Z" fill="#1E3021" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE_STONE }}
              className="mt-5 text-[clamp(1.15rem,2vw,1.45rem)] leading-[1.45] font-medium text-[#2A332D] max-w-[34ch]"
            >
              Dimensional{" "}
              <span className="text-[#4C6B46] font-semibold">
                granite blocks
              </span>{" "}
              &amp; precision slabs sourced from South India for global buyers.
            </motion.p>

            <motion.p
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_STONE }}
              className="mt-3 text-[14.5px] leading-relaxed text-[#4F5B52] max-w-[42ch]"
            >
              Direct quarry-lot inspection, square-dressed blocks, and seaworthy
              export coordination — built on trust and clear documentation.
            </motion.p>

            {/* Primary CTA row + scroll cue */}
            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_STONE }}
              className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <motion.button
                type="button"
                onClick={onExploreStones}
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-12 sm:h-13 px-6 sm:px-7 text-[14.5px] font-semibold shadow-[0_14px_30px_-12px_rgba(20,26,22,0.45)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7F2]"
              >
                <span>Explore Our Stones</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </motion.button>

              <button
                type="button"
                onClick={onExploreStones}
                className="hidden sm:inline-flex items-center gap-2.5 text-[13px] font-medium text-[#4F5B52] hover:text-[#141A16] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] rounded-full py-2 px-1"
              >
                <span className="inline-flex h-7 w-4.5 rounded-full border border-[#7D9674]/70 justify-center pt-1.5">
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
                <span>Scroll Down</span>
              </button>
            </motion.div>

            {/* Quick WhatsApp text link for fast mobile buyers */}
            <motion.button
              type="button"
              onClick={onOpenWhatsApp}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32, duration: 0.5 }}
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4C6B46] hover:text-[#1E3021] underline decoration-[#4C6B46]/35 underline-offset-4 transition-colors cursor-pointer"
            >
              Request current block availability on WhatsApp →
            </motion.button>
          </div>

          {/* Right hero floating terraced granite monument */}
          <div className="lg:col-span-7 xl:col-span-7 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 1, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: EASE_STONE }}
              className="rasikh-hero-plateau relative w-full max-w-[500px] lg:max-w-[590px]"
            >
              {/* Soft drifting atmospheric SVG clouds behind lower ledges */}
              <svg
                viewBox="0 0 220 60"
                fill="none"
                aria-hidden="true"
                className="rasikh-anim-drift absolute -left-6 sm:-left-10 bottom-[22%] w-28 sm:w-40 opacity-75 pointer-events-none"
              >
                <path
                  d="M28 46h156c16 0 26-10 26-21 0-10-8-18-19-19-5-9-16-14-28-11-9-8-25-9-36-2-8-3-19-1-26 5-14 0-26 9-29 21-10 2-17 10-17 18 0 6 4 9 13 9z"
                  fill="#FFFFFF"
                />
              </svg>

              {/* Ambient vertical float wrapper */}
              <div className="rasikh-anim-float-slow relative">
                <img
                  src="/rasikh/hero-plateau.webp"
                  alt="Floating sunlit terraced dimensional granite quarry plateau with cascading spring water"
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
                  className="w-full max-h-[70svh] h-auto object-contain select-none drop-shadow-[0_28px_36px_rgba(20,26,22,0.12)]"
                />
              </div>

              {/* Glass status pill echoing the reference lower-right chip */}
              <motion.div
                initial={{ opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: EASE_STONE }}
                className="hidden sm:flex absolute bottom-6 right-6 rasikh-pill-surface rounded-full px-3.5 py-2 items-center gap-2 text-[12.5px] font-medium text-[#1E3021]"
              >
                <span className="inline-flex h-2 w-2 rounded-full bg-[#4C6B46] shadow-[0_0_0_3px_rgba(76,107,70,0.18)]" />
                <MapPin className="w-3.5 h-3.5 text-[#4C6B46]" />
                <span>{RASIKH_CONFIG.city} · Export Sourcing</span>
              </motion.div>

              {/* Subtle technical coordinate readout (real monospace use) */}
              <div className="hidden sm:flex items-center gap-2 absolute top-6 left-2 lg:left-6 text-[10.5px] rasikh-mono text-[#4F5B52]/80 tracking-wider">
                <span className="inline-block w-4 h-px bg-[#B9914A]" />
                <span>12.9716° N · 77.5946° E</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Layered organic strata curve leading into Stone Deck */}
      <div className="relative z-10 w-full -mt-4 pointer-events-none">
        <HeroStrataWave />
      </div>
    </section>
  );
}
