import { Fragment, type ReactNode } from "react";

export const BRAND_PATHS = [
  "M64.9498 0.52386C68.3009 -1.15693 72.2126 1.42441 71.991 5.17027L68.5232 63.7871C68.3016 67.533 64.1129 69.634 60.9835 67.5689L12.0132 35.2538C8.88379 33.1887 9.1608 28.5064 12.5118 26.8256L64.9498 0.52386Z",
  "M6.97106 63.902C3.59012 65.5216 -0.27417 62.8696 0.0153354 59.1283L1.12837 44.7448C1.41788 41.0036 5.64405 38.9791 8.73548 41.1007L20.6208 49.2576C23.7123 51.3792 23.3504 56.0557 19.9695 57.6753L6.97106 63.902Z",
  "M31.7292 94.496C28.363 96.1459 24.475 93.5288 24.731 89.7851L26.6018 62.4186C26.8578 58.6749 31.0656 56.6125 34.1759 58.7063L56.9128 74.0116C60.0231 76.1054 59.7032 80.7849 56.3369 82.4349L31.7292 94.496Z",
];

export const pad = (n: number) => String(n).padStart(2, "0");

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 95" className={className} fill="currentColor" aria-hidden>
      {BRAND_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function Corners({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <i className="absolute top-0 left-0 size-[9px] border-t border-l border-current" />
      <i className="absolute top-0 right-0 size-[9px] border-t border-r border-current" />
      <i className="absolute bottom-0 left-0 size-[9px] border-b border-l border-current" />
      <i className="absolute right-0 bottom-0 size-[9px] border-r border-b border-current" />
    </span>
  );
}

export function Arrow({ className = "", direction = "right" }: { className?: string; direction?: "right" | "up-right" | "up" | "down" }) {
  const rotate = { right: 0, "up-right": -45, up: -90, down: 90 }[direction];
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className={`size-4 shrink-0 ${className}`}
      style={{ rotate: `${rotate}deg` }}
      aria-hidden
    >
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

/** Splits text into masked words for the shared reveal animation. */
export function Words({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="h-mask">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="h-roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

export function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p data-reveal="blur" className="h-label flex items-center gap-3">
      <span className="size-[8px] rounded-[2px] bg-(--h-accent)" aria-hidden />
      <span className="opacity-50">{index}</span>
      <span>{children}</span>
    </p>
  );
}

export function SectionHead({
  index,
  label,
  title,
  muted,
  aside,
}: {
  index: string;
  label: string;
  title: string;
  muted?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-12 md:mb-20">
      <div data-reveal="line" className="mb-5 h-px bg-current/15" />
      <Eyebrow index={index}>{label}</Eyebrow>
      <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:items-end">
        <h2 data-reveal="words" className="h-title lg:col-span-8">
          <Words text={title} />
          {muted ? (
            <>
              {" "}
              <Words text={muted} className="opacity-40" />
            </>
          ) : null}
        </h2>
        {aside ? (
          <div data-reveal="blur" data-delay="0.2" className="h-body max-w-md lg:col-span-4 lg:justify-self-end">
            {aside}
          </div>
        ) : null}
      </div>
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "frame";
  external?: boolean;
  className?: string;
};

/** Button that echoes the header: corner frame, sliding dot and rolling label. */
export function Button({ href, children, variant = "frame", external, className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      className={`h-btn h-label group ${variant === "solid" ? "h-btn-solid" : "h-btn-frame"} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {variant === "frame" ? <Corners className="opacity-50 transition-opacity duration-400 group-hover:opacity-100" /> : null}
      <span className="h-btn-dot" aria-hidden />
      <Roll>{children}</Roll>
      {variant === "solid" ? <Arrow direction={external ? "up-right" : "right"} className="h-btn-arrow" /> : null}
    </a>
  );
}
