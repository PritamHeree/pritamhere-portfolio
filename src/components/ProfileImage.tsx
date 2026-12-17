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
  surface?: "dark" | "neutral";
}

/**
 * Displays Debabrata Pritam's verified portrait preserving natural facial identity,
 * clean cropping, crisp framing, and subtle Kakashi motif.
 * Supports dark-studio integration on slate pages or light-neutral studio portrait on /about.
 */
export function ProfileImage({
  variant = "hero",
  priority = false,
  showMetadata = true,
  surface = "dark",
}: ProfileImageProps) {
  const sizeClasses =
    variant === "hero"
      ? "max-w-[380px] lg:max-w-[420px]"
      : variant === "about"
        ? "max-w-[340px]"
        : "max-w-[260px]";

  const isNeutral = surface === "neutral";
  const imageSrc = isNeutral ? profile.photo.neutralSrc : profile.photo.src;

  return (
    <motion.figure
      initial={{ opacity: 0.92, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
      className={`group relative mx-auto w-full ${sizeClasses}`}
    >
      <Tilt3D maxTilt={6}>
        <div
          className={`relative p-2 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.65)] ${
            isNeutral
              ? "border border-[#151B20]/20 bg-[#E9E8E0]"
              : "border border-[rgba(197,203,201,0.24)] bg-[#151B20]"
          }`}
        >
          {/* Architectural registration ticks */}
          <span
            aria-hidden="true"
            style={{ transform: "translateZ(18px)" }}
            className={`pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t border-l ${
              isNeutral ? "border-[#151B20]" : "border-[#D5B68E]"
            }`}
          />
          <span
            aria-hidden="true"
            style={{ transform: "translateZ(18px)" }}
            className={`pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r border-b ${
              isNeutral ? "border-[#151B20]" : "border-[#D5B68E]"
            }`}
          />

          <div
            className={`relative aspect-[1024/948] w-full overflow-hidden ${
              isNeutral ? "bg-[#E6E6E4]" : "bg-[#11171B]"
            }`}
          >
            <Image
              src={imageSrc}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              priority={priority}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 420px"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {!isNeutral ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#151B20]/70 to-transparent"
              />
            ) : null}
          </div>

          {showMetadata ? (
            <figcaption
              style={{ transform: "translateZ(10px)" }}
              className={`mt-2 flex items-center justify-between border-t px-1.5 pt-2 pb-1 font-mono text-[11px] ${
                isNeutral
                  ? "border-[#151B20]/15 text-[#151B20]"
                  : "border-[rgba(197,203,201,0.12)] text-[#C5CBC9]"
              }`}
            >
              <span className="inline-flex items-center gap-2 truncate">
                <KakashiMotif className="h-4 w-4 shrink-0" />
                <span className="truncate">{profile.fullName}</span>
              </span>
              <span
                className={`shrink-0 ${
                  isNeutral ? "text-[#3F4E59]" : "text-[#D5B68E]"
                }`}
              >
                Dhaka, BD
              </span>
            </figcaption>
          ) : null}
        </div>
      </Tilt3D>
    </motion.figure>
  );
}
