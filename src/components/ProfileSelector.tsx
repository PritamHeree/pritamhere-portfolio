"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { viewerProfiles, type ProfileId } from "@/data/series";
import { useScrollLock } from "@/hooks/smoothScroll";
import { Tilt3D } from "@/components/Tilt3D";
import { AnimatedLensAvatar } from "@/components/AnimatedLensAvatar";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProfileAvatar({
  id,
  size = "lg",
}: {
  id: ProfileId;
  size?: "sm" | "lg";
}) {
  return <AnimatedLensAvatar id={id} size={size} />;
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
      className="fixed inset-0 z-[115] flex flex-col items-center justify-start overflow-y-auto bg-[#070709]/98 px-4 py-10 backdrop-blur-md lg:justify-center lg:py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Choose viewing perspective"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/images/art/opening-moon-backdrop.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.26] brightness-[0.72]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(62% 52% at 50% 0%, rgba(128,14,32,0.18), rgba(7,7,9,0.72) 55%, rgba(7,7,9,0.96) 100%)",
          }}
        />
      </div>

      <p className="relative font-mono text-xs tracking-[0.26em] text-[#ABA3A9] uppercase">
        PRITAM · SERIES // VIEWER LENS
      </p>
      <motion.h2
        className="relative mt-3 mb-10 text-center font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#EAE5E6] sm:text-5xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        Who&apos;s exploring?
      </motion.h2>

      <motion.ul
        className="relative grid grid-cols-2 gap-5 sm:gap-7 lg:flex lg:gap-8"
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
              <Tilt3D maxTilt={7}>
                <span className="relative block rounded-lg ring-2 ring-transparent transition duration-200 group-hover:shadow-[0_0_28px_rgba(128,14,32,0.5)] group-hover:ring-[#800E20] group-focus-visible:ring-[#800E20]">
                  <ProfileAvatar id={p.id} />
                  {p.badge ? (
                    <span className="absolute -top-2 -right-2 z-20 rounded-[2px] border border-[#800E20]/55 bg-[#800E20] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-[#EAE5E6] shadow-md">
                      {p.badge}
                    </span>
                  ) : null}
                </span>
              </Tilt3D>
              <span className="font-[family-name:var(--font-display)] text-sm font-medium text-[#D8D2D3] transition group-hover:text-[#EAE5E6] sm:text-base">
                {p.name}
              </span>
              <span className="max-w-[10.5rem] text-[11px] leading-snug text-[#ABA3A9]">
                {p.blurb}
              </span>
            </button>
          </li>
        ))}
      </motion.ul>

      <p className="relative mt-10 max-w-xl text-center font-mono text-xs leading-relaxed text-[#ABA3A9]">
        Every persona explores the same verified portfolio of {profile.fullName} —
        it simply arranges which episodes lead first.
      </p>

      <button
        type="button"
        onClick={onClose}
        className="relative mt-6 font-mono text-xs text-[#D8D2D3] underline decoration-[#800E20] underline-offset-4 hover:text-[#EAE5E6] hover:decoration-[#D8D2D3]"
      >
        Continue viewing
      </button>
    </motion.div>
  );
}
