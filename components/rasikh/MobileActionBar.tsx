"use client";

import { Compass, Layers, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import React from "react";

interface MobileActionBarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenWhatsApp: () => void;
}

/**
 * Mobile-native lower-thumb-zone floating tab dock (hidden on md+ desktop).
 * Uses shared-layout spring pill transitions and respects iOS safe-area insets.
 */
export function MobileActionBar({
  activeSection,
  onNavigate,
  onOpenWhatsApp,
}: MobileActionBarProps) {
  const stonesActive = activeSection === "stones";
  const processActive = activeSection === "process";

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pointer-events-none"
      style={{ paddingBottom: "max(14px, env(safe-area-inset-bottom))" }}
    >
      <div className="pointer-events-auto rasikh-pill-surface rounded-full p-1.5 flex items-center justify-between gap-1 max-w-[360px] mx-auto">
        <button
          type="button"
          onClick={() => onNavigate("stones")}
          className={`relative flex-1 h-11 rounded-full inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
            stonesActive ? "text-[#1E3021]" : "text-[#4F5B52]"
          }`}
        >
          {stonesActive && (
            <motion.span
              layoutId="rasikh-mobile-dock-pill"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="absolute inset-0 rounded-full bg-[#E4ECE0]"
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            <span>Stones</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("process")}
          className={`relative flex-1 h-11 rounded-full inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
            processActive ? "text-[#1E3021]" : "text-[#4F5B52]"
          }`}
        >
          {processActive && (
            <motion.span
              layoutId="rasikh-mobile-dock-pill"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="absolute inset-0 rounded-full bg-[#E4ECE0]"
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            <span>Process</span>
          </span>
        </button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onOpenWhatsApp}
          className="h-11 px-4 rounded-full bg-[#1E3021] text-[#F6F7F2] inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold shadow-sm cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#B9914A]" />
          <span>WhatsApp</span>
        </motion.button>
      </div>
    </div>
  );
}
