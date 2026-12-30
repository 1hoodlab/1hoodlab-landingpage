"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { HERO, SITE } from "./content";
import { gsap, useMotion } from "./motion";
import { Button, Roll, Words } from "./ui";

const HeroCloud = dynamic(() => import("./HeroCloud"), { ssr: false });

function RotatingWord() {
  const words = HERO.rotatingWords;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2400);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span className="inline-flex items-baseline">
      <span className="mr-1 text-(--h-accent)">(</span>
      <span className="inline-grid overflow-hidden pb-[0.14em] -mb-[0.14em]" aria-hidden>
        {words.map((word, i) => {
          const prev = (index - 1 + words.length) % words.length;
          const state =
            i === index
              ? "translate-y-0 opacity-100"
              : i === prev
                ? "-translate-y-full opacity-0"
                : "translate-y-full opacity-0 transition-none!";
          return (
            <span
              key={word}
              className={`col-start-1 row-start-1 inline-flex justify-start whitespace-nowrap transition-[translate,opacity] duration-700 ease-(--h-ease) ${state}`}
            >
              {word}
              <span className="ml-1 text-(--h-accent)">)</span>
            </span>
          );
        })}
      </span>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root, q) => {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.from(q("[data-hero-line]"), { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "power3.inOut" }, 0)
      .from(q("[data-word]"), { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.08 }, 0.1)
      .fromTo(
        q("[data-hero-fade]"),
        { opacity: 0, y: 14, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out", stagger: 0.08, clearProps: "filter" },
        0.5,
      );

    // Heading drifts slower than the page and fades out as the hero leaves.
    const scrub = { trigger: root, start: "top top", end: "bottom top", scrub: true };
    gsap
      .timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: scrub })
      .to(q("[data-hero-heading]"), { y: () => root.offsetHeight * 0.34 }, 0)
      .to(q("[data-hero-heading]"), { opacity: 0, duration: 0.62 }, 0)
      .to(q("[data-hero-foot]"), { y: () => root.offsetHeight * 0.14 }, 0)
      .to(q("[data-hero-foot]"), { opacity: 0, duration: 0.62 }, 0);
  });

  return (
    <section ref={ref} id="top" className="h-dark relative isolate flex min-h-svh flex-col overflow-hidden">
      <div className="h-guides" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-75 lg:opacity-100" aria-hidden>
        <HeroCloud />
      </div>
      <div className="h-grain" aria-hidden />

      <div className="h-wrap relative z-10 flex flex-1 flex-col pt-[calc(var(--header-height)+24px)] pb-6 md:pb-8">
        <div data-hero-heading className="flex flex-1 flex-col">
          <div data-intro>
            <div data-hero-line className="h-px bg-white/15" />
            <div data-hero-fade className="h-label mt-4 flex items-center justify-between gap-4">
              <p className="flex items-center gap-3">
                <span className="h-pulse size-[8px] shrink-0 rounded-[2px] bg-(--h-accent)" aria-hidden />
                {HERO.eyebrow}
              </p>
              <p className="hidden opacity-50 md:block">Design / Engineering / Blockchain / AI</p>
            </div>
          </div>

          <h1
            data-intro
            className="mt-8 flex flex-1 flex-col justify-between gap-40 pb-10 font-heading text-[clamp(3.6rem,min(11.6vw,19svh),15rem)] leading-[0.9] font-medium tracking-[-0.035em] max-md:text-[15.5vw] lg:gap-6 lg:pb-12"
          >
            <span className="block">
              <Words text={HERO.titleTop.join(" ")} />
            </span>{" "}
            <span className="block max-w-full self-end text-right">
              <Words text={HERO.titleBottom[0]} className="opacity-45" />{" "}
              <Words text={HERO.titleBottom[1]} />
            </span>
          </h1>
        </div>

        <div data-hero-foot data-intro>
          <div data-hero-line className="h-px bg-white/15" />
          <div className="grid gap-7 pt-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div data-hero-fade className="lg:col-span-4 2xl:col-span-5">
              <p className="h-body max-w-[30rem] text-white/70">{HERO.summary}</p>
            </div>
            <div data-hero-fade className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:col-span-5 lg:flex-nowrap 2xl:col-span-4">
              <Button href="#contact" variant="solid" className="max-sm:gap-2! max-sm:px-2! max-sm:text-[0.68rem]">
                Start a project
              </Button>
              <Button href="#portfolio" className="max-sm:gap-2! max-sm:px-2! max-sm:text-[0.68rem]">
                See our work
              </Button>
            </div>
            <div data-hero-fade className="hidden items-end justify-end gap-8 lg:col-span-3 lg:flex">
              <div className="shrink-0">
                <p className="font-heading text-xl whitespace-nowrap">
                  We ship <RotatingWord />
                </p>
                <a href={`mailto:${SITE.email}`} className="mt-2 inline-block text-sm text-white/60 hover:text-white">
                  <Roll>{SITE.email}</Roll>
                </a>
              </div>
              <a href="#about" className="h-label flex flex-col items-center gap-2 text-white/60" aria-label="Scroll to content">
                <span className="h-cue" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
