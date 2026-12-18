import type { ReactNode } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { projectPosterPalettes, type PosterPalette } from "@/data/series";
import { KakashiMotif } from "@/components/KakashiMotif";

export function SeriesMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <KakashiMotif className="h-5 w-5" />
      <span className="font-mono text-[10px] font-semibold tracking-[0.32em] text-[#B9233D] uppercase">
        CALM · SERIES
      </span>
    </span>
  );
}

/**
 * Rich vector sunset & twilight ocean key art specifically composed for "The Golden Hour"
 * Computer Graphics + ambient soundscape project.
 */
export function GoldenHourArtwork() {
  return (
    <svg
      viewBox="0 0 640 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="gh-sun-glow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#F0ECEB" stopOpacity="0.95" />
          <stop offset="18%" stopColor="#B9233D" stopOpacity="0.82" />
          <stop offset="48%" stopColor="#999096" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#08080B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08080B" />
          <stop offset="56%" stopColor="#28131B" />
          <stop offset="100%" stopColor="#10151A" />
        </linearGradient>
      </defs>

      <rect width="640" height="420" fill="url(#gh-sky)" />
      <circle cx="320" cy="190" r="190" fill="url(#gh-sun-glow)" />
      <circle cx="320" cy="192" r="44" fill="#B9233D" fillOpacity="0.88" />
      <circle
        cx="320"
        cy="192"
        r="68"
        stroke="#B9233D"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      {/* Distant calm ridge */}
      <path
        d="M0 242 C95 215, 195 236, 305 224 C420 212, 535 235, 640 220 L640 250 L0 250 Z"
        fill="#151116"
        fillOpacity="0.9"
      />

      {/* Horizon shimmer reflection & ocean wave contours */}
      <rect x="0" y="246" width="640" height="174" fill="#08080B" />
      <ellipse cx="320" cy="258" rx="140" ry="7" fill="#B9233D" fillOpacity="0.36" />
      <ellipse cx="320" cy="276" rx="95" ry="5" fill="#B9233D" fillOpacity="0.24" />
      <ellipse cx="320" cy="296" rx="58" ry="4" fill="#B9233D" fillOpacity="0.16" />

      <path
        d="M40 264 Q180 254 320 266 T600 262"
        stroke="#999096"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M20 294 Q170 282 320 298 T620 290"
        stroke="#B9233D"
        strokeOpacity="0.32"
        strokeWidth="1.1"
      />
      <path
        d="M70 330 Q210 318 330 334 T590 326"
        stroke="#999096"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <path
        d="M110 364 Q250 356 340 368 T550 360"
        stroke="#ADB3BD"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Atmospheric key-art canvas behind Originals, Episodes, Project cards, and Top Picks.
 * Displays bespoke studio artwork images seamlessly beneath lighting + readability vignette.
 */
export function PosterBackdrop({
  palette,
  imageSrc,
  imageAlt = "",
  imageClassName = "object-cover opacity-80 saturate-[0.72] contrast-[1.06]",
  children,
}: {
  palette: PosterPalette;
  imageSrc?: string;
  imageAlt?: string;
  imageClassName?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 75% 15%, ${palette.bg2} 0%, ${palette.bg1} 58%, ${palette.bg3} 100%)`,
      }}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 85vw, 520px"
          className={imageClassName}
        />
      ) : null}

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
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(240, 236, 235,0.4) 0px, rgba(240, 236, 235,0.4) 1px, transparent 1px, transparent 4px)",
        }}
      />
      {children}
      {/* Deep vignette for crisp foreground text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/45 to-[#08080B]/15"
      />
    </div>
  );
}

/**
 * Resolves each project's verified live screenshot or editorial studio visual plate.
 */
export function ProjectArt({ slug }: { slug: string }) {
  const meta =
    projectPosterPalettes[slug] ?? projectPosterPalettes["urochithi-me"];
  const project = projects.find((p) => p.slug === slug);

  if (project?.screenshot?.src) {
    return (
      <PosterBackdrop
        palette={meta.palette}
        imageSrc={project.screenshot.src}
        imageAlt={project.screenshot.alt}
        imageClassName="object-cover object-top opacity-95"
      />
    );
  }

  if (project?.coverImage?.src) {
    return (
      <PosterBackdrop
        palette={meta.palette}
        imageSrc={project.coverImage.src}
        imageAlt={project.coverImage.alt}
      />
    );
  }

  if (slug === "the-golden-hour") {
    return (
      <PosterBackdrop palette={meta.palette}>
        <GoldenHourArtwork />
      </PosterBackdrop>
    );
  }

  return <PosterBackdrop palette={meta.palette} />;
}
