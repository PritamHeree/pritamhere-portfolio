"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { KakashiMotif } from "@/components/KakashiMotif";
import { Tilt3D } from "@/components/Tilt3D";

interface ProfileImageProps {
  variant?: "hero" | "about" | "card";
  priority?: boolean;
  showMetadata?: boolean;
}

/**
 * Displays Debabrata Pritam's dark-studio portrait with architectural framing,
 * natural skin tones preserved, controlled lighting, and subtle Kakashi motif.
 */
export function ProfileImage({
  variant = "hero",
  priority = false,
  showMetadata = true,
}: ProfileImageProps) {
  const sizeClasses =
    variant === "hero"
      ? "max-w-[380px] lg:max-w-[420px]"
      : variant === "about"
        ? "max-w-[340px]"
        : "max-w-[260px]";

  return (
    <motion.figure
      initial={{ opacity: 0.9, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative mx-auto w-full ${sizeClasses}`}
    >
      {/* Subtle slate/warm-light halo */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 opacity-45 blur-3xl transition-opacity duration-500 group-hover:opacity-65"
        style={{
          background:
            "radial-gradient(circle at 40% 30%, rgba(137, 157, 169, 0.25), rgba(214, 182, 140, 0.12) 60%, transparent 80%)",
        }}
      />

      <Tilt3D maxTilt={6}>
        <div className="relative border border-[rgba(197,203,201,0.22)] bg-[#151B20] p-2 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]">
          {/* Sharp architectural registration ticks elevated in 3D space */}
          <span
            aria-hidden="true"
            style={{ transform: "translateZ(18px)" }}
            className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t border-l border-[#D5B68E]"
          />
          <span
            aria-hidden="true"
            style={{ transform: "translateZ(18px)" }}
            className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r border-b border-[#D5B68E]"
          />

          <div className="relative aspect-[1024/948] w-full overflow-hidden bg-[#11171B]">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              priority={priority}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 420px"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, transparent 60%, rgba(21, 27, 32, 0.42) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#151B20]/75 to-transparent"
            />
          </div>

          {showMetadata ? (
            <figcaption
              style={{ transform: "translateZ(10px)" }}
              className="mt-2 flex items-center justify-between border-t border-[rgba(197,203,201,0.12)] px-1.5 pt-2 pb-1 font-mono text-[11px] text-[#C5CBC9]"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <KakashiMotif className="h-4 w-4 shrink-0" />
                <span className="truncate">{profile.fullName}</span>
              </span>
              <span className="shrink-0 text-[#D5B68E]">Dhaka, BD</span>
            </figcaption>
          ) : null}
        </div>
      </Tilt3D>
    </motion.figure>
  );
}
