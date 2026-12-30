"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { SERVICES, type ServiceGlyph } from "./content";
import { gsap, PINNED, useMotion } from "./motion";
import { Button, pad, SectionHead } from "./ui";

const vars = (v: Record<string, string>) => v as CSSProperties;

function Glyph({ kind }: { kind: ServiceGlyph }) {
  const common = { viewBox: "0 0 400 400", className: "size-full overflow-visible", "aria-hidden": true } as const;
  switch (kind) {
    case "design":
      return (
        <svg {...common} fill="currentColor">
          <g stroke="currentColor" strokeWidth="1" opacity="0.25" fill="none">
            {[60, 130, 200, 270, 340].map((v) => (
              <path key={v} d={`M${v} 20V380M20 ${v}H380`} />
            ))}
          </g>
          <path d="M60 270V60a210 210 0 0 1 210 210Z" />
          <circle cx="250" cy="250" r="90" fill="var(--card)" stroke="currentColor" strokeWidth="2" />
          <path d="M250 160a90 90 0 0 1 0 180Z" className="h-spin" style={{ ...vars({ "--h-speed": "16s" }), transformBox: "view-box", transformOrigin: "250px 250px" }} />
          <rect x="60" y="290" width="50" height="50" rx="12" />
          <rect x="290" y="60" width="50" height="50" rx="25" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "app":
      return (
        <svg {...common} fill="currentColor">
          <rect x="30" y="60" width="270" height="200" rx="18" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M30 100H300" stroke="currentColor" strokeWidth="3" />
          {[54, 72, 90].map((x) => (
            <circle key={x} cx={x} cy="80" r="5" />
          ))}
          <rect x="52" y="122" width="110" height="116" rx="10" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="180" y={124 + i * 26} width={[96, 70, 84][i]} height="12" rx="6" opacity="0.45" />
          ))}
          <g className="h-bob">
            <rect x="230" y="150" width="130" height="220" rx="24" />
            <rect x="246" y="180" width="98" height="70" rx="10" fill="var(--card)" />
            <rect x="246" y="266" width="44" height="44" rx="10" fill="var(--card)" opacity="0.6" />
            <circle cx="322" cy="288" r="22" fill="var(--card)" opacity="0.6" />
            <rect x="270" y="340" width="50" height="6" rx="3" fill="var(--card)" />
          </g>
          <path d="M30 300h150M30 330h100" stroke="currentColor" strokeWidth="12" strokeLinecap="round" opacity="0.3" />
        </svg>
      );
    case "chain":
      return (
        <svg {...common} fill="none" stroke="currentColor">
          {[0, 1, 2, 3].map((i) => {
            const y = 280 - i * 56;
            return (
              <g key={i} className="h-bob" style={vars({ "--d": `${i * 0.25}s` })}>
                <path d={`M50 ${y}v20l150 66 150-66v-20`} fill="var(--card)" strokeWidth="2" />
                <path d={`M50 ${y}L200 ${y - 66}L350 ${y}L200 ${y + 66}Z`} fill="var(--card)" strokeWidth="2" />
                {i === 3 ? (
                  <>
                    <path d={`M125 ${y}L200 ${y - 33}L275 ${y}L200 ${y + 33}Z`} fill="#ff6a3d" stroke="none" />
                    <path d={`M125 ${y - 33}L275 ${y + 33}M275 ${y - 33}L125 ${y + 33}`} strokeWidth="1" opacity="0.35" />
                  </>
                ) : null}
              </g>
            );
          })}
        </svg>
      );
    case "ai": {
      // Dot field shaped by a four-point star.
      const dots: ReactNode[] = [];
      for (let r = -8; r <= 8; r++) {
        for (let c = -8; c <= 8; c++) {
          const d = Math.pow(Math.abs(c) / 9, 0.62) + Math.pow(Math.abs(r) / 9, 0.62);
          const size = Math.max(1.8, Math.min(10, (1.3 - d) * 14));
          dots.push(
            <circle
              key={`${r},${c}`}
              cx={200 + c * 22}
              cy={200 + r * 22}
              r={Math.round(size * 10) / 10}
              opacity={d < 1.05 ? 1 : 0.3}
              className={d < 1.05 && (r + c + 16) % 5 === 0 ? "h-blink" : undefined}
              style={vars({ "--d": `${((r + c + 16) % 7) * 0.3}s` })}
            />,
          );
        }
      }
      return (
        <svg {...common} fill="currentColor">
          {dots}
        </svg>
      );
    }
  }
}

export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    // The light sheet opens outward as it slides over the dark intro.
    gsap.fromTo(
      root,
      { clipPath: "inset(0% 6% 0% 6% round 28px 28px 0px 0px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "top 15%", scrub: true },
      },
    );
  });

  useMotion(
    ref,
    (_, q) => {
      const stage = q("[data-stack]")[0];
      const items = q("[data-stack-item]");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top 96px",
          end: () => `+=${window.innerHeight * 0.7 * (items.length - 1)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      items.forEach((item, i) => {
        if (i === 0) return;
        const at = i - 1;
        tl.fromTo(item, { y: () => window.innerHeight }, { y: 0, duration: 1, ease: "power1.inOut" }, at);
        for (let j = 0; j < i; j++) {
          const depth = i - j;
          tl.to(items[j], { scale: 1 - depth * 0.045, duration: 1, ease: "power1.inOut" }, at);
          tl.to(items[j].querySelector("[data-shade]"), { opacity: depth * 0.16, duration: 1 }, at);
        }
      });
      tl.to({}, { duration: 0.25 });
    },
    PINNED,
  );

  return (
    <section ref={ref} id="services" className="h-light h-section h-wrap">
      <SectionHead
        index="02"
        label="What we do"
        title="Build, ship and scale"
        muted="digital products."
        aside={<p>End-to-end product delivery across strategy, design, engineering and launch. Bring us in for one discipline or the whole journey.</p>}
      />

      <div data-stack className="h-stack grid gap-4">
        {SERVICES.map((s, i) => (
          <article
            key={s.title}
            data-stack-item
            className="h-stack-item relative isolate overflow-hidden rounded-[20px]"
            style={{ "--i": i, "--card": s.background, "--h-solid-bg": s.color, "--h-solid-fg": s.background, background: s.background, color: s.color } as CSSProperties}
          >
            <div className="grid h-full gap-10 p-6 md:p-10 lg:grid-cols-12 lg:gap-8 lg:p-12">
              <div className="flex flex-col lg:col-span-7">
                <p className="h-label flex items-center gap-3">
                  <span>{pad(i + 1)}</span>
                  <span className="h-px w-10 bg-current opacity-40" />
                  <span className="opacity-50">{pad(SERVICES.length)}</span>
                </p>
                <h3 className="mt-6 max-w-[12ch] font-heading text-[clamp(2.25rem,min(5.6vw,10svh),6rem)] leading-[0.98] font-medium tracking-[-0.025em]">
                  {s.title}
                </h3>
                <p className="h-body mt-6 max-w-[34rem] opacity-80 lg:text-xl!">{s.summary}</p>
                <ul className="mt-8 grid max-w-[40rem] gap-x-8 sm:grid-cols-2 lg:mt-auto lg:pt-8">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 border-t border-current/20 py-3 text-[0.95rem] font-medium">
                      <span className="size-[7px] shrink-0 rounded-[2px] bg-current" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative flex flex-col items-center justify-center gap-8 lg:col-span-5 lg:min-h-0">
                <div className="aspect-square w-full max-w-[200px] lg:aspect-auto lg:min-h-0 lg:max-w-[440px] lg:flex-1">
                  <Glyph kind={s.glyph} />
                </div>
                <Button href="#contact" variant="solid" className="self-start lg:self-end">
                  Discuss your project
                </Button>
              </div>
            </div>
            <div data-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" aria-hidden />
          </article>
        ))}
      </div>
    </section>
  );
}
