"use client";

import { useState } from "react";
import { INSIGHTS } from "./content";
import { ScrollTrigger } from "./motion";
import { Button, Eyebrow, pad, Words } from "./ui";

export function InsightsSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="insights" className="h-light h-section h-wrap">
      <div data-reveal="line" className="mb-5 h-px bg-black/15" />
      <Eyebrow index="06">Insights</Eyebrow>

      <div className="mt-8 grid gap-12 md:mt-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 data-reveal="words" className="h-title lg:text-[clamp(2.75rem,4.4vw,4.75rem)]!">
            <Words text="Notes from" /> <Words text="the build." className="opacity-40" />
          </h2>
          <div data-reveal="blur" data-delay="0.2" className="mt-8 max-w-sm">
            <p className="h-body opacity-70">Principles we come back to on every project, from the first scope to the last deploy.</p>
            <Button href="#contact" className="mt-8">
              Ask us anything
            </Button>
          </div>
        </div>

        <ul data-reveal="stagger" className="border-b border-black/15 lg:col-span-8">
          {INSIGHTS.map((item, i) => {
            const on = open === i;
            return (
              <li key={item.title} className="border-t border-black/15">
                <h3>
                  <button
                    type="button"
                    id={`insight-btn-${i}`}
                    aria-expanded={on}
                    aria-controls={`insight-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-start gap-x-6 gap-y-3 py-7 text-left md:grid-cols-[11rem_1fr_auto]"
                  >
                    <span className="h-label flex items-center gap-3 pt-1.5 opacity-60 max-md:col-span-2">
                      <span>{pad(i + 1)}</span>
                      {item.topic}
                    </span>
                    <span className="font-heading text-[clamp(1.35rem,2.1vw,2rem)] leading-[1.15] font-medium tracking-[-0.015em] text-balance transition-transform duration-500 ease-(--h-ease) group-hover:translate-x-2">
                      {item.title}
                    </span>
                    <span
                      aria-hidden
                      className={`relative grid size-10 place-items-center rounded-[8px] border transition-colors duration-400 ${on ? "border-(--h-ink) bg-(--h-ink) text-(--h-text)" : "border-black/20 group-hover:border-black"}`}
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className={`absolute h-3.5 w-px bg-current transition-transform duration-500 ease-(--h-ease) ${on ? "rotate-90" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`insight-${i}`}
                  role="region"
                  aria-labelledby={`insight-btn-${i}`}
                  className="h-collapse"
                  data-open={on}
                  inert={!on}
                  onTransitionEnd={(e) => {
                    if (e.target === e.currentTarget) ScrollTrigger.refresh();
                  }}
                >
                  <div>
                    <div className="grid gap-4 pb-9 md:ml-[12.5rem] md:grid-cols-2 md:gap-8 md:pr-16">
                      {item.body.map((para) => (
                        <p key={para} className="h-body opacity-70">
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
