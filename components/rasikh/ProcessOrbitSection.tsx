"use client";

import { PROCESS_STAGES } from "@/lib/rasikh/data";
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
      className="relative py-20 sm:py-24 lg:py-0 lg:min-h-[100svh] flex items-center overflow-hidden bg-[#F6F7F2]"
    >
      {/* Oversized mineral watermark gliding behind pinned process stage */}
      <div
        aria-hidden="true"
        className="rasikh-process-watermark rasikh-watermark absolute bottom-[6%] right-[-6%] text-[#4C6B46]/[0.045]"
      >
        QUARRY
      </div>

      {/* Subtle architectural grid continuation */}
      <div
        aria-hidden="true"
        className="rasikh-drafting-grid absolute inset-0 opacity-60 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Left heading & interactive stage list */}
          <div className="lg:col-span-4 rasikh-reveal">
            <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.45rem,4.8vw,3.6rem)] leading-[0.96] tracking-[-0.035em]">
              Sourcing with
              <br />
              <span className="text-[#4C6B46]">Precision.</span>
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4F5B52] max-w-[34ch]">
              Four clear stages from quarry bench to container seal. You approve
              the exact lot before it leaves India.
            </p>

            <div
              className="mt-6 grid grid-cols-2 lg:flex lg:flex-col gap-2 lg:gap-1.5"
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
                    className={`group flex items-center justify-between gap-2 lg:gap-3 px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-[14px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] ${
                      isActive
                        ? "bg-white shadow-[0_12px_30px_-14px_rgba(20,26,22,0.2)] text-[#141A16]"
                        : "bg-white/55 lg:bg-transparent hover:bg-[#E4ECE0]/60 text-[#4F5B52]"
                    }`}
                  >
                    <span className="flex items-center gap-2 lg:gap-3 min-w-0">
                      <span
                        className={`rasikh-mono text-[11px] lg:text-[11.5px] font-semibold px-2 py-0.5 rounded-full transition-colors shrink-0 ${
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

          {/* Center floating split granite cube with scroll-scrubbed rotation & orbital rings */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-2 sm:py-8">
            <div className="relative w-[250px] h-[250px] sm:w-[330px] sm:h-[330px] lg:w-[370px] lg:h-[370px] flex items-center justify-center">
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

              {/* Soft warm halo behind rotating block */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-12 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(235,207,152,0.28) 0%, rgba(246,247,242,0) 70%)",
                }}
              />

              {/* Crisp orbital icon badges (highlighted when stage matches) */}
              {[
                { Icon: Compass, pos: "top-3 left-8", color: "text-[#4C6B46]", idx: 0 },
                { Icon: Layers, pos: "top-12 right-4", color: "text-[#1E3021]", idx: 1 },
                { Icon: ShieldCheck, pos: "bottom-8 left-4", color: "text-[#B9914A]", idx: 2 },
                { Icon: Ship, pos: "bottom-4 right-10", color: "text-[#4C6B46]", idx: 3 },
              ].map(({ Icon, pos, color, idx }) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Jump to stage ${idx + 1}`}
                    onClick={() => onChangeIdx(idx)}
                    className={`absolute z-20 ${pos} h-10 w-10 rounded-[12px] flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      active
                        ? "bg-[#1E3021] text-[#F6F7F2] scale-115 shadow-[0_14px_28px_-10px_rgba(20,26,22,0.45)]"
                        : `bg-white ${color} shadow-[0_10px_24px_-10px_rgba(20,26,22,0.18)] hover:scale-105`
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}

              {/* Scroll-scrubbed split raw/polished granite cube */}
              <div className="rasikh-process-cube relative z-10 w-[180px] sm:w-[235px] lg:w-[260px] will-change-transform">
                <img
                  src="/rasikh/process-block.webp"
                  alt="Floating isometric granite block diagonally split between raw quarry cleft and mirror-polished Jet Black"
                  width={900}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto object-contain select-none drop-shadow-[0_30px_36px_rgba(20,26,22,0.18)]"
                />
              </div>
            </div>
          </div>

          {/* Right active stage detail card */}
          <div className="lg:col-span-4 rasikh-reveal">
            <div className="rasikh-elevated-card rounded-[24px] p-6 sm:p-8 relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-[64px] bg-[#E4ECE0]/70 pointer-events-none"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 14, filter: "blur(3px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(3px)" }}
                  transition={{ duration: 0.3, ease: EASE_STONE }}
                  className="relative z-10"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rasikh-mono text-[11.5px] font-semibold text-[#4C6B46] bg-[#E4ECE0] px-2.5 py-1 rounded-full">
                      STEP {current.step} / 04
                    </span>
                    <span className="rasikh-mono text-[11px] font-medium text-[#4F5B52]">
                      {current.code}
                    </span>
                  </div>

                  <h3 className="mt-5 rasikh-display text-[25px] sm:text-[27px] font-bold text-[#141A16] leading-tight">
                    {current.title}
                  </h3>

                  <p className="mt-2 text-[14px] font-medium text-[#4C6B46]">
                    {current.short}
                  </p>

                  <p className="mt-4 text-[14.5px] leading-[1.68] text-[#4F5B52]">
                    {current.detail}
                  </p>

                  <div className="mt-6 flex items-center gap-1.5">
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
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-11 px-5 text-[13.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46]"
                  >
                    <span>Ask About This Stage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="hidden lg:block mt-3 text-center rasikh-mono text-[10.5px] tracking-[0.14em] uppercase text-[#4F5B52]/70">
              Scroll to advance stages · 0{activeIdx + 1} / 04
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
