import type { CSSProperties } from "react";
import type { ProjectArt } from "./content";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const speed = (s: number, reverse = false) =>
  ({ "--h-speed": `${s}s`, animationDirection: reverse ? "reverse" : "normal" }) as CSSProperties;
const r1 = (n: number) => Math.round(n * 10) / 10;

function Art({ kind }: { kind: ProjectArt }) {
  switch (kind) {
    case "wallet":
      return (
        <>
          {[170, 130, 90].map((r, i) => (
            <g key={r} className="h-spin" style={speed(30 - i * 8, i % 2 === 1)}>
              <circle cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth={i === 1 ? 14 : 2} strokeDasharray={i === 1 ? "120 84" : i === 0 ? "2 10" : "400 165"} />
            </g>
          ))}
          <circle cx="200" cy="185" r="30" />
          <path d="M186 200h28l12 52h-52z" />
        </>
      );
    case "indexer":
      return (
        <>
          {Array.from({ length: 14 }, (_, i) => {
            const h = 60 + ((i * 73) % 190);
            return (
              <g key={i}>
                <rect x={32 + i * 24.5} y={330 - h} width="16" height={h} rx="3" opacity={i % 4 === 1 ? 1 : 0.35} />
                <rect x={32 + i * 24.5} y={306 - h} width="16" height="16" rx="3" className="h-blink" style={delay(i * 0.17)} fill="#ff6a3d" />
              </g>
            );
          })}
          <path d="M32 350H368" stroke="currentColor" strokeWidth="2" />
          <path d="M32 60H368" stroke="currentColor" strokeWidth="2" className="h-flow" />
        </>
      );
    case "dag": {
      const cols = [[200], [130, 270], [80, 200, 320], [130, 270], [200]];
      const pts = cols.map((col, c) => col.map((y) => [50 + c * 75, y]));
      return (
        <>
          {pts.slice(0, -1).map((col, c) =>
            col.map(([x, y], a) =>
              pts[c + 1].map(([x2, y2], b) => (
                <path key={`${c}${a}${b}`} d={`M${x} ${y}L${x2} ${y2}`} stroke="currentColor" strokeWidth="1.5" opacity="0.6" className="h-flow" />
              )),
            ),
          )}
          {pts.flatMap((col, c) =>
            col.map(([x, y], a) => (
              <g key={`${c}${a}`}>
                <rect x={x - 16} y={y - 16} width="32" height="32" rx="7" fill="var(--art)" stroke="currentColor" strokeWidth="2" transform={`rotate(45 ${x} ${y})`} />
                <rect x={x - 8} y={y - 8} width="16" height="16" rx="3" fill="#ff6a3d" className="h-blink" style={delay(c * 0.4)} transform={`rotate(45 ${x} ${y})`} />
              </g>
            )),
          )}
        </>
      );
    }
    case "gift":
      return (
        <>
          <g className="h-float">
            <rect x="70" y="110" width="260" height="56" rx="10" />
            <path d="M200 110C150 30 90 70 130 110ZM200 110C250 30 310 70 270 110Z" />
          </g>
          <rect x="90" y="190" width="96" height="140" rx="10" />
          <rect x="214" y="190" width="96" height="140" rx="10" />
          <rect x="190" y="110" width="20" height="56" fill="var(--art)" className="h-float" />
        </>
      );
    case "reader":
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} opacity={1 - i * 0.16}>
              <path d={`M200 ${120 + i * 40}C150 ${90 + i * 40} 90 ${90 + i * 40} 40 ${110 + i * 40}V${134 + i * 40}C90 ${114 + i * 40} 150 ${114 + i * 40} 200 ${144 + i * 40}Z`} />
              <path d={`M200 ${120 + i * 40}C250 ${90 + i * 40} 310 ${90 + i * 40} 360 ${110 + i * 40}V${134 + i * 40}C310 ${114 + i * 40} 250 ${114 + i * 40} 200 ${144 + i * 40}Z`} />
            </g>
          ))}
          <circle cx="200" cy="62" r="26" className="h-float" />
        </>
      );
    case "mines":
      return (
        <>
          {Array.from({ length: 36 }, (_, i) => {
            const x = 44 + (i % 6) * 54;
            const y = 44 + Math.floor(i / 6) * 54;
            const mine = [3, 8, 14, 22, 27, 34].includes(i);
            const open = (i * 7) % 5 < 2;
            return (
              <g key={i}>
                <rect x={x} y={y} width="44" height="44" rx="8" opacity={open || mine ? 0.14 : 0.9} />
                {mine ? <circle cx={x + 22} cy={y + 22} r="11" fill="#ff6a3d" className="h-blink" style={delay(r1(i * 0.07))} /> : null}
              </g>
            );
          })}
        </>
      );
  }
}

export function ProjectArtwork({ kind, className = "" }: { kind: ProjectArt; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="currentColor" className={className} aria-hidden>
      <Art kind={kind} />
    </svg>
  );
}
