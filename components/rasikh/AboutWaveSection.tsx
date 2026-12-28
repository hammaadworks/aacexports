"use client";

import { CAPABILITY_BADGES, CapabilityBadge } from "@/lib/rasikh/data";
import {
  Box,
  Compass,
  Layers,
  Ruler,
  ShieldCheck,
  Ship,
  ArrowRight,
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
      <OrganicWaveTop fill="#E9EFE5" />

      <div className="bg-[#E9EFE5] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 items-center">
            {/* Wide organic rounded quarry yard image (left + overlapping card) */}
            <div className="lg:col-span-9 relative">
              <div className="relative rounded-[28px] overflow-hidden aspect-[16/10] sm:aspect-[16/9] shadow-[0_24px_60px_-24px_rgba(20,26,22,0.25)]">
                <img
                  src="/rasikh/about-yard.webp"
                  alt="Sunlit South Indian granite quarry yard with stacked dimensional blocks and misty hills"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="rasikh-about-parallax w-full h-[116%] -mt-[8%] object-cover select-none"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#141A16]/12 via-transparent to-[#E9EFE5]/35 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Elevated crisp white editorial card overlapping right edge on desktop */}
              <motion.div
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="rasikh-elevated-card relative lg:absolute lg:right-[-28px] lg:top-1/2 lg:-translate-y-1/2 mt-5 lg:mt-0 w-full lg:w-[345px] xl:w-[370px] rounded-[22px] p-6 sm:p-8"
              >
                <h2 className="rasikh-display font-extrabold text-[#141A16] text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.03] tracking-[-0.03em]">
                  Built to{" "}
                  <span className="text-[#4C6B46]">Endure.</span>
                </h2>

                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#4F5B52]">
                  <strong className="font-semibold text-[#141A16]">
                    RASIKH
                  </strong>{" "}
                  means <em>firmly rooted</em>. Based in Bengaluru, we focus on
                  trading dimensional rough granite blocks, slabs, and natural
                  stones — connecting international buyers with verified South
                  Indian quarry deposits and disciplined export execution.
                </p>

                <button
                  type="button"
                  onClick={onJumpProcess}
                  className="mt-6 group inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#1E3021] hover:text-[#4C6B46] transition-colors cursor-pointer"
                >
                  <span className="underline underline-offset-4 decoration-[#1E3021]/30 group-hover:decoration-[#4C6B46]">
                    How We Source
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </div>

            {/* Right vertical stack of capability pills (echoing the reference right icon column) */}
            <div className="lg:col-span-3 lg:pl-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-3 mt-4 lg:mt-0">
              {CAPABILITY_BADGES.map((cap, idx) => (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 1, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 rounded-[14px] bg-white/85 px-3.5 py-2.5 shadow-[0_8px_22px_-12px_rgba(20,26,22,0.12)] transition-colors hover:bg-white"
                >
                  <span className="h-8 w-8 rounded-[10px] bg-[#E9EFE5] inline-flex items-center justify-center shrink-0">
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
        </div>
      </div>

      <OrganicWaveBottom fill="#E9EFE5" />
    </section>
  );
}
