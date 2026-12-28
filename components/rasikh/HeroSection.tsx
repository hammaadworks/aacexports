"use client";

import { RASIKH_CONFIG } from "@/lib/rasikh/data";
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
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-20 overflow-hidden bg-[#F6F7F2]"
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
        className="rasikh-hero-sun pointer-events-none absolute -top-12 right-[-8%] w-[680px] h-[680px] sm:w-[860px] sm:h-[860px] rounded-full opacity-95"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(235, 207, 152, 0.38) 0%, rgba(213, 226, 204, 0.25) 42%, rgba(246, 247, 242, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Layer 5: Self-drawing geological contour strata SVG */}
      <HeroContourStrata className="rasikh-hero-contours absolute inset-0 w-full h-full" />

      {/* Main asymmetric hero grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto pt-4 pb-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left editorial headline column */}
          <div className="rasikh-hero-copy lg:col-span-5 flex flex-col items-start">
            <motion.h1
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_STONE }}
              className="rasikh-display font-extrabold text-[#141A16] text-[clamp(3.6rem,8.8vw,6rem)] leading-[0.92] tracking-[-0.038em]"
            >
              Rasikh
              <span className="inline-block ml-2.5 align-middle">
                <svg
                  width="38"
                  height="38"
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
              className="mt-5 text-[clamp(1.18rem,2vw,1.48rem)] leading-[1.42] font-medium text-[#2A332D] max-w-[32ch]"
            >
              Dimensional{" "}
              <span className="text-[#4C6B46] font-semibold">
                granite blocks
              </span>{" "}
              and finished slabs from South India.
            </motion.p>

            <motion.p
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_STONE }}
              className="mt-3 text-[14.5px] leading-relaxed text-[#4F5B52] max-w-[40ch]"
            >
              Checked at the quarry bench. Dressed square. Packed clean for
              export.
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_STONE }}
              className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <MagneticButton
                onClick={onExploreStones}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-12 sm:h-13 px-6 sm:px-7 text-[14.5px] font-semibold shadow-[0_14px_30px_-12px_rgba(20,26,22,0.45)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7F2]"
              >
                <span>See Granite Varieties</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </MagneticButton>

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
                <span>Scroll to Explore</span>
              </button>
            </motion.div>

            <motion.button
              type="button"
              onClick={onOpenWhatsApp}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4C6B46] hover:text-[#1E3021] underline decoration-[#4C6B46]/35 underline-offset-4 transition-colors cursor-pointer"
            >
              Ask for live block photos on WhatsApp →
            </motion.button>
          </div>

          {/* Right hero floating terraced granite monument */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 1, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: EASE_STONE }}
              className="rasikh-hero-plateau relative w-full max-w-[500px] lg:max-w-[600px]"
            >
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
                  className="w-full max-h-[72svh] h-auto object-contain select-none drop-shadow-[0_32px_40px_rgba(20,26,22,0.14)]"
                />
              </div>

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

              <div className="hidden sm:flex items-center gap-2 absolute top-6 left-2 lg:left-6 text-[10.5px] rasikh-mono text-[#4F5B52]/80 tracking-wider">
                <span className="inline-block w-4 h-px bg-[#B9914A]" />
                <span>12.9716° N · 77.5946° E</span>
              </div>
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
