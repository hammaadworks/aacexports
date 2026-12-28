"use client";

import {
  CAPABILITY_BADGES,
  CapabilityBadge,
  MONOLITH_COMMITMENTS,
} from "@/lib/rasikh/data";
import {
  ArrowRight,
  Box,
  Compass,
  Layers,
  Ruler,
  ShieldCheck,
  Ship,
} from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { OrganicWaveBottom, OrganicWaveTop } from "./LayeredSvg";

interface AboutWaveSectionProps {
  onJumpProcess: () => void;
}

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

export function AboutWaveSection({ onJumpProcess }: AboutWaveSectionProps) {
  return (
    <section id="about" className="relative overflow-x-clip">
      <OrganicWaveTop fill="#E4ECE0" backFill="#DAE4D4" />

      <div className="bg-[#E4ECE0] py-14 sm:py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 items-center">
            {/* Wide organic rounded quarry yard image with scrubbed clip-path slab reveal */}
            <div className="lg:col-span-9 relative">
              <div className="rasikh-slab-wipe relative rounded-[28px] overflow-hidden aspect-[16/10] sm:aspect-[16/9] shadow-[0_28px_64px_-24px_rgba(20,26,22,0.28)]">
                <img
                  src="/rasikh/about-yard.webp"
                  alt="Sunlit South Indian granite quarry yard with stacked dimensional blocks and misty hills"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="rasikh-about-parallax w-full h-[118%] -mt-[9%] object-cover select-none"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#141A16]/12 via-transparent to-[#E4ECE0]/35 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Elevated crisp white editorial card with subtle counter-parallax */}
              <div className="rasikh-about-card rasikh-elevated-card relative lg:absolute lg:right-[-28px] lg:top-1/2 lg:-translate-y-1/2 mt-5 lg:mt-0 w-full lg:w-[350px] xl:w-[375px] rounded-[22px] p-6 sm:p-8">
                <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(1.9rem,3.2vw,2.5rem)] leading-[1.02] tracking-[-0.03em]">
                  Built to <span className="text-[#4C6B46]">Endure.</span>
                </h2>

                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#4F5B52]">
                  <strong className="font-semibold text-[#141A16]">
                    RASIKH
                  </strong>{" "}
                  means <em>firmly rooted</em>. Operating out of Bengaluru, we
                  trade dimensional rough granite blocks, finished slabs, and
                  natural stones sourced directly across South India.
                </p>

                <button
                  type="button"
                  onClick={onJumpProcess}
                  className="mt-6 group inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#1E3021] hover:text-[#4C6B46] transition-colors cursor-pointer"
                >
                  <span className="underline underline-offset-4 decoration-[#1E3021]/30 group-hover:decoration-[#4C6B46]">
                    See Our 4-Step Process
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right vertical capability stack */}
            <div className="lg:col-span-3 lg:pl-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-3 mt-4 lg:mt-0">
              {CAPABILITY_BADGES.map((cap, idx) => (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 1, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 rounded-[14px] bg-white/88 px-3.5 py-2.5 shadow-[0_8px_22px_-12px_rgba(20,26,22,0.12)] transition-colors hover:bg-white"
                >
                  <span className="h-8 w-8 rounded-[10px] bg-[#E4ECE0] inline-flex items-center justify-center shrink-0">
                    <CapabilityIcon icon={cap.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-[#141A16] leading-tight truncate">
                      {cap.label}
                    </p>
                    <p className="text-[11px] text-[#4F5B52] leading-tight truncate mt-0.5">
                      {cap.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bold deep forest-basalt color-block monolith band inside the sunlit sage world */}
          <div className="rasikh-monolith rounded-[28px] bg-[#1E3021] text-[#F6F7F2] px-6 sm:px-10 py-8 sm:py-10 shadow-[0_28px_60px_-24px_rgba(20,26,22,0.45)] relative overflow-hidden">
            {/* Subtle brass diagonal sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full opacity-20"
              style={{
                background:
                  "radial-gradient(circle, #B9914A 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8">
              {MONOLITH_COMMITMENTS.map((item, idx) => (
                <div
                  key={item.code}
                  className={
                    idx > 0
                      ? "md:border-l md:border-[#F6F7F2]/14 md:pl-8"
                      : ""
                  }
                >
                  <span className="rasikh-mono text-[11.5px] font-semibold text-[#D6B472] tracking-[0.14em]">
                    {item.code}
                  </span>
                  <h3 className="mt-2 rasikh-display text-[21px] sm:text-[23px] font-bold text-[#F6F7F2] leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#E4ECE0]/82">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <OrganicWaveBottom fill="#E4ECE0" backFill="#DAE4D4" />
    </section>
  );
}
