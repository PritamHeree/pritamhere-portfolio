import type { ReactNode } from "react";
import { projectPosterPalettes, type PosterPalette } from "@/data/series";
import { KakashiMotif } from "@/components/KakashiMotif";

export function SeriesMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <KakashiMotif className="h-5 w-5" />
      <span className="font-mono text-[10px] font-semibold tracking-[0.32em] text-[#D5B68E] uppercase">
        CALM · SERIES
      </span>
    </span>
  );
}

/**
 * Atmospheric key-art canvas behind Originals, Episodes, and Top Picks cards.
 */
export function PosterBackdrop({
  palette,
  children,
}: {
  palette: PosterPalette;
  children?: ReactNode;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 75% 15%, ${palette.bg2} 0%, ${palette.bg1} 58%, ${palette.bg3} 100%)`,
      }}
    >
      {/* Angled cinematic light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/4 right-[-10%] h-[140%] w-1/3 rotate-[18deg] opacity-30 blur-2xl"
        style={{
          background: `linear-gradient(180deg, ${palette.accent}55, transparent 78%)`,
        }}
      />
      {/* Subtle 4px cinema scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(233,232,224,0.4) 0px, rgba(233,232,224,0.4) 1px, transparent 1px, transparent 4px)",
        }}
      />
      {children}
      {/* Deep vignette for readable foreground text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1216] via-[#0D1216]/35 to-transparent"
      />
    </div>
  );
}

/**
 * Original geometric vector poster motif tuned per verified project.
 */
export function ProjectArt({ slug }: { slug: string }) {
  const meta = projectPosterPalettes[slug] ?? projectPosterPalettes["urochithi-me"];
  const a = meta.palette.accent;

  return (
    <PosterBackdrop palette={meta.palette}>
      <svg
        viewBox="0 0 420 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {slug === "urochithi-me" && (
          <g stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <rect
              x="210"
              y="56"
              width="148"
              height="98"
              rx="2"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path d="M210 56L284 114L358 56" strokeOpacity="0.7" strokeWidth="1.5" />
            <circle cx="284" cy="114" r="32" strokeOpacity="0.2" strokeDasharray="4 5" />
            <circle cx="284" cy="114" r="56" strokeOpacity="0.14" />
            <path d="M70 150 Q140 96 210 105" strokeOpacity="0.4" strokeDasharray="3 4" />
          </g>
        )}

        {slug === "khudalagse-food-ordering" && (
          <g stroke={a}>
            <circle cx="140" cy="108" r="24" strokeWidth="1.6" strokeOpacity="0.55" />
            <path d="M164 108 H222" strokeWidth="1.6" strokeOpacity="0.7" />
            <rect x="222" y="84" width="52" height="48" strokeWidth="1.6" strokeOpacity="0.6" />
            <path d="M274 96 L328 70 M274 120 L328 146" strokeOpacity="0.45" />
            <circle cx="338" cy="66" r="11" fill={a} fillOpacity="0.35" strokeOpacity="0.8" />
            <circle cx="338" cy="150" r="11" strokeOpacity="0.5" />
          </g>
        )}

        {slug === "schoolpro" && (
          <g stroke={a}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={198 + c * 42}
                  y={48 + r * 42}
                  width="30"
                  height="30"
                  strokeWidth="1.4"
                  strokeOpacity={0.25 + ((r + c) % 3) * 0.22}
                  fill={(r + c) % 3 === 0 ? a : "none"}
                  fillOpacity="0.18"
                />
              ))
            )}
          </g>
        )}

        {slug === "insurance-predictor" && (
          <g stroke={a}>
            <path d="M120 190 L360 190 M120 190 L120 55" strokeOpacity="0.35" strokeWidth="1.4" />
            <path d="M135 170 Q215 140 265 106 T355 62" strokeWidth="2" strokeOpacity="0.8" />
            {[
              [155, 162],
              [190, 148],
              [225, 128],
              [265, 112],
              [302, 82],
              [340, 70],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.5" fill={a} fillOpacity="0.7" />
            ))}
          </g>
        )}

        {slug === "rent-rooftop" && (
          <g stroke={a}>
            <polygon points="180,145 275,92 365,145 270,198" strokeOpacity="0.45" strokeWidth="1.5" />
            <polygon points="180,122 275,69 365,122 270,175" strokeOpacity="0.75" strokeWidth="1.5" />
            <line x1="180" y1="122" x2="180" y2="145" strokeOpacity="0.4" />
            <line x1="365" y1="122" x2="365" y2="145" strokeOpacity="0.4" />
          </g>
        )}

        {slug === "the-golden-hour" && (
          <g stroke={a}>
            <circle cx="286" cy="96" r="40" fill={a} fillOpacity="0.22" strokeOpacity="0.75" strokeWidth="1.5" />
            <path d="M130 144 Q210 132 285 146 T395 140" strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M150 164 Q230 156 300 168 T390 162" strokeOpacity="0.35" strokeWidth="1.2" />
          </g>
        )}

        {slug === "dsa-assistant" && (
          <g stroke={a}>
            <circle cx="275" cy="64" r="14" strokeOpacity="0.8" strokeWidth="1.6" />
            <line x1="264" y1="74" x2="220" y2="118" strokeOpacity="0.5" />
            <line x1="286" y1="74" x2="330" y2="118" strokeOpacity="0.5" />
            <circle cx="212" cy="128" r="12" strokeOpacity="0.6" />
            <circle cx="338" cy="128" r="12" strokeOpacity="0.6" />
            <line x1="204" y1="138" x2="182" y2="174" strokeOpacity="0.35" />
            <line x1="220" y1="138" x2="242" y2="174" strokeOpacity="0.35" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}
