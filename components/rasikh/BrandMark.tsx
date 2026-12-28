"use client";

import React from "react";

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className = "" }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Sculptural isometric granite block emblem */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top sunlit quarry plane */}
        <path
          d="M18 3L31 10.5L18 18L5 10.5L18 3Z"
          fill="#7D9674"
        />
        {/* Left raw cleft face */}
        <path
          d="M5 10.5L18 18V33L5 25.5V10.5Z"
          fill="#1E3021"
        />
        {/* Right mirror-polished basalt face */}
        <path
          d="M31 10.5L18 18V33L31 25.5V10.5Z"
          fill="#141A16"
        />
        {/* Subtle brass geological cleavage line */}
        <path
          d="M18 18L31 10.5M18 18V33"
          stroke="#B9914A"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {!compact && (
        <span className="flex flex-col items-start text-left leading-none">
          <span className="rasikh-display text-[17px] font-bold tracking-[-0.03em] text-[#141A16]">
            RASIKH
          </span>
          <span className="text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#4F5B52]">
            Global Resources
          </span>
        </span>
      )}
    </span>
  );
}
