"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { viewerProfiles, type ProfileId } from "@/data/series";
import { useScrollLock } from "@/hooks/smoothScroll";
import { Tilt3D } from "@/components/Tilt3D";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProfileAvatar({
  id,
  size = "lg",
}: {
  id: ProfileId;
  size?: "sm" | "lg";
}) {
  const viewer = viewerProfiles.find((v) => v.id === id) ?? viewerProfiles[0];
  const isLg = size === "lg";
  const box = isLg
    ? "h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 rounded-lg"
    : "h-5 w-5 rounded-[3px]";

  return (
    <span
      className={`relative block overflow-hidden border bg-[#151B20] ${
        id === "debabrata"
          ? "border-[rgba(213,182,142,0.5)]"
          : "border-[rgba(197,203,201,0.28)]"
      } ${box}`}
    >
      <Image
        src={viewer.imageSrc}
        alt=""
        fill
        sizes={isLg ? "160px" : "24px"}
        className={`object-cover ${
          id === "debabrata" ? "object-top" : "object-center"
        } transition-transform duration-500 group-hover:scale-105`}
      />
      {isLg && id !== "debabrata" ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1216]/80 via-transparent to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 rounded-[2px] border border-white/15 bg-[#11171B]/85 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#E9E8E0]"
          >
            {viewer.glyph}
          </span>
        </>
      ) : null}
    </span>
  );
}

/**
 * "Who's exploring?" perspective switcher that dynamically reorders homepage sections.
 */
export function ProfileSelector({
  onPick,
  onClose,
}: {
  onPick: (id: ProfileId) => void;
  onClose: () => void;
}) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[115] flex flex-col items-center justify-center overflow-y-auto bg-[#11171B]/98 px-4 py-16 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Choose viewing perspective"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(213,182,142,0.12),transparent_70%)]"
      />

      <p className="relative font-mono text-xs tracking-[0.26em] text-[#9FB3BF] uppercase">
        PRITAM · SERIES // VIEWER LENS
      </p>
      <motion.h2
        className="relative mt-3 mb-10 text-center font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#E9E8E0] sm:text-5xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        Who&apos;s exploring?
      </motion.h2>

      <motion.ul
        className="relative grid grid-cols-2 gap-6 sm:flex sm:gap-8"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
      >
        {viewerProfiles.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => onPick(p.id)}
              data-cursor="play"
              className="group flex flex-col items-center gap-3 text-center"
            >
              <Tilt3D maxTilt={8}>
                <span className="relative block rounded-lg ring-2 ring-transparent transition duration-200 group-hover:ring-[#D5B68E]">
                  <ProfileAvatar id={p.id} />
                  {p.badge ? (
                    <span className="absolute -top-2 -right-2 z-20 rounded-[2px] bg-[#D5B68E] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-[#151B20] shadow-md">
                      {p.badge}
                    </span>
                  ) : null}
                </span>
              </Tilt3D>
              <span className="font-[family-name:var(--font-display)] text-sm font-medium text-[#C5CBC9] transition group-hover:text-[#E9E8E0] sm:text-base">
                {p.name}
              </span>
              <span className="max-w-[9.5rem] text-[11px] leading-snug text-[#9FB3BF]">
                {p.blurb}
              </span>
            </button>
          </li>
        ))}
      </motion.ul>

      <p className="relative mt-10 max-w-md text-center font-mono text-xs leading-relaxed text-[#9FB3BF]">
        Every lens explores the same verified story of {profile.fullName} — it
        simply arranges which episodes lead first.
      </p>

      <button
        type="button"
        onClick={onClose}
        className="relative mt-6 font-mono text-xs text-[#D5B68E] underline underline-offset-4 hover:text-[#E9E8E0]"
      >
        Continue viewing
      </button>
    </motion.div>
  );
}
