"use client";

import { NAV_ITEMS, RASIKH_CONFIG } from "@/lib/rasikh/data";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { BrandMark } from "./BrandMark";

interface TopNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenWhatsApp: () => void;
}

export function TopNav({
  activeSection,
  onNavigate,
  onOpenWhatsApp,
}: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Thin hairline scroll progress indicator across top edge */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] bg-gradient-to-r from-[#4C6B46] via-[#7D9674] to-[#B9914A] pointer-events-none"
        aria-hidden="true"
      />

      <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Left brand anchor */}
          <button
            type="button"
            onClick={() => onNavigate("hero")}
            className={`pointer-events-auto rounded-full px-3 py-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] ${
              scrolled ? "rasikh-pill-surface" : "bg-white/60 backdrop-blur-sm"
            }`}
            aria-label={`${RASIKH_CONFIG.brandName} home`}
          >
            <BrandMark />
          </button>

          {/* Center floating pill navigation — desktop/tablet */}
          <nav
            aria-label="Primary"
            className="pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full rasikh-pill-surface"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative px-4 py-2 text-[13.5px] font-medium rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] cursor-pointer ${
                    isActive
                      ? "text-[#1E3021]"
                      : "text-[#4F5B52] hover:text-[#141A16]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="rasikh-nav-pill"
                      className="absolute inset-0 rounded-full bg-[#E9EFE5]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right solid dark forest-basalt CTA pill */}
          <motion.button
            type="button"
            onClick={onOpenWhatsApp}
            whileHover={{ y: -1.5, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="pointer-events-auto group inline-flex items-center gap-2 rounded-full bg-[#1E3021] hover:bg-[#141A16] text-[#F6F7F2] px-4 sm:px-5 h-10 sm:h-11 text-[13px] sm:text-[13.5px] font-semibold shadow-[0_10px_24px_-10px_rgba(20,26,22,0.45)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6B46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7F2] cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2.2}
            />
          </motion.button>
        </div>
      </header>
    </>
  );
}
