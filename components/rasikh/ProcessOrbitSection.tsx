"use client";

import { PROCESS_STAGES, withBasePath } from "@/lib/rasikh/data";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Compass, Layers, ShieldCheck, Ship } from "lucide-react";
import React from "react";

interface ProcessOrbitSectionProps {
  activeIdx: number;
  onChangeIdx: (idx: number) => void;
  onOpenWhatsApp: (presetNotes?: string) => void;
}

const EASE_STONE = [0.22, 1, 0.36, 1] as const;

export function ProcessOrbitSection({
  activeIdx,
  onChangeIdx,
  onOpenWhatsApp,
}: ProcessOrbitSectionProps) {
  const current = PROCESS_STAGES[activeIdx];

  return (
    <section
      id="process"
      className="relative h-[240svh] lg:h-auto lg:min-h-[100svh] overflow-x-clip bg-[#F6F7F2]"
    >
      {/* Sticky viewport on mobile gives smooth native continuous hyper-scroll across all 4 checkpoints! */}
      <div className="rasikh-process-stage sticky top-0 min-h-[100svh] flex items-center overflow-hidden pt-20 pb-24 sm:py-16 lg:py-0 will-change-transform">
        {/* Oversized mineral watermark gliding behind process stage */}
        <div
          aria-hidden="true"
          className="rasikh-process-watermark rasikh-watermark absolute bottom-[6%] right-[-6%] text-[#4C6B46]/[0.04]"
        >
          QUARRY
        </div>

        {/* Subtle architectural grid continuation */}
        <div
          aria-hidden="true"
          className="rasikh-drafting-grid absolute inset-0 opacity-60 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-6 items-center">
            {/* 1. Heading & stage selector — ALWAYS paired directly with its detail card on mobile! */}
            <div className="order-1 lg:col-span-4 rasikh-reveal">
              <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.1rem,4.6vw,3.45rem)] leading-[0.98] tracking-[-0.035em]">
                Four checkpoints.
                <br />
                <span className="text-[#4C6B46]">Zero surprises.</span>
              </h2>

              <div
                className="mt-4 sm:mt-6 grid grid-cols-2 lg:flex lg:flex-col gap-2 lg:gap-1.5"
                role="tablist"
                aria-label="Export sourcing stages"
              >
                {PROCESS_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIdx;
                  const shortLabel = stage.title.split(" ")[0];
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onChangeIdx(idx)}
                      className={`group flex items-center justify-between gap-2 lg:gap-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-[14px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] ${
                        isActive
                          ? "bg-white shadow-[0_12px_30px_-14px_rgba(20,26,22,0.2)] text-[#141A16]"
                          : "bg-white/60 lg:bg-transparent hover:bg-[#E4ECE0]/60 text-[#4F5B52]"
                      }`}
                    >
                      <span className="flex items-center gap-2 lg:gap-3 min-w-0">
                        <span
                          className={`rasikh-mono text-[11px] font-semibold px-2 py-0.5 rounded-full transition-colors shrink-0 ${
                            isActive
                              ? "bg-[#1E3021] text-[#F6F7F2]"
                              : "bg-[#E4ECE0] text-[#4C6B46]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="lg:hidden text-[13px] font-semibold leading-snug">
                          {shortLabel}
                        </span>
                        <span className="hidden lg:inline text-[14px] font-semibold truncate">
                          {stage.title}
                        </span>
                      </span>
                      <ArrowRight
                        className={`hidden lg:block w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                          isActive
                            ? "text-[#4C6B46] translate-x-0"
                            : "opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Active stage detail card — RIGHT beneath tabs on mobile (order-2), right column on desktop (order-3)! */}
            <div className="order-2 lg:order-3 lg:col-span-4">
              <div className="rasikh-elevated-card rounded-[24px] p-5 sm:p-7 lg:p-8 relative overflow-hidden">
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-bl-[64px] bg-[#E4ECE0]/70 pointer-events-none"
                  aria-hidden="true"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(3px)" }}
                    transition={{ duration: 0.28, ease: EASE_STONE }}
                    className="relative z-10"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="rasikh-mono text-[11px] font-semibold text-[#4C6B46] bg-[#E4ECE0] px-2.5 py-1 rounded-full">
                        STEP {current.step} / 04
                      </span>
                      <span className="rasikh-mono text-[11px] font-medium text-[#4F5B52]">
                        {current.code}
                      </span>
                    </div>

                    <h3 className="mt-4 rasikh-display text-[22px] sm:text-[26px] font-bold text-[#141A16] leading-tight">
                      {current.title}
                    </h3>

                    <p className="mt-1.5 text-[13.5px] sm:text-[14px] font-medium text-[#4C6B46]">
                      {current.short}
                    </p>

                    <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#4F5B52]">
                      {current.detail}
                    </p>

                    <div className="mt-5 flex items-center gap-1.5">
                      {PROCESS_STAGES.map((st, idx) => (
                        <button
                          key={st.step}
                          type="button"
                          onClick={() => onChangeIdx(idx)}
                          aria-label={`Jump to ${st.title}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            idx <= activeIdx
                              ? "bg-[#4C6B46] flex-[1.4]"
                              : "bg-[#DCE2D8] flex-1 hover:bg-[#7D9674]/50"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenWhatsApp(
                          `Interested in stage ${current.step}: ${current.title} (${current.code})`
                        )
                      }
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-11 px-5 text-[13.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
                    >
                      <span>Ask About This Stage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* 3. Rotating split granite cube — below card on mobile (order-3), centered hero on desktop (order-2)! */}
            <div className="order-3 lg:order-2 lg:col-span-4 relative flex items-center justify-center pt-1 lg:py-8">
              <div className="relative w-[170px] h-[170px] sm:w-[270px] sm:h-[270px] lg:w-[370px] lg:h-[370px] flex items-center justify-center">
                <svg
                  viewBox="0 0 380 380"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="rasikh-process-orbit-svg absolute inset-0 w-full h-full pointer-events-none"
                >
                  <g className="rasikh-orbit-cw">
                    <ellipse
                      cx="190"
                      cy="190"
                      rx="168"
                      ry="118"
                      transform="rotate(-22 190 190)"
                      stroke="#7D9674"
                      strokeOpacity="0.4"
                      strokeWidth="1.3"
                      strokeDasharray="6 7"
                    />
                    <circle cx="344" cy="128" r="4.5" fill="#B9914A" />
                  </g>
                  <g className="rasikh-orbit-ccw">
                    <ellipse
                      cx="190"
                      cy="190"
                      rx="156"
                      ry="156"
                      stroke="#4C6B46"
                      strokeOpacity="0.2"
                      strokeWidth="1.1"
                    />
                    <circle cx="34" cy="190" r="4" fill="#4C6B46" />
                  </g>
                </svg>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-8 lg:inset-12 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(235,207,152,0.28) 0%, rgba(246,247,242,0) 70%)",
                  }}
                />

                {[
                  { Icon: Compass, pos: "top-1 left-4 lg:top-3 lg:left-8", color: "text-[#4C6B46]", idx: 0 },
                  { Icon: Layers, pos: "top-5 right-1 lg:top-12 lg:right-4", color: "text-[#1E3021]", idx: 1 },
                  { Icon: ShieldCheck, pos: "bottom-4 left-1 lg:bottom-8 lg:left-4", color: "text-[#B9914A]", idx: 2 },
                  { Icon: Ship, pos: "bottom-1 right-4 lg:bottom-4 lg:right-10", color: "text-[#4C6B46]", idx: 3 },
                ].map(({ Icon, pos, color, idx }) => {
                  const active = activeIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Jump to stage ${idx + 1}`}
                      onClick={() => onChangeIdx(idx)}
                      className={`absolute z-20 ${pos} h-8 w-8 lg:h-10 lg:w-10 rounded-[10px] lg:rounded-[12px] flex items-center justify-center transition-all duration-300 cursor-pointer ${
                        active
                          ? "bg-[#1E3021] text-[#F6F7F2] scale-115 shadow-[0_14px_28px_-10px_rgba(20,26,22,0.45)]"
                          : `bg-white ${color} shadow-[0_10px_24px_-10px_rgba(20,26,22,0.18)] hover:scale-105`
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                    </button>
                  );
                })}

                <div className="rasikh-process-cube relative z-10 w-[124px] sm:w-[195px] lg:w-[260px] will-change-transform">
                  <img
                    src={withBasePath("/rasikh/process-block.webp")}
                    alt="Isometric granite block split between raw quarry cleft and mirror-polished Jet Black"
                    width={900}
                    height={900}
                    loading="lazy"
                    className="w-full h-auto object-contain select-none drop-shadow-[0_26px_32px_rgba(20,26,22,0.18)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
