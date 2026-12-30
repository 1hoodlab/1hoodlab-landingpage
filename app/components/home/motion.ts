"use client";

import gsap from "gsap";
import ScrollSmoother from "gsap/ScrollSmoother";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, type RefObject } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const PINNED = "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 640px)";

/** Runs GSAP setup scoped to a section, only when the media query matches. */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (root: HTMLElement, q: (selector: string) => HTMLElement[]) => void | (() => void),
  query: string = MOTION_OK,
) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(query, () => setup(root, (selector) => gsap.utils.toArray<HTMLElement>(selector, root)));
    return () => mm.revert();
    // Setup callbacks are static per section.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, query]);
}

export function scrollToTarget(target: string | number) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : null;
  if (typeof target === "string" && !el) return;
  const smoother = ScrollSmoother.get();
  if (smoother) {
    const y = el ? smoother.offset(el, "top top") : (target as number);
    const max = ScrollTrigger.maxScroll(window);
    smoother.scrollTo(Math.min(Math.max(y, 0), max), true);
    return;
  }
  const top = el ? el.getBoundingClientRect().top + window.scrollY : (target as number);
  window.scrollTo({ top, behavior: "auto" });
}

/** Shared scroll reveals, driven by data attributes inside the root. */
export function setupReveals(root: HTMLElement) {
  const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, root);
  const once = (trigger: Element, start = "top 86%"): ScrollTrigger.Vars => ({
    trigger,
    start,
    once: true,
  });

  all("[data-reveal='words']").forEach((el) => {
    gsap.from(el.querySelectorAll("[data-word]"), {
      yPercent: 115,
      duration: 1,
      ease: "power4.out",
      stagger: 0.04,
      scrollTrigger: once(el),
    });
  });

  all("[data-reveal='blur']").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, filter: "blur(10px)", y: 12 },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 1.3,
        ease: "power2.out",
        delay: Number(el.dataset.delay ?? 0),
        clearProps: "filter,transform,opacity",
        scrollTrigger: once(el),
      },
    );
  });

  all("[data-reveal='stagger']").forEach((el) => {
    gsap.fromTo(
      el.children,
      { opacity: 0, filter: "blur(6px)", y: 12 },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "filter,transform,opacity",
        scrollTrigger: once(el, "top 90%"),
      },
    );
  });

  all("[data-reveal='line']").forEach((el) => {
    gsap.from(el, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.2,
      ease: "power3.inOut",
      scrollTrigger: once(el, "top 92%"),
    });
  });
}

export { gsap, ScrollSmoother, ScrollTrigger };
