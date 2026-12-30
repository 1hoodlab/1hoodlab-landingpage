"use client";

import { Fragment, useRef } from "react";
import { INTRO } from "./content";
import { gsap, useMotion } from "./motion";
import { Eyebrow } from "./ui";

export function IntroSection() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (_, q) => {
    gsap.fromTo(
      q("[data-scrub-word]"),
      { opacity: 0.2 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: q("[data-statement]")[0], start: "top 80%", end: "bottom 50%", scrub: 0.4 },
      },
    );

    q("[data-count]").forEach((el) => {
      const raw = el.dataset.count!;
      const end = Number(raw);
      if (end > 100) return;
      const state = { v: 0 };
      gsap.to(state, {
        v: end,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(state.v)).padStart(raw.length, "0");
        },
      });
    });
  });

  const words = INTRO.statement.split(" ");

  return (
    <section ref={ref} id="about" className="h-dark h-section h-wrap overflow-hidden">
      <div className="h-guides h-guides-fade" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="relative grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3 lg:pt-3">
          <Eyebrow index="01">Who we are</Eyebrow>
        </div>
        <p
          data-statement
          className="font-heading text-[clamp(1.9rem,4.1vw,4.25rem)] leading-[1.12] font-normal tracking-[-0.02em] lg:col-span-9"
        >
          {words.map((word, i) => (
            <Fragment key={i}>
              <span data-scrub-word>{word}</span>{" "}
            </Fragment>
          ))}
        </p>
      </div>

      <div className="relative mt-20 md:mt-28">
        <div data-reveal="line" className="h-px bg-white/15" />
        <dl data-reveal="stagger" className="grid md:grid-cols-3">
          {INTRO.facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`grid grid-cols-[8.5rem_1fr] content-center gap-x-4 gap-y-2 border-white/15 py-6 max-md:not-last:border-b md:flex md:flex-col md:gap-6 md:py-10 md:pr-8 ${i > 0 ? "md:border-l md:pl-8" : ""}`}
            >
              <dt className="h-label self-end text-white/55 max-md:col-start-2 md:self-auto">{fact.label}</dt>
              <dd
                data-count={fact.value}
                className="font-heading text-[clamp(3.25rem,10vw,10rem)] max-md:col-start-1 max-md:row-span-2 max-md:row-start-1 max-md:self-center leading-[0.85] font-medium tracking-[-0.04em] tabular-nums"
              >
                {fact.value}
              </dd>
              <dd className="max-w-[20rem] text-white/60 max-md:col-start-2 max-md:text-sm">{fact.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
