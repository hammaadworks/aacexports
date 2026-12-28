"use client";

import { PROCESS_STAGES, STONE_SPECIMENS } from "@/lib/rasikh/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AboutWaveSection } from "./AboutWaveSection";
import { FooterPanoramaSection } from "./FooterPanoramaSection";
import { HeroSection } from "./HeroSection";
import { MobileActionBar } from "./MobileActionBar";
import { ChapterRail, PageCurtain } from "./MotionPrimitives";
import { ProcessOrbitSection } from "./ProcessOrbitSection";
import { StoneDeckSection } from "./StoneDeckSection";
import { TopNav } from "./TopNav";
import { WhatsAppDrawer } from "./WhatsAppDrawer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SECTION_IDS = ["hero", "stones", "about", "process", "contact"] as const;

export function RasikhShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [activeStoneIdx, setActiveStoneIdx] = useState<number>(1);
  const [activeProcessIdx, setActiveProcessIdx] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [presetStone, setPresetStone] = useState("");
  const [presetNotes, setPresetNotes] = useState("");

  // Sync Lenis smooth inertia wheel scrolling with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.05 });
    } else {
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
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Hyper-scroll choreography: pinned desktop chapters, scrubbed watermarks, dual waves & slab wipes
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Shared reduced-motion-safe visual motion on ALL viewports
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

        // 2. Hero depth peel (monument surges forward, headline glides left, sunbeam sweeps)
        gsap.to(".rasikh-hero-plateau", {
          y: -76,
          scale: 1.09,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.1,
          },
        });

        gsap.to(".rasikh-hero-copy", {
          y: -44,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "85% top",
            scrub: 1,
          },
        });

        gsap.to(".rasikh-hero-sun", {
          y: 80,
          scale: 1.16,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.4,
          },
        });

        gsap.to(".rasikh-hero-beam", {
          xPercent: 18,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        gsap.to(".rasikh-hero-watermark", {
          xPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        // 3. Dual-layer opposing horizontal wave transitions
        gsap.to(".rasikh-wave-back", {
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "top 25%",
            scrub: 1,
          },
        });
        gsap.to(".rasikh-wave-front", {
          xPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "top 25%",
            scrub: 1,
          },
        });
        gsap.to(".rasikh-wave-back-bottom", {
          xPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "bottom bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".rasikh-wave-front-bottom", {
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "bottom bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        // 4. Quarry yard slab clip-path wipe reveal + internal parallax
        gsap.fromTo(
          ".rasikh-slab-wipe",
          { clipPath: "inset(14% 2% 0% 2% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: {
              trigger: ".rasikh-slab-wipe",
              start: "top 88%",
              end: "top 34%",
              scrub: 1,
            },
          }
        );

        gsap.to(".rasikh-about-parallax", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        gsap.fromTo(
          ".rasikh-about-card",
          { y: 28 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );

        // 5. Forest-basalt monolith arrival
        gsap.fromTo(
          ".rasikh-monolith",
          { y: 36, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".rasikh-monolith",
              start: "top 92%",
              end: "top 58%",
              scrub: 0.9,
            },
          }
        );

        // 6. Panoramic footer hills rise smoothly
        gsap.fromTo(
          ".rasikh-footer-bg",
          { yPercent: 8, scale: 1.06 },
          {
            yPercent: -5,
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

        // 7. Gentle horizontal watermark glides
        gsap.fromTo(
          ".rasikh-stones-watermark",
          { xPercent: -8 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: "#stones",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".rasikh-process-watermark",
          { xPercent: 8 },
          {
            xPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: "#process",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      // Mobile scroll energy (no pin traps on touch screens, buttery scrubbed motion!)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".rasikh-process-cube",
          { rotate: -10, scale: 0.92, y: 12 },
          {
            rotate: 12,
            scale: 1.06,
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: "#process",
              start: "top 85%",
              end: "bottom 20%",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".rasikh-process-orbit-svg",
          { rotate: -18 },
          {
            rotate: 36,
            ease: "none",
            scrollTrigger: {
              trigger: "#process",
              start: "top 85%",
              end: "bottom 20%",
              scrub: 1,
            },
          }
        );
      });

      // Desktop-only PINNED HYPER-SCROLL CHAPTERS (keeps touch scrolling free on mobile!)
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Pinned Chapter 1: Stone Deck auto-flips Jet Black -> Kuppam Green -> Black Galaxy
        ScrollTrigger.create({
          trigger: "#stones",
          start: "top top",
          end: "+=135%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const nextIdx = Math.min(
              STONE_SPECIMENS.length - 1,
              Math.floor(self.progress * STONE_SPECIMENS.length)
            );
            setActiveStoneIdx((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        });

        // Pinned Chapter 2: Process Cube rotates & advances stages 01 -> 02 -> 03 -> 04
        const processTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#process",
            start: "top top",
            end: "+=190%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                PROCESS_STAGES.length - 1,
                Math.floor(self.progress * PROCESS_STAGES.length)
              );
              setActiveProcessIdx((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });

        processTl
          .fromTo(
            ".rasikh-process-cube",
            { rotate: -8, scale: 0.94, y: 8 },
            { rotate: 12, scale: 1.07, y: -12, ease: "none" },
            0
          )
          .fromTo(
            ".rasikh-process-orbit-svg",
            { rotate: -14 },
            { rotate: 38, ease: "none" },
            0
          );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={containerRef} className="relative">
        <PageCurtain />

        <TopNav
          activeSection={activeSection}
          onNavigate={scrollTo}
          onOpenWhatsApp={() => openWhatsApp()}
        />

        <ChapterRail activeSection={activeSection} onNavigate={scrollTo} />

        <main>
          <HeroSection
            onExploreStones={() => scrollTo("stones")}
            onOpenWhatsApp={() => openWhatsApp()}
          />

          <StoneDeckSection
            activeIndex={activeStoneIdx}
            onChangeIndex={setActiveStoneIdx}
            onEnquireStone={(stoneName) => openWhatsApp(stoneName)}
          />

          <AboutWaveSection onJumpProcess={() => scrollTo("process")} />

          <ProcessOrbitSection
            activeIdx={activeProcessIdx}
            onChangeIdx={setActiveProcessIdx}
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
