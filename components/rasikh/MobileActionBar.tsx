"use client";

import { Compass, Layers, MessageCircle } from "lucide-react";
import React from "react";

interface MobileActionBarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenWhatsApp: () => void;
}

/**
 * Mobile-native lower-thumb-zone dock (hidden on md+ desktop).
 * Respects iOS safe-area bottom inset.
 */
export function MobileActionBar({
  activeSection,
  onNavigate,
  onOpenWhatsApp,
}: MobileActionBarProps) {
  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pointer-events-none"
      style={{ paddingBottom: "max(14px, env(safe-area-inset-bottom))" }}
    >
      <div className="pointer-events-auto rasikh-pill-surface rounded-full p-1.5 flex items-center justify-between gap-1 max-w-[360px] mx-auto">
        <button
          type="button"
          onClick={() => onNavigate("stones")}
          className={`flex-1 h-11 rounded-full inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
            activeSection === "stones"
              ? "bg-[#E9EFE5] text-[#1E3021]"
              : "text-[#4F5B52]"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Stones</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("process")}
          className={`flex-1 h-11 rounded-full inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
            activeSection === "process"
              ? "bg-[#E9EFE5] text-[#1E3021]"
              : "text-[#4F5B52]"
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Process</span>
        </button>

        <button
          type="button"
          onClick={onOpenWhatsApp}
          className="h-11 px-4 rounded-full bg-[#1E3021] text-[#F6F7F2] inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold shadow-sm active:scale-95 transition-transform cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#B9914A]" />
          <span>WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
