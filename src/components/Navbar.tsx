"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { CommandPalette } from "@/components/CommandPalette";
import { SlotText } from "@/components/SlotText";

const primaryNavItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/contact", label: "CONTACT" },
];

const allNavItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/hackathons", label: "HACKATHONS" },
  { href: "/blog", label: "BLOG" },
  { href: "/contact", label: "CONTACT" },
];

/**
 * Refined status pill with twin cursor-tracking orbital dots.
 */
function ObserverStatusPill() {
  const pillRef = useRef<HTMLAnchorElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      if (!pillRef.current) return;
      const rect = pillRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.25;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      setOffset({
        x: Math.cos(angle) * 2.1,
        y: Math.sin(angle) * 2.1,
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [prefersReducedMotion]);

  return (
    <Link
      ref={pillRef}
      href="/contact"
      title={profile.availability.note}
      className="group/pill hidden shrink-0 items-center gap-2.5 rounded-full border border-[rgba(197,203,201,0.22)] bg-[#202B31]/90 py-1.5 pr-3.5 pl-2.5 font-mono text-[11px] tracking-wide whitespace-nowrap text-[#E9E8E0] transition-colors hover:border-[#D5B68E] sm:inline-flex"
    >
      <span
        aria-hidden="true"
        className="flex items-center gap-1 rounded-full bg-[#151B20] px-1.5 py-1"
      >
        {[0, 1].map((eye) => (
          <span
            key={eye}
            className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#E9E8E0]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#151B20] transition-transform duration-75"
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px)`,
              }}
            />
          </span>
        ))}
      </span>
      <span className="transition-colors group-hover/pill:text-[#D5B68E]">
        {profile.availability.status}
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(197,203,201,0.12)] bg-[#151B20]/88 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10"
      >
        {/* Minimal Terminal Wordmark */}
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-2 py-1 font-mono text-xs tracking-tight text-[#E9E8E0] transition-colors hover:text-[#D5B68E] sm:text-[13px]"
        >
          <span className="text-[#9CB39E]">&gt;</span>
          <SlotText>{profile.terminalPrompt}</SlotText>
          <span className="inline-block h-3.5 w-[5px] animate-status-dot bg-[#D5B68E]" />
        </Link>

        {/* Streamlined Desktop Navigation Links (>= 1024px) */}
        <ul className="hidden items-center lg:flex">
          {primaryNavItems.map((item, idx) => {
            const active = isActive(item.href);
            return (
              <li key={item.href} className="flex items-center">
                {idx > 0 ? (
                  <span
                    aria-hidden="true"
                    className="mx-1.5 h-3 w-px bg-[rgba(197,203,201,0.16)]"
                  />
                ) : null}
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-2.5 py-2 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                    active
                      ? "text-[#E9E8E0]"
                      : "text-[#9FB3BF] hover:text-[#E9E8E0]"
                  }`}
                >
                  <SlotText>{item.label}</SlotText>
                  {active ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute right-2.5 bottom-0.5 left-2.5 h-[1.5px] bg-[#D5B68E]"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right HUD: Command Jump, Cursor-Tracking Status Pill, Mobile Trigger */}
        <div className="flex items-center gap-3">
          <CommandPalette />
          <ObserverStatusPill />

          <button
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-9 items-center gap-2 border border-[rgba(197,203,201,0.22)] bg-[#202B31] px-3 py-1.5 font-mono text-[11px] tracking-widest text-[#E9E8E0] uppercase transition-colors hover:border-[#D5B68E] lg:hidden"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? (
              <X className="h-3.5 w-3.5 text-[#D5B68E]" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5 text-[#C5CBC9]" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Compact Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[rgba(197,203,201,0.14)] bg-[#151B20] lg:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-1 px-5 py-4">
              <div className="mb-3 flex items-center justify-between border-b border-[rgba(197,203,201,0.12)] pb-3 font-mono text-[11px] text-[#C5CBC9]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#788F7B]" />
                  <span>{profile.availability.status}</span>
                </span>
                <span className="text-[#9FB3BF]">Dhaka, BD</span>
              </div>

              {allNavItems.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className={`flex items-center justify-between px-3 py-2.5 font-mono text-xs tracking-[0.14em] transition-colors ${
                      active
                        ? "border-l-2 border-[#D5B68E] bg-[#202B31] text-[#D5B68E]"
                        : "text-[#C5CBC9] hover:bg-[#202B31]/60 hover:text-[#E9E8E0]"
                    }`}
                  >
                    <span>
                      <span className="mr-3 text-[#9FB3BF]">0{idx + 1}</span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                );
              })}

              <div className="flex flex-wrap gap-4 border-t border-[rgba(197,203,201,0.12)] pt-4 font-mono text-xs">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.type === "email" ? undefined : "_blank"}
                    rel={s.type === "email" ? undefined : "noopener noreferrer"}
                    className="text-[#C5CBC9] hover:text-[#D5B68E]"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
