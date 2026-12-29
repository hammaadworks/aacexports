"use client";

import {
  ADDITIONAL_VARIETIES,
  STONE_SPECIMENS,
  StoneSpecimen,
} from "@/lib/rasikh/data";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import React, { useRef } from "react";

interface StoneDeckSectionProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onEnquireStone: (stoneName: string) => void;
}

const EASE_STONE = [0.22, 1, 0.36, 1] as const;

export function StoneDeckSection({
  activeIndex,
  onChangeIndex,
  onEnquireStone,
}: StoneDeckSectionProps) {
  const touchStartX = useRef<number | null>(null);
  const count = STONE_SPECIMENS.length;
  const activeStone: StoneSpecimen = STONE_SPECIMENS[activeIndex];

  const prev = () => onChangeIndex((activeIndex - 1 + count) % count);
  const next = () => onChangeIndex((activeIndex + 1) % count);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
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

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <section
      id="stones"
      className="relative z-20 -mt-6 lg:min-h-[100svh] h-[230svh] lg:h-auto overflow-x-clip bg-[#EFF2EA] rounded-t-[36px] sm:rounded-t-[52px] shadow-[0_-24px_60px_-24px_rgba(20,26,22,0.12)]"
    >
      {/* Pure untransformed sticky viewport on mobile (zero WebKit jitter!) + fits arrows cleanly above MobileActionBar */}
      <div className="rasikh-stones-stage sticky top-0 h-[100svh] lg:h-auto lg:min-h-[100svh] flex items-center overflow-hidden pt-16 pb-20 sm:py-16 lg:py-0">
        {/* Oversized mineral background typography sliding horizontally on scroll */}
        <div
          aria-hidden="true"
          className="rasikh-stones-watermark rasikh-watermark absolute top-[8%] left-[-6%] text-[#1E3021]/[0.04]"
        >
          GRANITE
        </div>

        {/* Warm subtle key-light radial wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] w-[600px] h-[600px] rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(235,207,152,0.22) 0%, rgba(239,242,234,0) 70%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8 items-center">
            {/* Editorial intro column */}
            <div className="lg:col-span-4 rasikh-reveal">
              <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.15rem,4.6vw,3.55rem)] leading-[0.98] tracking-[-0.035em]">
                Every inch
                <br />
                <span className="text-[#4C6B46]">earns its freight.</span>
              </h2>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStone.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_STONE }}
                  className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-[#D3DBCE]"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <span className="block text-[15px] font-bold text-[#141A16]">
                        {activeStone.name}
                      </span>
                      <span className="block text-[12px] text-[#4F5B52] mt-0.5">
                        {activeStone.origin}
                        {activeStone.altName ? ` · ${activeStone.altName}` : ""}
                      </span>
                    </div>
                    <span className="rasikh-mono text-[11px] font-medium text-[#4F5B52] shrink-0">
                      0{activeIndex + 1} / 0{count}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeStone.finishes.map((finish) => (
                      <span
                        key={finish}
                        className="text-[11.5px] font-medium text-[#3F4A42] bg-white px-2.5 py-1 rounded-full shadow-[0_2px_8px_rgba(20,26,22,0.05)]"
                      >
                        {finish}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnquireStone(activeStone.name)}
                    className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#1E3021] hover:text-[#4C6B46] transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] rounded-full py-1"
                  >
                    <MessageCircle className="w-4 h-4 text-[#4C6B46]" />
                    <span>Ask About {activeStone.name}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </motion.div>
              </AnimatePresence>

              <div className="hidden lg:block mt-7">
                <p className="text-[11.5px] font-medium text-[#4F5B52] mb-1.5">
                  Also on enquiry:
                </p>
                <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[12.5px] text-[#2A332D]/85">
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

            {/* Interactive perspective fanned deck */}
            <div
              className="lg:col-span-8 flex flex-col items-center focus-visible:outline-none"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              aria-label="Featured granite varieties carousel"
            >
              <div className="relative w-full max-w-[780px] h-[278px] sm:h-[420px] lg:h-[485px] flex items-center justify-center">
                {STONE_SPECIMENS.map((stone, idx) => {
                  const offset = getOffset(idx);
                  const isCenter = offset === 0;
                  const isVisibleSide = offset === -1 || offset === 1;
                  const isHiddenBack = !isCenter && !isVisibleSide;

                  const targetX = isCenter
                    ? "0%"
                    : offset === -1
                      ? "-64%"
                      : offset === 1
                        ? "64%"
                        : offset < 0
                          ? "-120%"
                          : "120%";
                  const targetRotate = isCenter
                    ? 0
                    : offset === -1
                      ? -7
                      : offset === 1
                        ? 7
                        : 0;
                  const targetScale = isCenter
                    ? 1
                    : isVisibleSide
                      ? 0.83
                      : 0.78;
                  const targetOpacity = isCenter
                    ? 1
                    : isVisibleSide
                      ? 0.92
                      : 0;
                  const targetY = isCenter ? 0 : isVisibleSide ? 16 : 24;

                  return (
                    <motion.article
                      key={stone.id}
                      role="button"
                      tabIndex={isHiddenBack ? -1 : 0}
                      aria-hidden={isHiddenBack}
                      aria-label={`${stone.name}${isCenter ? " (active)" : ", click to focus"}`}
                      onPointerMove={handleCardPointerMove}
                      onClick={() => {
                        if (isHiddenBack) return;
                        if (isCenter) {
                          onEnquireStone(stone.name);
                        } else {
                          onChangeIndex(idx);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (isHiddenBack) return;
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          if (isCenter) onEnquireStone(stone.name);
                          else onChangeIndex(idx);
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
                      whileHover={
                        isHiddenBack
                          ? undefined
                          : {
                              scale: isCenter ? 1.025 : 0.88,
                              y: isCenter ? -6 : 12,
                            }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 250,
                        damping: 26,
                        mass: 0.95,
                      }}
                      style={{
                        zIndex: isCenter ? 20 : isVisibleSide ? 10 : 1,
                        pointerEvents: isHiddenBack ? "none" : "auto",
                      }}
                      className="group absolute w-[198px] sm:w-[290px] lg:w-[335px] aspect-[3/4] rounded-[24px] overflow-hidden cursor-pointer select-none shadow-[0_28px_54px_-22px_rgba(20,26,22,0.34)] bg-[#141A16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EFF2EA]"
                    >
                      <img
                        src={stone.image}
                        alt={`${stone.name}${stone.altName ? ` (${stone.altName})` : ""} granite slab and raw quarry cleft finish from ${stone.origin}`}
                        width={900}
                        height={1200}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div
                        className="rasikh-sheen absolute inset-0 pointer-events-none"
                        aria-hidden="true"
                      />

                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(16,22,18,0.88) 0%, rgba(16,22,18,0.32) 44%, rgba(16,22,18,0.05) 100%)",
                        }}
                      />

                      <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4">
                        <span
                          className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full text-[10.5px] sm:text-[11px] font-semibold tracking-wide shadow-sm"
                          style={{
                            backgroundColor: stone.chipBg,
                            color: stone.chipInk,
                          }}
                        >
                          {stone.category}
                        </span>
                      </div>

                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="rasikh-display text-[19px] sm:text-[23px] font-bold text-[#F6F7F2] leading-tight">
                            {stone.name}
                          </h3>
                          <p className="mt-1 text-[11.5px] sm:text-[12.5px] leading-snug text-[#F6F7F2]/82 line-clamp-2">
                            {stone.tagline}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="shrink-0 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#F6F7F2] text-[#141A16] inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow-md"
                        >
                          <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              <div className="mt-4 sm:mt-5 flex items-center gap-4">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous stone"
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white text-[#141A16] inline-flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(20,26,22,0.16)] hover:bg-[#E4ECE0] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Stone slides"
                >
                  {STONE_SPECIMENS.map((stone, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={stone.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Show ${stone.name}`}
                        onClick={() => onChangeIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          active
                            ? "w-8 bg-[#4C6B46]"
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
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white text-[#141A16] inline-flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(20,26,22,0.16)] hover:bg-[#E4ECE0] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
