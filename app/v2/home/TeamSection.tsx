"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { STACK, TEAM } from "./content";
import { gsap, useMotion } from "./motion";
import { BrandMark, Corners, Eyebrow, pad, Words } from "./ui";

const TunnelCanvas = dynamic(() => import("./TunnelCanvas"), { ssr: false });

const SLOTS = [
  "lg:left-0 lg:top-[8%]",
  "lg:right-0 lg:top-[8%]",
  "lg:left-0 lg:bottom-[8%]",
  "lg:right-0 lg:bottom-[8%]",
];

export function TeamSection() {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true);
        if (still) {
          // Render a few frames, then hold a still image.
          if (entry.isIntersecting && timer === undefined) {
            setVisible(true);
            timer = window.setTimeout(() => setVisible(false), 800);
          }
          return;
        }
        setVisible(entry.isIntersecting);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  useMotion(ref, (_, q) => {
    const trigger = stage.current!;
    gsap.fromTo(
      q("[data-tunnel]"),
      { scale: 1.25, opacity: 0.3 },
      { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger, start: "top bottom", end: "top 20%", scrub: true } },
    );
    gsap.fromTo(
      q("[data-orbit]"),
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger, start: "top 70%", end: "center center", scrub: true } },
    );
    gsap.fromTo(
      q("[data-role]"),
      { opacity: 0, y: 16, filter: "blur(6px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "filter",
        scrollTrigger: { trigger: q("[data-roles]")[0], start: "top 75%", once: true },
      },
    );
  });

  return (
    <section ref={ref} id="team" className="h-dark relative isolate overflow-hidden">
      <div ref={stage} className="h-wrap relative flex min-h-svh flex-col justify-center py-28 lg:py-32">
        <div data-tunnel className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          {mounted ? <TunnelCanvas active={visible} /> : null}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(17_17_17/0.85),rgb(17_17_17/0.2)_70%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-(--h-ink) to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 bg-linear-to-t from-(--h-ink) to-transparent" />

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center lg:min-h-[640px]">
          <div data-orbit aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 hidden aspect-square w-[min(46vw,640px)] -translate-1/2 lg:block">
            <div className="absolute inset-0 rounded-full border border-white/15" />
            <div className="h-spin absolute inset-[9%] rounded-full border border-dashed border-white/15" style={{ "--h-speed": "60s" } as CSSProperties} />
            <div className="h-spin absolute inset-0" style={{ "--h-speed": "22s" } as CSSProperties}>
              <span className="h-pulse absolute top-0 left-1/2 size-[10px] -translate-1/2 rounded-[3px] bg-(--h-accent)" />
            </div>
          </div>

          <div className="relative flex max-w-[34rem] flex-col lg:max-w-[min(34rem,40vw)] items-center text-center">
            <Eyebrow index="05">Team</Eyebrow>
            <h2 data-reveal="words" className="h-title mt-8 lg:text-[clamp(3rem,4.6vw,4.75rem)]!">
              <Words text={TEAM.title[0]} />
              <br />
              <Words text={TEAM.title[1]} className="opacity-45" />
            </h2>
            <p data-reveal="blur" data-delay="0.2" className="h-body mt-6 max-w-[26rem] text-white/70">
              {TEAM.summary}
            </p>
          </div>

          <ul data-roles className="mt-14 grid w-full gap-4 sm:grid-cols-2 lg:absolute lg:inset-0 lg:mt-0 lg:block">
            {TEAM.roles.map((role, i) => (
              <li key={role.title} data-role className={`relative bg-(--h-ink)/80 p-6 backdrop-blur-md lg:absolute lg:w-[min(24vw,300px)] ${SLOTS[i]}`}>
                <Corners className="opacity-60" />
                <span className="h-label text-(--h-accent)">{pad(i + 1)}</span>
                <h3 className="mt-8 font-heading text-2xl leading-tight font-medium">{role.title}</h3>
                <p className="mt-2 text-[0.95rem] text-white/60">{role.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-8">
        <p className="h-label h-wrap mb-6 text-white/50">Tools we build with</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <ul className="sr-only">
            {STACK.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div aria-hidden className="h-marquee" style={{ "--h-speed": "40s" } as CSSProperties}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {STACK.map((s) => (
                  <span key={s} className="flex items-center font-heading text-[clamp(1.75rem,3vw,2.75rem)] leading-none whitespace-nowrap text-white/80">
                    <span className="px-8">{s}</span>
                    <BrandMark className="h-5 w-auto text-(--h-accent)" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
