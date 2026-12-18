"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { getActiveSocials, profile } from "@/data/profile";
import { CommandPalette } from "@/components/CommandPalette";
import { SlotText } from "@/components/SlotText";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/SocialIcons";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/research", label: "RESEARCH" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/hackathons", label: "HACKATHONS" },
  { href: "/blog", label: "BLOG" },
  { href: "/contact", label: "CONTACT" },
];

/**
 * Refined status indicator with twin cursor-tracking orbital dots.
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
        x: Math.cos(angle) * 2.0,
        y: Math.sin(angle) * 2.0,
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
      className="group/pill hidden shrink-0 items-center gap-2 rounded-full border border-[rgba(197,203,201,0.22)] bg-[#202B31]/90 py-1 pr-3 pl-2 font-mono text-[10.5px] tracking-wide whitespace-nowrap text-[#E9E8E0] transition-colors hover:border-[#D5B68E] sm:inline-flex"
    >
      <span
        aria-hidden="true"
        className="flex items-center gap-1 rounded-full bg-[#151B20] px-1.5 py-0.5"
      >
        {[0, 1].map((eye) => (
          <span
            key={eye}
            className="relative flex h-2 w-2 items-center justify-center rounded-full bg-[#E9E8E0]"
          >
            <span
              className="h-1 w-1 rounded-full bg-[#151B20] transition-transform duration-75"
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
  const [scrolled, setScrolled] = useState(false);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const activeSocials = getActiveSocials();
  const githubLink = activeSocials.find((s) => s.type === "github");
  const linkedinLink = activeSocials.find((s) => s.type === "linkedin");
  const instagramLink = activeSocials.find((s) => s.type === "instagram");

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled
          ? "border-[rgba(197,203,201,0.18)] bg-[#11171B]/94"
          : "border-[rgba(197,203,201,0.12)] bg-[#151B20]/86"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 xl:px-8"
      >
        {/* Terminal Identity Prompt */}
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-1.5 py-1 font-mono text-xs tracking-tight text-[#E9E8E0] transition-colors hover:text-[#D5B68E] sm:text-[13px]"
        >
          <span className="text-[#9CB39E]">&gt;</span>
          <SlotText>{profile.terminalPrompt}</SlotText>
          <span className="inline-block h-3.5 w-[5px] animate-status-dot bg-[#D5B68E]" />
        </Link>

        {/* Desktop All-Route Navigation (consistent with mobile drawer, fits cleanly at >= 1280px) */}
        <ul className="hidden items-center xl:flex">
          {navItems.map((item, idx) => {
            const active = isActive(item.href);
            return (
              <li key={item.href} className="flex items-center">
                {idx > 0 ? (
                  <span
                    aria-hidden="true"
                    className="mx-0.5 h-3 w-px bg-[rgba(197,203,201,0.16)]"
                  />
                ) : null}
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-2 py-2 font-mono text-[10.5px] tracking-[0.09em] whitespace-nowrap transition-colors ${
                    active
                      ? "text-[#E9E8E0]"
                      : "text-[#9FB3BF] hover:text-[#E9E8E0]"
                  }`}
                >
                  <SlotText>{item.label}</SlotText>
                  <span
                    aria-hidden="true"
                    className={`absolute right-2 bottom-0.5 left-2 h-[1.5px] origin-left bg-[#D5B68E] transition-transform duration-200 ease-out ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right HUD: GitHub, LinkedIn, CV, Command Jump, Status Pill, Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="hidden items-center gap-1 border-r border-[rgba(197,203,201,0.16)] pr-2.5 md:flex">
            {githubLink ? (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-[2px] text-[#C5CBC9] transition-colors hover:bg-[#202B31] hover:text-[#D5B68E]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {linkedinLink ? (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-[2px] text-[#C5CBC9] transition-colors hover:bg-[#202B31] hover:text-[#D5B68E]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {instagramLink ? (
              <a
                href={instagramLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                title="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-[2px] text-[#C5CBC9] transition-colors hover:bg-[#202B31] hover:text-[#D5B68E]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
            <a
              href={profile.resume.href}
              download={profile.resume.filename}
              aria-label="Download Resume PDF"
              title="Download Resume (PDF)"
              className="inline-flex h-8 items-center gap-1 rounded-[2px] border border-[rgba(197,203,201,0.2)] px-2 font-mono text-[10px] tracking-wider text-[#E9E8E0] uppercase transition-colors hover:border-[#D5B68E] hover:text-[#D5B68E]"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>CV</span>
            </a>
          </div>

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
            className="inline-flex min-h-9 items-center gap-2 border border-[rgba(197,203,201,0.22)] bg-[#202B31] px-3 py-1.5 font-mono text-[11px] tracking-widest text-[#E9E8E0] uppercase transition-transform active:scale-95 hover:border-[#D5B68E] xl:hidden"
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

      {/* Compositor-Friendly Mobile & Tablet Navigation Drawer (Exact same 8 routes) */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-[rgba(197,203,201,0.14)] bg-[#151B20] xl:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-5 py-4">
              <div className="mb-3 flex items-center justify-between border-b border-[rgba(197,203,201,0.12)] pb-3 font-mono text-[11px] text-[#C5CBC9]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#788F7B]" />
                  <span>{profile.availability.status}</span>
                </span>
                <span className="text-[#9FB3BF]">Dhaka, BD</span>
              </div>

              {navItems.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className={`flex min-h-11 items-center justify-between px-3 py-2 font-mono text-xs tracking-[0.14em] transition-colors ${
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

              <div className="flex flex-wrap items-center gap-4 border-t border-[rgba(197,203,201,0.12)] pt-4 font-mono text-xs">
                {activeSocials.map((s) => (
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
                <a
                  href={profile.resume.href}
                  download={profile.resume.filename}
                  className="ml-auto inline-flex items-center gap-1.5 border border-[rgba(213,182,142,0.4)] px-3 py-1.5 text-[#D5B68E]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
