"use client";

import {
  CAPABILITY_BADGES,
  CapabilityBadge,
  MADANAPALLI_SPOTLIGHT,
  MONOLITH_COMMITMENTS,
  withBasePath,
} from "@/lib/rasikh/data";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Box,
  Compass,
  Layers,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Ship,
} from "lucide-react";
import React from "react";
import { OrganicWaveBottom, OrganicWaveTop } from "./LayeredSvg";

interface AboutWaveSectionProps {
  activeCommitmentIdx: number;
  onChangeCommitmentIdx: (idx: number) => void;
  onJumpProcess: () => void;
  onEnquireMadanapalli: () => void;
}

const EASE_STONE = [0.22, 1, 0.36, 1] as const;

function CapabilityIcon({ icon }: { icon: CapabilityBadge["icon"] }) {
  const cls = "w-4 h-4 text-[#4C6B46]";
  switch (icon) {
    case "cubes":
      return <Box className={cls} strokeWidth={2} />;
    case "layers":
      return <Layers className={cls} strokeWidth={2} />;
    case "compass":
      return <Compass className={cls} strokeWidth={2} />;
    case "shield":
      return <ShieldCheck className={cls} strokeWidth={2} />;
    case "ruler":
      return <Ruler className={cls} strokeWidth={2} />;
    case "ship":
      return <Ship className={cls} strokeWidth={2} />;
  }
}

export function AboutWaveSection({
  activeCommitmentIdx,
  onChangeCommitmentIdx,
  onJumpProcess,
  onEnquireMadanapalli,
}: AboutWaveSectionProps) {
  const activeCommitment = MONOLITH_COMMITMENTS[activeCommitmentIdx];

  return (
    <section id="about" className="relative overflow-x-clip">
      <OrganicWaveTop fill="#E4ECE0" backFill="#DAE4D4" />

      <div className="relative bg-[#E4ECE0] pt-12 pb-16 sm:pt-18 sm:pb-24 lg:pt-24 lg:pb-28">
        {/* Oversized sunlit mineral watermark gliding smoothly behind #about */}
        <div
          aria-hidden="true"
          className="rasikh-about-watermark rasikh-watermark absolute top-[4%] right-[-8%] text-[#4C6B46]/[0.045]"
        >
          ROOTED
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-12 sm:space-y-20 lg:space-y-24">
          {/* BEAT 1: Cinematic Quarry Yard Wipe + Floating Manifesto Card + Parallax Capabilities */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 items-center">
            <div className="lg:col-span-9 relative">
              <div className="rasikh-slab-wipe relative rounded-[28px] overflow-hidden aspect-[16/10] sm:aspect-[16/9] shadow-[0_32px_70px_-24px_rgba(20,26,22,0.3)] will-change-transform">
                <img
                  src={withBasePath("/rasikh/about-yard.webp")}
                  alt="Sunlit South Indian granite quarry yard with stacked dimensional blocks and misty hills"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="rasikh-about-parallax w-full h-[132%] -mt-[16%] object-cover select-none will-change-transform"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#141A16]/14 via-transparent to-[#E4ECE0]/35 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Elevated white editorial card with opposing vertical scroll drift */}
              <div className="rasikh-about-card rasikh-elevated-card relative lg:absolute lg:right-[-28px] lg:top-1/2 lg:-translate-y-1/2 mt-5 lg:mt-0 w-full lg:w-[355px] xl:w-[380px] rounded-[22px] p-6 sm:p-8 will-change-transform">
                <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.04] tracking-[-0.03em]">
                  No hype. Just{" "}
                  <span className="text-[#4C6B46]">square stone.</span>
                </h2>

                <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#4F5B52]">
                  <strong className="font-semibold text-[#141A16]">
                    RASIKH
                  </strong>{" "}
                  means <em>firmly rooted</em>. From Bengaluru, we stand at the
                  bench, dress the lot, log the m³, and shoot the container load.
                </p>

                <button
                  type="button"
                  onClick={onJumpProcess}
                  className="mt-5 group inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#1E3021] hover:text-[#4C6B46] transition-colors cursor-pointer"
                >
                  <span className="underline underline-offset-4 decoration-[#1E3021]/30 group-hover:decoration-[#4C6B46]">
                    See Our 4-Step Process
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Scroll-staggered capability stack */}
            <div className="rasikh-cap-grid lg:col-span-3 lg:pl-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-3 mt-1 lg:mt-0">
              {CAPABILITY_BADGES.map((cap) => (
                <div
                  key={cap.id}
                  className="rasikh-cap-item flex items-center gap-3 rounded-[14px] bg-white/90 px-3.5 py-2.5 shadow-[0_8px_22px_-12px_rgba(20,26,22,0.12)] transition-transform duration-300 hover:translate-x-1 hover:bg-white will-change-transform"
                >
                  <span className="h-8 w-8 rounded-[10px] bg-[#E4ECE0] inline-flex items-center justify-center shrink-0">
                    <CapabilityIcon icon={cap.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] sm:text-[13px] font-semibold text-[#141A16] leading-snug">
                      {cap.label}
                    </p>
                    <p className="text-[11px] text-[#4F5B52] leading-snug mt-0.5">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BEAT 2: Visual Madanapalli White Split Showcase with Scroll-Scrubbed Stone Parallax & Light Sweep */}
          <div className="rasikh-spotlight-shell rasikh-elevated-card rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch will-change-transform">
            {/* Live scrolling stone photograph — zero flat box! */}
            <div className="relative lg:col-span-5 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#141A16]">
              <img
                src={withBasePath("/rasikh/stone-madanapalli-white.webp")}
                alt="Madanapalli White (Viscont White) granite slab and raw quarry cleft finish"
                width={900}
                height={1200}
                loading="lazy"
                className="rasikh-spotlight-img w-full h-[136%] -mt-[18%] object-cover select-none will-change-transform"
              />
              {/* Scrubbed sunlit gleam sweep across the polished stone face */}
              <div
                aria-hidden="true"
                className="rasikh-spotlight-gleam pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(115deg, rgba(255,250,234,0) 28%, rgba(255,248,220,0.42) 50%, rgba(255,250,234,0) 72%)",
                }}
              />
              <span className="absolute top-4 left-4 rounded-full bg-[#F6F7F2]/92 backdrop-blur-sm px-3 py-1 rasikh-mono text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#1E3021] shadow-sm">
                High Demand
              </span>
            </div>

            {/* Opposing-drift editorial copy */}
            <div className="rasikh-spotlight-copy lg:col-span-7 p-6 sm:p-9 lg:p-12 flex flex-col justify-center will-change-transform">
              <p className="text-[12px] font-semibold text-[#4C6B46]">
                {MADANAPALLI_SPOTLIGHT.origin} · {MADANAPALLI_SPOTLIGHT.tradeNames}
              </p>

              <h3 className="mt-2.5 rasikh-display font-extrabold text-[#141A16] text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.06] tracking-[-0.03em]">
                {MADANAPALLI_SPOTLIGHT.name}:{" "}
                <span className="text-[#4C6B46]">
                  {MADANAPALLI_SPOTLIGHT.headline}
                </span>
              </h3>

              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#4F5B52] max-w-[54ch]">
                {MADANAPALLI_SPOTLIGHT.body}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {MADANAPALLI_SPOTLIGHT.applications.map((app) => (
                  <span
                    key={app}
                    className="text-[12px] font-medium text-[#2A332D] bg-[#EFF2EA] px-3 py-1 rounded-full"
                  >
                    {app}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onEnquireMadanapalli}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] h-12 px-6 text-[13.5px] font-semibold shadow-[0_12px_28px_-12px_rgba(20,26,22,0.45)] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6B472]" />
                  <span>Ask for Madanapalli White</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>

          {/* BEAT 3: Interactive Hyper-Scroll Forest-Basalt Commitment Stage (01 -> 02 -> 03) */}
          <div className="rasikh-commitments-track relative h-[180svh] md:h-auto">
            <div className="rasikh-monolith sticky top-[24svh] md:static rounded-[28px] bg-[#1E3021] text-[#F6F7F2] px-6 sm:px-10 py-8 sm:py-11 shadow-[0_32px_68px_-24px_rgba(20,26,22,0.48)] overflow-hidden will-change-transform">
              {/* Warm brass radial drift light */}
              <div
                aria-hidden="true"
                className="rasikh-monolith-glow pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full opacity-25"
                style={{
                  background:
                    "radial-gradient(circle, #B9914A 0%, transparent 70%)",
                }}
              />

              {/* Scrubbed brass progress rail across top edge */}
              <div
                aria-hidden="true"
                className="relative z-10 h-[2px] w-full bg-[#F6F7F2]/12 rounded-full overflow-hidden mb-7"
              >
                <div className="rasikh-monolith-progress h-full w-full bg-gradient-to-r from-[#D6B472] via-[#7D9674] to-[#D6B472] origin-left scale-x-[0.33]" />
              </div>

              {/* Mobile: Dynamic sticky card morphing 01 -> 02 -> 03 as you scroll */}
              <div className="md:hidden relative z-10">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2">
                    {MONOLITH_COMMITMENTS.map((item, idx) => {
                      const active = idx === activeCommitmentIdx;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => onChangeCommitmentIdx(idx)}
                          aria-label={`Show commitment ${item.code}`}
                          className={`rasikh-mono text-[11px] font-semibold px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                            active
                              ? "bg-[#D6B472] text-[#141A16]"
                              : "bg-[#F6F7F2]/10 text-[#E4ECE0]/70"
                          }`}
                        >
                          {item.code}
                        </button>
                      );
                    })}
                  </div>
                  <span className="rasikh-mono text-[11px] text-[#E4ECE0]/65">
                    0{activeCommitmentIdx + 1} / 0{MONOLITH_COMMITMENTS.length}
                  </span>
                </div>

                <div className="min-h-[155px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCommitment.code}
                      initial={{ opacity: 0, y: 16, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -14, filter: "blur(3px)" }}
                      transition={{ duration: 0.28, ease: EASE_STONE }}
                    >
                      <span className="rasikh-mono text-[12px] font-semibold text-[#D6B472] tracking-[0.14em]">
                        {activeCommitment.code}
                      </span>
                      <h3 className="mt-2 rasikh-display text-[26px] font-bold text-[#F6F7F2] leading-[1.08]">
                        {activeCommitment.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.6] text-[#E4ECE0]/88">
                        {activeCommitment.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Desktop / Tablet: 3-column illuminated scroll spotlight (01 -> 02 -> 03) */}
              <div className="hidden md:grid relative z-10 grid-cols-3 gap-8">
                {MONOLITH_COMMITMENTS.map((item, idx) => {
                  const active = idx === activeCommitmentIdx;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => onChangeCommitmentIdx(idx)}
                      onMouseEnter={() => onChangeCommitmentIdx(idx)}
                      className={`text-left transition-all duration-500 rounded-[18px] p-4 -m-4 cursor-pointer ${
                        idx > 0
                          ? "border-l border-[#F6F7F2]/12 pl-8 rounded-l-none"
                          : ""
                      } ${
                        active
                          ? "opacity-100 translate-y-0"
                          : "opacity-55 hover:opacity-85 translate-y-1"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`rasikh-mono text-[11.5px] font-semibold tracking-[0.14em] transition-colors ${
                            active ? "text-[#D6B472]" : "text-[#E4ECE0]/60"
                          }`}
                        >
                          {item.code}
                        </span>
                        <span
                          className={`h-px flex-1 transition-all duration-500 ${
                            active ? "bg-[#D6B472]/70" : "bg-[#F6F7F2]/10"
                          }`}
                        />
                      </div>
                      <h3 className="mt-3 rasikh-display text-[22px] lg:text-[24px] font-bold text-[#F6F7F2] leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#E4ECE0]/85">
                        {item.body}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <OrganicWaveBottom fill="#E4ECE0" backFill="#DAE4D4" />
    </section>
  );
}
