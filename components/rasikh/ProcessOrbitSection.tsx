"use client";

import { PROCESS_STAGES } from "@/lib/rasikh/data";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Compass, Layers, ShieldCheck, Ship } from "lucide-react";
import React, { useState } from "react";

interface ProcessOrbitSectionProps {
  onOpenWhatsApp: (presetNotes?: string) => void;
}

const EASE_STONE = [0.22, 1, 0.36, 1] as const;

export function ProcessOrbitSection({
  onOpenWhatsApp,
}: ProcessOrbitSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STAGES[activeIdx];

  return (
    <section
      id="process"
      className="relative py-20 sm:py-28 lg:py-32 overflow-x-clip bg-[#F6F7F2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Left heading & interactive stage list */}
          <div className="lg:col-span-4 rasikh-reveal">
            <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(2.35rem,4.6vw,3.4rem)] leading-[0.98] tracking-[-0.03em]">
              Sourcing with
              <br />
              <span className="text-[#4C6B46]">Precision.</span>
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4F5B52] max-w-[34ch]">
              Every shipment moves through a documented four-stage workflow — so
              you see the exact lot before it leaves India.
            </p>

            {/* Compact tactile step selector */}
            <div className="mt-7 flex flex-col gap-1.5" role="tablist" aria-label="Export sourcing stages">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex items-center justify-between gap-3 px-4 py-3 rounded-[14px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] ${
                      isActive
                        ? "bg-white shadow-[0_10px_28px_-14px_rgba(20,26,22,0.18)] text-[#141A16]"
                        : "hover:bg-[#E9EFE5]/60 text-[#4F5B52]"
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`rasikh-mono text-[11.5px] font-semibold px-2 py-0.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#1E3021] text-[#F6F7F2]"
                            : "bg-[#E9EFE5] text-[#4C6B46]"
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="text-[14px] font-semibold truncate">
                        {stage.title}
                      </span>
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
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

          {/* Center floating split granite cube with real orbital SVG rings */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-6 sm:py-10">
            <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
              {/* Counter-rotating inline SVG orbital rings */}
              <svg
                viewBox="0 0 380 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <g className="rasikh-orbit-cw">
                  <ellipse
                    cx="190"
                    cy="190"
                    rx="168"
                    ry="118"
                    transform="rotate(-22 190 190)"
                    stroke="#7D9674"
                    strokeOpacity="0.34"
                    strokeWidth="1.2"
                    strokeDasharray="6 7"
                  />
                  <circle cx="344" cy="128" r="4" fill="#B9914A" />
                </g>
                <g className="rasikh-orbit-ccw">
                  <ellipse
                    cx="190"
                    cy="190"
                    rx="154"
                    ry="154"
                    stroke="#4C6B46"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />
                  <circle cx="36" cy="190" r="3.5" fill="#4C6B46" />
                </g>
              </svg>

              {/* Soft floating orbital icon badges */}
              <div className="absolute z-20 top-3 left-8 h-10 w-10 rounded-[12px] bg-white shadow-[0_10px_24px_-10px_rgba(20,26,22,0.18)] flex items-center justify-center text-[#4C6B46]">
                <Compass className="w-4 h-4" />
              </div>
              <div className="absolute z-20 top-12 right-4 h-10 w-10 rounded-[12px] bg-white shadow-[0_10px_24px_-10px_rgba(20,26,22,0.18)] flex items-center justify-center text-[#1E3021]">
                <Layers className="w-4 h-4" />
              </div>
              <div className="absolute z-20 bottom-8 left-4 h-10 w-10 rounded-[12px] bg-white shadow-[0_10px_24px_-10px_rgba(20,26,22,0.18)] flex items-center justify-center text-[#B9914A]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="absolute z-20 bottom-4 right-10 h-10 w-10 rounded-[12px] bg-white shadow-[0_10px_24px_-10px_rgba(20,26,22,0.18)] flex items-center justify-center text-[#4C6B46]">
                <Ship className="w-4 h-4" />
              </div>

              {/* Hero Nano Banana split raw/polished granite block */}
              <div className="rasikh-process-cube rasikh-anim-float relative z-10 w-[215px] sm:w-[255px]">
                <img
                  src="/rasikh/process-block.webp"
                  alt="Floating isometric granite block diagonally split between raw quarry cleft and mirror-polished Jet Black"
                  width={900}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto object-contain select-none drop-shadow-[0_26px_32px_rgba(20,26,22,0.16)]"
                />
              </div>
            </div>
          </div>

          {/* Right active stage detail card (replaces broken video placeholder with genuine interactive utility) */}
          <div className="lg:col-span-4 rasikh-reveal">
            <div className="rasikh-elevated-card rounded-[24px] p-6 sm:p-8 relative overflow-hidden">
              {/* Subtle brass hairline corner accent */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-[64px] bg-[#E9EFE5]/60 pointer-events-none"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: EASE_STONE }}
                  className="relative z-10"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rasikh-mono text-[11.5px] font-semibold text-[#4C6B46] bg-[#E9EFE5] px-2.5 py-1 rounded-full">
                      STEP {current.step} / 04
                    </span>
                    <span className="rasikh-mono text-[11px] font-medium text-[#4F5B52]">
                      {current.code}
                    </span>
                  </div>

                  <h3 className="mt-5 rasikh-display text-[24px] sm:text-[26px] font-bold text-[#141A16] leading-tight">
                    {current.title}
                  </h3>

                  <p className="mt-2 text-[14px] font-medium text-[#4C6B46]">
                    {current.short}
                  </p>

                  <p className="mt-4 text-[14.5px] leading-[1.68] text-[#4F5B52]">
                    {current.detail}
                  </p>

                  {/* Mini progress rail */}
                  <div className="mt-6 flex items-center gap-1.5">
                    {PROCESS_STAGES.map((st, idx) => (
                      <button
                        key={st.step}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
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
                    <span>Discuss This Stage on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
