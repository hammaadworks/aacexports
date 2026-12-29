"use client";

import { NAV_ITEMS } from "@/lib/rasikh/data";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark";

const EASE_STONE = [0.22, 1, 0.36, 1] as const;

/**
 * Brief architectural stone-shutter page arrival transition.
 * Two geometric blades part cleanly to reveal the already-rendered hero.
 * Honors prefers-reduced-motion by skipping immediately.
 */
export function PageCurtain() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 520);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none flex"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_STONE }}
        >
          {/* Left architectural slate blade */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.62, delay: 0.12, ease: EASE_STONE }}
            className="flex-1 bg-[#1E3021]"
          />
          {/* Right alabaster counter blade */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "100%" }}
            transition={{ duration: 0.62, delay: 0.12, ease: EASE_STONE }}
            className="flex-1 bg-[#F6F7F2]"
          />
          {/* Centered geometric stone prism pulse */}
          <motion.div
            initial={{ opacity: 1, scale: 0.94 }}
            animate={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.42, delay: 0.08, ease: EASE_STONE }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="rounded-full bg-[#F6F7F2] px-4 py-2.5 shadow-[0_14px_34px_-12px_rgba(20,26,22,0.35)]">
              <BrandMark compact />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Tactile cursor-pull micro-interaction for primary CTA pills.
 * Disabled automatically on coarse/touch pointers.
 */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  strength?: number;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
  strength = 0.22,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.5 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/**
 * Subtle right-edge vertical scroll chapter indicator (desktop xl+).
 * Lets visitors see & jump through the 5 hyper-scroll chapters instantly.
 */
interface ChapterRailProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function ChapterRail({ activeSection, onNavigate }: ChapterRailProps) {
  return (
    <aside
      aria-label="Page chapters"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 pointer-events-none"
    >
      {NAV_ITEMS.map((item, idx) => {
        const active = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={`Jump to ${item.label}`}
            className="pointer-events-auto group flex items-center gap-2.5 cursor-pointer py-0.5 focus-visible:outline-none"
          >
            <span
              className={`rasikh-mono text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 rounded-full bg-white/92 shadow-sm text-[#1E3021] transition-all duration-200 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none`}
            >
              0{idx + 1} · {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? "h-6 w-1.5 bg-[#B9914A]"
                  : "h-2 w-1.5 bg-[#7D9674]/35 group-hover:bg-[#4C6B46]/70"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
