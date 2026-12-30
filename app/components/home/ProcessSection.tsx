"use client";

import { useRef, useState } from "react";
import { PROCESS } from "./content";
import { gsap, PINNED, scrollToTarget, ScrollTrigger, useMotion } from "./motion";
import { Corners, Eyebrow, pad, Words } from "./ui";

const TICKS_PER_STEP = 24;
const TICK_GAP = 22;

export function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const count = PROCESS.length;

  useMotion(
    ref,
    (_, q) => {
      const stage = q("[data-process]")[0];
      const strip = q("[data-strip]")[0];
      const span = TICKS_PER_STEP * TICK_GAP;
      const tween = gsap.fromTo(
        strip,
        { x: 0 },
        {
          x: -span * (count - 1),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${window.innerHeight * 0.7 * (count - 1)}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.round(self.progress * (count - 1))),
          },
        },
      );
      trigger.current = tween.scrollTrigger ?? null;
      return () => {
        trigger.current = null;
      };
    },
    PINNED,
  );

  const goTo = (i: number) => {
    const st = trigger.current;
    if (!st) return;
    scrollToTarget(st.start + ((st.end - st.start) * i) / (count - 1) + (i === 0 ? 1 : 0));
  };

  return (
    <section ref={ref} id="process" className="h-dark relative">
      <div data-process className="h-process h-wrap relative isolate flex flex-col overflow-hidden py-24 lg:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(60%_70%_at_50%_100%,rgb(255_106_61/0.22),transparent_70%)]"
        />
        <div className="h-guides h-guides-fade -z-10" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="h-only-pinned flex flex-col items-center pt-[104px] text-center">
          <Eyebrow index="03">How we work</Eyebrow>
          <h2 data-reveal="words" className="mt-5 font-heading text-[clamp(1.75rem,4.4svh,3rem)] leading-none font-medium tracking-[-0.02em]">
            <Words text="From first call" /> <Words text="to live product." className="opacity-40" />
          </h2>
        </div>
        <div className="h-only-flow mb-12">
          <Eyebrow index="03">How we work</Eyebrow>
          <h2 data-reveal="words" className="h-title mt-8">
            <Words text="From first call" /> <Words text="to live product." className="opacity-40" />
          </h2>
        </div>

        {/* Rolling step counter */}
        <div className="h-only-pinned mt-auto flex flex-col items-center">
          <div aria-hidden className="flex font-heading text-[clamp(5rem,17svh,10rem)] leading-none font-medium tracking-[-0.04em] tabular-nums">
            <span className="opacity-30">0</span>
            <span className="block h-[1em] overflow-hidden">
              <span className="block transition-transform duration-700 ease-(--h-ease)" style={{ transform: `translateY(-${active}em)` }}>
                {PROCESS.map((step, i) => (
                  <span key={step.title} className="block h-[1em]">
                    {i + 1}
                  </span>
                ))}
              </span>
            </span>
          </div>
        </div>

        <ol className="h-process-steps grid gap-12 md:grid-cols-2 lg:pb-0">
          {PROCESS.map((step, i) => (
            <li
              key={step.title}
              data-active={i === active}
              className="h-process-step flex flex-col items-start border-t border-white/15 pt-6"
            >
              <span className="h-only-flow font-heading text-6xl leading-none text-(--h-accent)">{pad(i + 1)}</span>
              <h3 className="h-process-title mt-5 font-heading text-3xl font-medium">{step.title}</h3>
              <p className="h-body mt-4 max-w-[32rem] text-white/65">{step.summary}</p>
              <p className="h-label relative mt-6 px-4 py-3">
                <Corners className="opacity-50" />
                <span className="opacity-50">Output / </span>
                {step.output}
              </p>
            </li>
          ))}
        </ol>

        <div className="h-only-pinned relative mt-auto pt-8 pb-10">
          <div aria-hidden className="relative h-[18svh] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_25%,black_75%,transparent)]">
            <div data-strip className="absolute bottom-0 left-1/2 flex h-full items-end" style={{ marginLeft: -TICKS_PER_STEP * TICK_GAP * 2 }}>
              {Array.from({ length: TICKS_PER_STEP * (count + 3) + 1 }, (_, i) => {
                const major = i % TICKS_PER_STEP === 0;
                const mid = i % 6 === 0;
                return (
                  <span key={i} className="flex h-full shrink-0 items-end" style={{ width: TICK_GAP }}>
                    <span
                      className={`w-px ${major ? "bg-white" : "bg-white/30"}`}
                      style={{ height: major ? "100%" : mid ? "55%" : "28%" }}
                    />
                  </span>
                );
              })}
            </div>
            <span className="absolute bottom-0 left-1/2 h-full w-px bg-(--h-accent)" />
            <span className="h-pulse absolute top-0 left-1/2 size-[10px] -translate-x-1/2 rounded-[3px] bg-(--h-accent)" />
          </div>
          <div className="mx-auto mt-6 flex max-w-2xl justify-between">
            {PROCESS.map((step, i) => (
              <button
                key={step.title}
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === active ? "step" : undefined}
                className={`h-label cursor-pointer px-3 py-2 transition-opacity duration-400 ${i === active ? "opacity-100" : "opacity-40 hover:opacity-80"}`}
              >
                {pad(i + 1)} {step.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
