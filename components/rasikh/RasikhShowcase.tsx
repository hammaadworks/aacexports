"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AboutWaveSection } from "./AboutWaveSection";
import { FooterPanoramaSection } from "./FooterPanoramaSection";
import { HeroSection } from "./HeroSection";
import { MobileActionBar } from "./MobileActionBar";
import { ProcessOrbitSection } from "./ProcessOrbitSection";
import { StoneDeckSection } from "./StoneDeckSection";
import { TopNav } from "./TopNav";
import { WhatsAppDrawer } from "./WhatsAppDrawer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SECTION_IDS = ["hero", "stones", "about", "process", "contact"] as const;

export function RasikhShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [presetStone, setPresetStone] = useState("");
  const [presetNotes, setPresetNotes] = useState("");

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const openWhatsApp = useCallback((stone = "", notes = "") => {
    setPresetStone(stone);
    setPresetNotes(notes);
    setDrawerOpen(true);
  }, []);

  // Track active navigation pill via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: "-38% 0px -48% 0px",
          threshold: 0.01,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Hyper-scroll choreography via GSAP ScrollTrigger (safe under React strict mode & reduced motion)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Self-drawing hero geological contour SVG strata
        const paths = gsap.utils.toArray<SVGPathElement>(".rasikh-contour-path");
        paths.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length * 0.45,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        });

        // 2. Hero parallax — plateau glides upward gently, sun halo lags behind
        gsap.to(".rasikh-hero-plateau", {
          y: -58,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.1,
          },
        });

        gsap.to(".rasikh-hero-sun", {
          y: 65,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.4,
          },
        });

        // 3. Subtle section heading lifts
        gsap.utils.toArray<HTMLElement>(".rasikh-reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 26, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

        // 4. Quarry yard parallax inside organic rounded frame
        gsap.to(".rasikh-about-parallax", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        // 5. Process split granite cube subtle rotation on scroll
        gsap.to(".rasikh-process-cube", {
          rotate: 6,
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: "#process",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        // 6. Panoramic Karnataka hills gentle rise at closing CTA
        gsap.fromTo(
          ".rasikh-footer-bg",
          { yPercent: 6, scale: 1.04 },
          {
            yPercent: -4,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#contact",
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1.2,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={containerRef} className="relative">
        <TopNav
          activeSection={activeSection}
          onNavigate={scrollTo}
          onOpenWhatsApp={() => openWhatsApp()}
        />

        <main>
          <HeroSection
            onExploreStones={() => scrollTo("stones")}
            onOpenWhatsApp={() => openWhatsApp()}
          />

          <StoneDeckSection
            onEnquireStone={(stoneName) => openWhatsApp(stoneName)}
          />

          <AboutWaveSection onJumpProcess={() => scrollTo("process")} />

          <ProcessOrbitSection
            onOpenWhatsApp={(notes) => openWhatsApp("", notes)}
          />
        </main>

        <FooterPanoramaSection
          onOpenWhatsApp={() => openWhatsApp()}
          onScrollTop={() => scrollTo("hero")}
        />

        <MobileActionBar
          activeSection={activeSection}
          onNavigate={scrollTo}
          onOpenWhatsApp={() => openWhatsApp()}
        />

        <WhatsAppDrawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          initialStone={presetStone}
          initialNotes={presetNotes}
        />
      </div>
    </MotionConfig>
  );
}
