"use client";

import { useEffect } from "react";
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
      className="fixed inset-0 z-[115] flex flex-col items-center justify-center overflow-y-auto bg-[#08080B]/98 px-4 py-16 backdrop-blur-md"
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
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(185,35,61,0.12),transparent_70%)]"
      />

      <p className="relative font-mono text-xs tracking-[0.26em] text-[#999096] uppercase">
        PRITAM · SERIES // VIEWER LENS
      </p>
      <motion.h2
        className="relative mt-3 mb-10 text-center font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#F0ECEB] sm:text-5xl"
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
                <span className="relative block rounded-lg ring-2 ring-transparent transition duration-200 group-hover:ring-[#B9233D] group-focus-visible:ring-[#B9233D]">
                  <ProfileAvatar id={p.id} />
                  {p.badge ? (
                    <span className="absolute -top-2 -right-2 z-20 rounded-[2px] bg-[#B9233D] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-[#F0ECEB] shadow-md">
                      {p.badge}
                    </span>
                  ) : null}
                </span>
              </Tilt3D>
              <span className="font-[family-name:var(--font-display)] text-sm font-medium text-[#ADB3BD] transition group-hover:text-[#F0ECEB] sm:text-base">
                {p.name}
              </span>
              <span className="max-w-[10.5rem] text-[11px] leading-snug text-[#999096]">
                {p.blurb}
              </span>
            </button>
          </li>
        ))}
      </motion.ul>

      <p className="relative mt-10 max-w-md text-center font-mono text-xs leading-relaxed text-[#999096]">
        Every persona explores the same verified portfolio of {profile.fullName} —
        it simply arranges which episodes lead first.
      </p>

      <button
        type="button"
        onClick={onClose}
        className="relative mt-6 font-mono text-xs text-[#B9233D] underline underline-offset-4 hover:text-[#F0ECEB]"
      >
        Continue viewing
      </button>
    </motion.div>
  );
}
