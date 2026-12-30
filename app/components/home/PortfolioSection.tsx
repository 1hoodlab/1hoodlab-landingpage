"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PROJECTS, SITE } from "./content";
import { ProjectArtwork } from "./ProjectArtwork";
import { scrollToTarget, ScrollSmoother, ScrollTrigger } from "./motion";
import { Arrow, Button, Corners, pad, SectionHead } from "./ui";

type Project = (typeof PROJECTS)[number];

const artStyle = (p: Project) =>
  ({ "--art": p.background, "--h-solid-bg": p.color, "--h-solid-fg": p.background, background: p.background, color: p.color }) as CSSProperties;

function Preview({ project, index }: { project: Project; index: number }) {
  return (
    <div className="flex h-full flex-col p-6 md:p-8" style={artStyle(project)}>
      <div className="h-label flex justify-between">
        <span>
          {pad(index + 1)} / {pad(PROJECTS.length)}
        </span>
        <span>{project.category}</span>
      </div>
      <div data-art className="relative my-5 h-[220px] lg:h-auto lg:min-h-0 lg:flex-1">
        <Corners className="opacity-40" />
        <ProjectArtwork kind={project.art} className="absolute inset-0 size-full p-3" />
      </div>
      <p className="h-body max-w-[32rem] lg:min-h-[4.65em]">{project.summary}</p>
      <div className="mt-5 flex flex-col items-start gap-5">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full border border-current/30 px-3 py-1 text-[0.8rem] font-medium">
              {s}
            </li>
          ))}
        </ul>
        <Button href={project.href} variant="solid" external>
          View on GitHub
        </Button>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const intent = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(intent.current), []);

  const select = (i: number) => {
    window.clearTimeout(intent.current);
    if (i === active) return;
    setPrevious(active);
    setActive(i);
  };

  // A short delay keeps the selection when the pointer crosses rows on its way to the preview.
  const hover = (i: number) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => select(i), 90);
  };

  return (
    <section id="portfolio" className="h-light h-section h-wrap">
      <SectionHead
        index="04"
        label="Portfolio"
        title="Selected work"
        muted="from the lab."
        aside={
          <>
            <p>Wallets, data infrastructure and protocol research we have built and opened up on GitHub.</p>
            <Button href={SITE.github} external className="mt-6">
              All repositories
            </Button>
          </>
        }
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div data-reveal="blur" className="hidden lg:col-span-5 lg:block">
          <div className="relative isolate h-full min-h-[560px] overflow-hidden rounded-[20px]">
            {previous !== null ? (
              <div className="absolute inset-0" aria-hidden inert>
                <Preview project={PROJECTS[previous]} index={previous} />
              </div>
            ) : null}
            <div key={active} className={`absolute inset-0 ${previous !== null ? "h-wipe" : ""}`}>
              <Preview project={PROJECTS[active]} index={active} />
            </div>
          </div>
        </div>

        <ul data-reveal="stagger" onPointerLeave={() => window.clearTimeout(intent.current)} className="border-b border-black/15 lg:col-span-7">
          {PROJECTS.map((p, i) => {
            const on = i === active;
            return (
              <li key={p.title} className="border-t border-black/15">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={(e) => {
                    const row = e.currentTarget;
                    const follow = i > active && window.innerWidth < 1024;
                    select(i);
                    if (!follow) return;
                    // Keep the tapped row in view once the row above has collapsed.
                    window.setTimeout(() => {
                      ScrollTrigger.refresh();
                      const y = (ScrollSmoother.get()?.scrollTop() ?? window.scrollY) + row.getBoundingClientRect().top - 96;
                      scrollToTarget(y);
                    }, 620);
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && window.innerWidth >= 1024) hover(i);
                  }}
                  className="group relative isolate grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 px-3 py-5 text-left transition-colors duration-500 ease-[cubic-bezier(0.27,0.54,0.24,1)] md:grid-cols-[2.5rem_1fr_auto_auto] md:gap-5 md:px-5 md:py-7"
                  style={{ color: on ? p.color : undefined }}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 transition-[clip-path] duration-500 ease-(--h-ease)"
                    style={{ background: p.background, clipPath: on ? "inset(0 0 0 0)" : "inset(0 100% 0 0)" }}
                  />
                  <span className="h-label opacity-55">{pad(i + 1)}</span>
                  <span className="font-heading text-[clamp(1.75rem,3.3vw,3.5rem)] lg:text-[clamp(1.75rem,2.9vw,3.5rem)] lg:whitespace-nowrap leading-none font-medium tracking-[-0.025em]">
                    {p.title}
                  </span>
                  <span className="h-label hidden text-right opacity-70 md:block">
                    <span className="lg:max-xl:hidden">{p.category}</span>
                    <span className="ml-4 inline-block w-9 opacity-60">{p.year}</span>
                  </span>
                  <Arrow className={`size-5! transition-transform duration-500 ease-(--h-ease) ${on ? "max-lg:rotate-90 lg:-rotate-45" : "opacity-40"}`} />
                </button>
                <div className="h-collapse lg:hidden" data-open={on} inert={!on}>
                  <div>
                    <Preview project={p} index={i} />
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
