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
        strokeOpacity="0.26"
        strokeWidth="1.5"
      />
      <path
        className="rasikh-contour-path"
        d="M-60 660C200 585 360 725 615 620C870 515 995 360 1240 385C1375 398 1440 340 1500 305"
        stroke="#7D9674"
        strokeOpacity="0.2"
        strokeWidth="1.25"
      />
      <path
        className="rasikh-contour-path"
        d="M-80 715C210 645 415 765 675 660C935 555 1045 415 1295 435C1405 444 1465 395 1510 360"
        stroke="#B9914A"
        strokeOpacity="0.24"
        strokeWidth="1.15"
      />
      <path
        className="rasikh-contour-path"
        d="M700 -20C760 120 910 190 1070 140C1230 90 1350 155 1480 120"
        stroke="#7D9674"
        strokeOpacity="0.2"
        strokeWidth="1.15"
      />
      <path
        className="rasikh-contour-path"
        d="M780 -30C845 100 980 160 1125 110C1270 60 1380 120 1500 90"
        stroke="#B9914A"
        strokeOpacity="0.18"
        strokeWidth="1.05"
      />
      <g opacity="0.34" stroke="#4C6B46" strokeWidth="1.1">
        <path d="M128 210V226M120 218H136" />
        <path d="M1312 184V198M1305 191H1319" />
        <path d="M644 686V700M637 693H651" />
      </g>
    </svg>
  );
}

/**
 * Dual-layer parallax organic wave transition (TOP of sage color block).
 * Back & front strata drift at opposing horizontal speeds under GSAP scroll scrub.
 */
export function OrganicWaveTop({
  fill = "#E4ECE0",
  backFill = "#DAE4D4",
}: {
  fill?: string;
  backFill?: string;
}) {
  return (
    <div className="relative w-full overflow-hidden -mb-px bg-[#EFF2EA] leading-none">
      {/* Rear parallax strata wave */}
      <svg
        viewBox="0 0 1600 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="rasikh-wave-back block w-[112%] -ml-[6%] h-[62px] sm:h-[90px] lg:h-[116px]"
      >
        <path
          d="M0 72C220 8 440 12 690 58C940 104 1190 96 1410 34C1490 12 1550 16 1600 32V130H0V72Z"
          fill={backFill}
        />
      </svg>

      {/* Foreground main sage wave */}
      <svg
        viewBox="0 0 1600 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="rasikh-wave-front absolute bottom-0 left-0 block w-[112%] -ml-[6%] h-[50px] sm:h-[74px] lg:h-[96px]"
      >
        <path
          d="M0 78C210 14 430 12 680 58C930 104 1150 106 1380 46C1475 22 1545 18 1600 30V120H0V78Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Dual-layer parallax organic wave transition (BOTTOM of sage color block).
 */
export function OrganicWaveBottom({
  fill = "#E4ECE0",
  backFill = "#DAE4D4",
}: {
  fill?: string;
  backFill?: string;
}) {
  return (
    <div className="relative w-full overflow-hidden -mt-px bg-[#F6F7F2] leading-none">
      {/* Rear parallax strata wave */}
      <svg
        viewBox="0 0 1600 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="rasikh-wave-back-bottom block w-[112%] -ml-[6%] h-[62px] sm:h-[90px] lg:h-[116px]"
      >
        <path
          d="M0 0H1600V62C1390 116 1160 118 910 70C660 22 410 18 190 74C95 98 36 96 0 82V0Z"
          fill={backFill}
        />
      </svg>

      {/* Foreground main sage wave */}
      <svg
        viewBox="0 0 1600 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="rasikh-wave-front-bottom absolute top-0 left-0 block w-[112%] -ml-[6%] h-[50px] sm:h-[74px] lg:h-[96px]"
      >
        <path
          d="M0 0H1600V50C1410 106 1175 112 925 64C675 16 445 10 225 68C125 94 52 92 0 76V0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Crisp topographic divider curve leading cleanly from Hero into Limestone Stone Band.
 */
export function HeroStrataWave({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[40px] sm:h-[60px] lg:h-[78px] ${className}`}
    >
      <path
        d="M0 44C240 8 465 8 720 40C975 72 1200 72 1440 28"
        stroke="#7D9674"
        strokeOpacity="0.24"
        strokeWidth="1.25"
      />
      <path
        d="M0 64C275 30 505 26 740 52C985 80 1215 74 1440 42"
        stroke="#B9914A"
        strokeOpacity="0.2"
        strokeWidth="1"
        strokeDasharray="4 7"
      />
    </svg>
  );
}
