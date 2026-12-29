"use client";

import {
  MADANAPALLI_SPOTLIGHT,
  MONOLITH_COMMITMENTS,
  PROCESS_STAGES,
  STONE_SPECIMENS,
} from "@/lib/rasikh/data";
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
  const [activeStoneIdx, setActiveStoneIdx] = useState<number>(0);
  const [activeCommitmentIdx, setActiveCommitmentIdx] = useState<number>(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [presetStone, setPresetStone] = useState("");
  const [presetNotes, setPresetNotes] = useState("");

  // Smooth wheel inertia on desktop; keep native touch momentum untouched on mobile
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

    const onTick = (time: number) => lenis.raf(time * 1000);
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
      lenisRef.current.scrollTo(el, { duration: 1.0 });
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
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Continuous hyper-scroll choreography across BOTH desktop & mobile
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Shared reduced-motion-safe animations on ALL viewports
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Self-drawing hero geological contour strata
        gsap.utils.toArray<SVGPathElement>(".rasikh-contour-path").forEach((path) => {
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

        // 2. Hero depth peel
        gsap.to(".rasikh-hero-plateau", {
          y: -64,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".rasikh-hero-copy", {
          y: -28,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
        gsap.to(".rasikh-hero-sun", {
          y: 72,
          scale: 1.14,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.3,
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

        // 3. Smooth animated sheet transitions (lift + subtle scale instead of heavy color stripes)
        gsap.fromTo(
          ".rasikh-stones-stage",
          { y: 44, scale: 0.965 },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "#stones",
              start: "top bottom",
              end: "top 18%",
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          ".rasikh-process-stage",
          { y: 44, scale: 0.965 },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "#process",
              start: "top bottom",
              end: "top 18%",
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          ".rasikh-contact-stage",
          { y: 42, scale: 0.975 },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "#contact",
              start: "top bottom",
              end: "top 35%",
              scrub: 0.9,
            },
          }
        );

        // 4. Opposing dual-layer wave parallax around About
        gsap.to(".rasikh-wave-back", {
          xPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: "#about", start: "top bottom", end: "top 20%", scrub: 1 },
        });
        gsap.to(".rasikh-wave-front", {
          xPercent: -5,
          ease: "none",
          scrollTrigger: { trigger: "#about", start: "top bottom", end: "top 20%", scrub: 1 },
        });
        gsap.to(".rasikh-wave-back-bottom", {
          xPercent: -5,
          ease: "none",
          scrollTrigger: { trigger: "#about", start: "bottom bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to(".rasikh-wave-front-bottom", {
          xPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: "#about", start: "bottom bottom", end: "bottom top", scrub: 1 },
        });

        // 5. About hyper-scroll choreography: watermark + yard wipe + capabilities + Madanapalli sheen + monolith spotlight
        gsap.fromTo(
          ".rasikh-about-watermark",
          { xPercent: 12 },
          {
            xPercent: -14,
            ease: "none",
            scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: 1 },
          }
        );
        gsap.fromTo(
          ".rasikh-slab-wipe",
          { clipPath: "inset(16% 6% 0% 6% round 32px)", scale: 0.96 },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".rasikh-slab-wipe",
              start: "top 90%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );
        gsap.to(".rasikh-about-parallax", {
          yPercent: 9,
          ease: "none",
          scrollTrigger: { trigger: ".rasikh-slab-wipe", start: "top bottom", end: "bottom top", scrub: 1.1 },
        });
        gsap.fromTo(
          ".rasikh-about-card",
          { y: 40, scale: 0.97 },
          {
            y: -26,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".rasikh-slab-wipe", start: "top bottom", end: "bottom top", scrub: 1 },
          }
        );
        gsap.fromTo(
          ".rasikh-cap-item",
          { x: 26, opacity: 0.25 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".rasikh-cap-grid",
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );

        // Beat 2: Madanapalli White split parallax + daylight stone gleam sweep
        gsap.fromTo(
          ".rasikh-spotlight-shell",
          { y: 50, scale: 0.95 },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".rasikh-spotlight-shell",
              start: "top 92%",
              end: "top 40%",
              scrub: 0.9,
            },
          }
        );
        gsap.to(".rasikh-spotlight-img", {
          yPercent: 9,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: ".rasikh-spotlight-shell",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        });
        gsap.fromTo(
          ".rasikh-spotlight-gleam",
          { xPercent: -95, opacity: 0.15 },
          {
            xPercent: 95,
            opacity: 0.9,
            ease: "none",
            scrollTrigger: {
              trigger: ".rasikh-spotlight-shell",
              start: "top 85%",
              end: "bottom 20%",
              scrub: 1,
            },
          }
        );
        gsap.fromTo(
          ".rasikh-spotlight-copy",
          { y: 26 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: ".rasikh-spotlight-shell",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        // Beat 3: Forest-basalt monolith scrubbed brass rail + radial drift + active step 01 -> 02 -> 03
        gsap.fromTo(
          ".rasikh-monolith",
          { y: 40, scale: 0.95 },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".rasikh-commitments-track",
              start: "top 92%",
              end: "top 48%",
              scrub: 0.85,
            },
          }
        );
        gsap.fromTo(
          ".rasikh-monolith-glow",
          { xPercent: -35, yPercent: 15 },
          {
            xPercent: 25,
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
              trigger: ".rasikh-commitments-track",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
        gsap.fromTo(
          ".rasikh-monolith-progress",
          { scaleX: 0.25 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".rasikh-commitments-track",
              start: "top 70%",
              end: "bottom 35%",
              scrub: 0.5,
              onUpdate: (self) => {
                const nextIdx = Math.min(
                  MONOLITH_COMMITMENTS.length - 1,
                  Math.floor(self.progress * MONOLITH_COMMITMENTS.length)
                );
                setActiveCommitmentIdx((prev) => (prev === nextIdx ? prev : nextIdx));
              },
            },
          }
        );

        gsap.utils.toArray<HTMLElement>(".rasikh-reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 26, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        // 7. Panoramic footer hills + background watermarks
        gsap.fromTo(
          ".rasikh-footer-bg",
          { yPercent: 10, scale: 1.07 },
          {
            yPercent: -4,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom bottom", scrub: 1.1 },
          }
        );
        gsap.fromTo(
          ".rasikh-stones-watermark",
          { xPercent: -8 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: { trigger: "#stones", start: "top bottom", end: "bottom top", scrub: 1 },
          }
        );
        gsap.fromTo(
          ".rasikh-process-watermark",
          { xPercent: 8 },
          {
            xPercent: -10,
            ease: "none",
            scrollTrigger: { trigger: "#process", start: "top bottom", end: "bottom top", scrub: 1 },
          }
        );
      });

      // MOBILE continuous hyper-scroll powered by native CSS position: sticky + ScrollTrigger progress!
      // Zero pin-trap jitter on iOS/Android touch momentum.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: "#stones",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const nextIdx = Math.min(
              STONE_SPECIMENS.length - 1,
              Math.floor(self.progress * STONE_SPECIMENS.length)
            );
            setActiveStoneIdx((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        });

        const mobileProcessTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#process",
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                PROCESS_STAGES.length - 1,
                Math.floor(self.progress * PROCESS_STAGES.length)
              );
              setActiveProcessIdx((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });

        mobileProcessTl
          .fromTo(
            ".rasikh-process-cube",
            { rotate: -10, scale: 0.92 },
            { rotate: 14, scale: 1.06, ease: "none" },
            0
          )
          .fromTo(
            ".rasikh-process-orbit-svg",
            { rotate: -20 },
            { rotate: 42, ease: "none" },
            0
          );
      });

      // DESKTOP pinned hyper-scroll chapters
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: "#stones",
          start: "top top",
          end: "+=145%",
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#1E3021] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[#F6F7F2] focus:shadow-lg"
        >
          Skip to main content
        </a>

        <PageCurtain />

        <TopNav
          activeSection={activeSection}
          onNavigate={scrollTo}
          onOpenWhatsApp={() => openWhatsApp()}
        />

        <ChapterRail activeSection={activeSection} onNavigate={scrollTo} />

        <main id="main-content">
          <HeroSection
            onExploreStones={() => scrollTo("stones")}
            onOpenWhatsApp={() => openWhatsApp()}
          />

          <StoneDeckSection
            activeIndex={activeStoneIdx}
            onChangeIndex={setActiveStoneIdx}
            onEnquireStone={(stoneName) => openWhatsApp(stoneName)}
          />

          <AboutWaveSection
            activeCommitmentIdx={activeCommitmentIdx}
            onChangeCommitmentIdx={setActiveCommitmentIdx}
            onJumpProcess={() => scrollTo("process")}
            onEnquireMadanapalli={() =>
              openWhatsApp(
                MADANAPALLI_SPOTLIGHT.whatsappPreset,
                MADANAPALLI_SPOTLIGHT.whatsappNotes
              )
            }
          />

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
