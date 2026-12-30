"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { LabHeader } from "./components/LabHeader";
import { ContactSection } from "./components/home/ContactSection";
import { HeroSection } from "./components/home/HeroSection";
import { InsightsSection } from "./components/home/InsightsSection";
import { IntroSection } from "./components/home/IntroSection";
import { gsap, MOTION_OK, scrollToTarget, ScrollSmoother, ScrollTrigger, setupReveals, useMotion } from "./components/home/motion";
import { PortfolioSection } from "./components/home/PortfolioSection";
import { ProcessSection } from "./components/home/ProcessSection";
import { ServicesSection } from "./components/home/ServicesSection";
import { TeamSection } from "./components/home/TeamSection";
import "./components/home/home.css";

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);

  // Layout effect so the smoother exists before any section creates its triggers.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const smoother = ScrollSmoother.create({
        smooth: 1,
        effects: true,
        smoothTouch: 0.1,
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
      });
      return () => smoother.kill();
    });
    return () => mm.revert();
  }, []);

  useMotion(rootRef, (root) => {
    setupReveals(root);
    root.dataset.ready = "true";
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: { start: 0, end: "max", scrub: true } })
      .fromTo(meterRef.current, { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0)
      .fromTo(meterRef.current!.parentElement, { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.01);
  });

  useEffect(() => {
    // Route in-page anchors, including the header links, through the smoother.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element).closest?.('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || hash.length < 2 || !document.getElementById(hash.slice(1))) return;
      e.preventDefault();
      window.history.replaceState(null, "", hash);
      // Wait a frame so the mobile menu can release its scroll lock.
      requestAnimationFrame(() => scrollToTarget(hash));
    };
    document.addEventListener("click", onClick);

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const hash = window.location.hash;
      if (hash.length > 1 && document.getElementById(hash.slice(1))) {
        const smoother = ScrollSmoother.get();
        if (smoother) smoother.scrollTo(hash, false);
      }
    });

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[#111]" />

      <div className="relative z-60 pointer-events-auto text-[#e7e7e7]">
        <LabHeader />
      </div>

      <div aria-hidden className="pointer-events-none fixed top-1/2 right-3 z-40 hidden h-32 w-[2px] -translate-y-1/2 bg-white/30 mix-blend-difference opacity-0 lg:block">
        <div ref={meterRef} className="size-full origin-top bg-white" style={{ transform: "scaleY(0)" }} />
      </div>

      <div id="smooth-wrapper" className="relative z-0">
        <div id="smooth-content">
          <main ref={rootRef} className="h-root relative z-10 bg-[#111] text-[#e7e7e7]">
            <HeroSection />
            <IntroSection />
            <ServicesSection />
            <ProcessSection />
            <PortfolioSection />
            <TeamSection />
            <InsightsSection />
            <ContactSection />
          </main>
        </div>
      </div>
    </>
  );
}
