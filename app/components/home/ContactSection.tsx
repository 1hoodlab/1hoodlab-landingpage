"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, SERVICES, SITE } from "./content";
import { gsap, scrollToTarget, useMotion } from "./motion";
import { Arrow, Eyebrow, Roll, Words } from "./ui";

const TOPICS = [...SERVICES.map((s) => s.title), "Not sure yet"];

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const [topics, setTopics] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  useMotion(ref, (root, q) => {
    gsap.fromTo(
      q("[data-contact-inner]"),
      { yPercent: -12 },
      { yPercent: 0, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true } },
    );
    gsap.fromTo(
      q("[data-wordmark]"),
      { yPercent: 45, opacity: 0.1 },
      { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: q("[data-footer]")[0], start: "top bottom", end: "bottom bottom", scrub: true } },
    );
  });

  const toggle = (topic: string) =>
    setTopics((list) => (list.includes(topic) ? list.filter((t) => t !== topic) : [...list, topic]));

  const subject = topics.length ? `New project: ${topics.join(", ")}` : "New project";
  const body = [topics.length ? `Interested in: ${topics.join(", ")}` : "", message.trim()].filter(Boolean).join("\n\n");
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <section ref={ref} id="contact" className="h-dark relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_80%_100%,rgb(255_106_61/0.2),transparent_70%)]" />
      <div className="h-guides h-guides-fade -z-10" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="h-grain -z-10" aria-hidden />

      <div data-contact-inner className="h-section h-wrap pb-16! md:pb-24!">
        <Eyebrow index="07">Contact</Eyebrow>
        <h2 data-reveal="words" className="mt-10 font-heading text-[clamp(3rem,10vw,11rem)] leading-[0.95] font-medium tracking-[-0.035em]">
          <span className="block">
            <Words text="Got an idea?" />
          </span>
          <span className="block text-(--h-accent)">
            <Words text="Let’s ship it." />
          </span>
        </h2>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <div data-reveal="blur" className="flex flex-col items-start lg:col-span-5">
            <p className="h-body max-w-md text-white/70">
              Tell us what you want to build and where you are today. A few lines are enough to start the conversation.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="group mt-10 inline-flex max-w-full items-center gap-3 font-heading text-[clamp(1.4rem,2.6vw,2.5rem)] leading-tight break-all"
            >
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-bottom-left bg-no-repeat pb-1 transition-[background-size,color] duration-500 group-hover:text-(--h-accent)">
                {SITE.email}
              </span>
              <Arrow direction="up-right" className="size-6! transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <button type="button" onClick={copy} className="h-label mt-5 cursor-pointer text-white/60 transition-colors hover:text-white" aria-live="polite">
              {copied ? "Copied to clipboard" : "Copy email address"}
            </button>
          </div>

          <form
            data-reveal="blur"
            data-delay="0.15"
            className="rounded-[20px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-10 lg:col-span-7"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = mailto;
            }}
          >
            <fieldset>
              <legend className="h-label text-white/55">What do you need?</legend>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {TOPICS.map((topic) => {
                  const on = topics.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(topic)}
                      className={`cursor-pointer rounded-full border px-4 py-2.5 text-[0.95rem] transition-colors duration-300 ${on ? "border-(--h-text) bg-(--h-text) text-(--h-ink)" : "border-white/20 text-white/80 hover:border-white/60"}`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <label className="mt-10 block">
              <span className="h-label text-white/55">About the project</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                maxLength={1200}
                placeholder="We want to launch a..."
                className="mt-3 block w-full resize-none border-b border-white/20 bg-transparent py-3 text-lg outline-none! transition-colors placeholder:text-white/30 focus:border-(--h-accent)"
              />
            </label>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-white/50">Opens a draft in your email app.</p>
              <button type="submit" className="h-btn h-btn-solid h-label">
                <Roll>Send brief</Roll>
                <Arrow className="h-btn-arrow" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <footer data-footer className="h-wrap pb-6">
        <div data-reveal="line" className="h-px bg-white/15" />
        <div data-reveal="stagger" className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12">
          <p className="max-w-xs text-white/60 lg:col-span-5">Built for scale and reliability. Design, engineering, blockchain and AI under one roof.</p>
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="h-label mb-4 text-white/45">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>
                    <Roll>{l.label}</Roll>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <p className="h-label mb-4 text-white/45">Elsewhere</p>
            <ul className="grid gap-2.5">
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                  <Roll>GitHub</Roll>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <Roll>Email</Roll>
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-2 lg:justify-self-end">
            <button type="button" onClick={() => scrollToTarget(0)} className="h-label inline-flex cursor-pointer items-center gap-2">
              <Roll>Back to top</Roll>
              <Arrow direction="up" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden py-4">
          <div
            data-wordmark
            role="img"
            aria-label={SITE.name}
            className="aspect-[128/27] w-full bg-(--h-text) [mask:url(/assets/brands/brand.svg)_center/contain_no-repeat]"
          />
        </div>
        <div className="h-label mt-6 flex flex-wrap justify-between gap-3 text-white/45">
          <p>© {SITE.year} {SITE.name}. All rights reserved.</p>
          <p>From idea to production</p>
        </div>
      </footer>
    </section>
  );
}
