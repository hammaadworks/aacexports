"use client";

import React from "react";

/**
 * Self-drawing geological contour strata SVG.
 * Paths carry `.rasikh-contour-path` so GSAP ScrollTrigger scrubs stroke-dashoffset.
 */
export function HeroContourStrata({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 820"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        className="rasikh-contour-path"
        d="M-40 610C180 540 310 680 560 580C810 480 940 310 1200 340C1340 356 1420 290 1490 250"
        stroke="#7D9674"
        strokeOpacity="0.24"
        strokeWidth="1.4"
      />
      <path
        className="rasikh-contour-path"
        d="M-60 660C200 585 360 725 615 620C870 515 995 360 1240 385C1375 398 1440 340 1500 305"
        stroke="#7D9674"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <path
        className="rasikh-contour-path"
        d="M-80 715C210 645 415 765 675 660C935 555 1045 415 1295 435C1405 444 1465 395 1510 360"
        stroke="#B9914A"
        strokeOpacity="0.2"
        strokeWidth="1.1"
        strokeDasharray="6 8"
      />
      <path
        className="rasikh-contour-path"
        d="M700 -20C760 120 910 190 1070 140C1230 90 1350 155 1480 120"
        stroke="#7D9674"
        strokeOpacity="0.18"
        strokeWidth="1.1"
      />
      <path
        className="rasikh-contour-path"
        d="M780 -30C845 100 980 160 1125 110C1270 60 1380 120 1500 90"
        stroke="#B9914A"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      {/* Subtle geometric mineral prism ticks */}
      <g opacity="0.32" stroke="#4C6B46" strokeWidth="1.1">
        <path d="M128 210V226M120 218H136" />
        <path d="M1312 184V198M1305 191H1319" />
        <path d="M644 686V700M637 693H651" />
      </g>
    </svg>
  );
}

/**
 * Organic soft wave divider matching the airy sage transition band.
 */
export function OrganicWaveTop({ fill = "#E9EFE5" }: { fill?: string }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block w-full h-[54px] sm:h-[78px] lg:h-[98px] -mb-px"
    >
      <path
        d="M0 78C190 14 390 10 610 56C830 102 1030 108 1245 48C1330 24 1395 16 1440 28V120H0V78Z"
        fill={fill}
      />
    </svg>
  );
}

export function OrganicWaveBottom({ fill = "#E9EFE5" }: { fill?: string }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block w-full h-[54px] sm:h-[78px] lg:h-[98px] -mt-px"
    >
      <path
        d="M0 0H1440V52C1270 106 1055 112 835 64C615 16 405 10 205 68C115 94 48 92 0 76V0Z"
        fill={fill}
      />
    </svg>
  );
}

/**
 * Delicate layered stone-bench curve separating Hero from Stone Showcase.
 */
export function HeroStrataWave({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[38px] sm:h-[58px] lg:h-[76px] ${className}`}
    >
      <path
        d="M0 44C240 8 465 8 720 40C975 72 1200 72 1440 28"
        stroke="#7D9674"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
      <path
        d="M0 64C275 30 505 26 740 52C985 80 1215 74 1440 42"
        stroke="#B9914A"
        strokeOpacity="0.18"
        strokeWidth="1"
        strokeDasharray="4 7"
      />
    </svg>
  );
}
