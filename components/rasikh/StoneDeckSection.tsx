"use client";

import {
  ADDITIONAL_VARIETIES,
  STONE_SPECIMENS,
  StoneSpecimen,
} from "@/lib/rasikh/data";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import React, { useRef, useState } from "react";

interface StoneDeckSectionProps {
  onEnquireStone: (stoneName: string) => void;
}

const EASE_STONE = [0.22, 1, 0.36, 1] as const;

export function StoneDeckSection({ onEnquireStone }: StoneDeckSectionProps) {
  const [activeIndex, setActiveIndex] = useState(1); // Kuppam Green center by default for lush sage harmony
  const touchStartX = useRef<number | null>(null);

  const count = STONE_SPECIMENS.length;
  const activeStone: StoneSpecimen = STONE_SPECIMENS[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff; // -1 left, 0 center, +1 right
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 42) prev();
    if (dx < -42) next();
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <section
      id="stones"
      className="relative py-20 sm:py-28 lg:py-32 overflow-x-clip bg-[#F6F7F2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left editorial intro column */}
          <div className="lg:col-span-4 rasikh-reveal">
            <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.4rem,5vw,3.6rem)] leading-[0.98] tracking-[-0.03em]">
              Blocks into
              <br />
              <span className="text-[#4C6B46]">Legacy.</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-[#4F5B52] max-w-[34ch]">
              From square-dressed rough quarry blocks to mirror-polished slabs —
              core Indian granite varieties inspected at the source.
            </p>

            {/* Active specimen live detail strip */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStone.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_STONE }}
                className="mt-7 pt-6 border-t border-[#DCE2D8]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[13px] font-semibold text-[#141A16]">
                    {activeStone.origin}
                  </span>
                  <span className="rasikh-mono text-[11.5px] font-medium text-[#4C6B46] bg-[#E9EFE5] px-2.5 py-1 rounded-full">
                    {activeStone.density}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeStone.finishes.map((finish) => (
                    <span
                      key={finish}
                      className="text-[11.5px] font-medium text-[#4F5B52] bg-white px-2.5 py-1 rounded-full shadow-[0_2px_8px_rgba(20,26,22,0.05)]"
                    >
                      {finish}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireStone(activeStone.name)}
                  className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#1E3021] hover:text-[#4C6B46] transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] rounded-full py-1"
                >
                  <MessageCircle className="w-4 h-4 text-[#4C6B46]" />
                  <span>Enquire {activeStone.name}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Quiet list of additional sourceable varieties */}
            <div className="mt-8">
              <p className="text-[11.5px] font-medium text-[#4F5B52] mb-2">
                Also sourceable on request:
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-[#2A332D]/80">
                {ADDITIONAL_VARIETIES.map((v, i) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => onEnquireStone(v)}
                    className="hover:text-[#4C6B46] hover:underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    {v}
                    {i < ADDITIONAL_VARIETIES.length - 1 ? " ·" : ""}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right interactive perspective fanned 3-card deck */}
          <div
            className="lg:col-span-8 flex flex-col items-center focus-visible:outline-none"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-label="Featured granite varieties carousel"
          >
            <div className="rasikh-deck-stage relative w-full max-w-[760px] h-[390px] sm:h-[440px] lg:h-[470px] flex items-center justify-center">
              {STONE_SPECIMENS.map((stone, idx) => {
                const offset = getOffset(idx);
                const isCenter = offset === 0;

                const targetX =
                  offset === 0 ? "0%" : offset === -1 ? "-62%" : "62%";
                const targetRotate = offset === 0 ? 0 : offset === -1 ? -6.5 : 6.5;
                const targetScale = isCenter ? 1 : 0.84;
                const targetOpacity = isCenter ? 1 : 0.88;
                const targetY = isCenter ? 0 : 18;

                return (
                  <motion.article
                    key={stone.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${stone.name}${isCenter ? " (active)" : " — click to focus"}`}
                    onClick={() => {
                      if (isCenter) {
                        onEnquireStone(stone.name);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isCenter) onEnquireStone(stone.name);
                        else setActiveIndex(idx);
                      }
                    }}
                    initial={false}
                    animate={{
                      x: targetX,
                      y: targetY,
                      scale: targetScale,
                      rotate: targetRotate,
                      opacity: targetOpacity,
                    }}
                    whileHover={{
                      scale: isCenter ? 1.02 : 0.88,
                      y: isCenter ? -6 : 10,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 26,
                      mass: 0.9,
                    }}
                    style={{
                      zIndex: isCenter ? 20 : 10,
                    }}
                    className="group absolute w-[250px] sm:w-[295px] lg:w-[325px] aspect-[3/4] rounded-[24px] overflow-hidden cursor-pointer select-none shadow-[0_28px_55px_-20px_rgba(20,26,22,0.34)] bg-[#141A16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F7F2]"
                  >
                    <img
                      src={stone.image}
                      alt={`${stone.name} slab and dimensional block finish`}
                      width={900}
                      height={1200}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Deep calm readability scrim at bottom */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(16,22,18,0.88) 0%, rgba(16,22,18,0.34) 42%, rgba(16,22,18,0.06) 100%)",
                      }}
                    />

                    {/* Top-left crisp category pill */}
                    <div className="absolute top-4 left-4">
                      <span
                        className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide shadow-sm"
                        style={{
                          backgroundColor: stone.chipBg,
                          color: stone.chipInk,
                        }}
                      >
                        {stone.category}
                      </span>
                    </div>

                    {/* Bottom copy + action arrow */}
                    <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="rasikh-display text-[20px] sm:text-[22px] font-bold text-[#F6F7F2] leading-tight">
                          {stone.name}
                        </h3>
                        <p className="mt-1.5 text-[12px] sm:text-[12.5px] leading-snug text-[#F6F7F2]/80 line-clamp-2">
                          {stone.tagline}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="shrink-0 h-9 w-9 rounded-full bg-[#F6F7F2] text-[#141A16] inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow-md"
                      >
                        <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Arrows + dot pager matching the reference rhythm */}
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous stone"
                className="h-11 w-11 rounded-full bg-white text-[#141A16] inline-flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(20,26,22,0.16)] hover:bg-[#E9EFE5] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Stone slides">
                {STONE_SPECIMENS.map((stone, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={stone.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show ${stone.name}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? "w-7 bg-[#4C6B46]"
                          : "w-2 bg-[#7D9674]/35 hover:bg-[#7D9674]/65"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next stone"
                className="h-11 w-11 rounded-full bg-white text-[#141A16] inline-flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(20,26,22,0.16)] hover:bg-[#E9EFE5] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
