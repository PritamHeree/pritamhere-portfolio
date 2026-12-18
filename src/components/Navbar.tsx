"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { getActiveSocials, profile } from "@/data/profile";
import { CommandPalette } from "@/components/CommandPalette";
import { MangekyoEyes } from "@/components/MangekyoEyes";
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
 * Top-right status pill hosting the signature cursor-tracking crimson eyes.
 * Zero React re-renders per pointer movement (handled via rAF inside MangekyoEyes).
 */
function ObserverStatusPill() {
  return (
    <Link
      href="/contact"
      title={profile.availability.note}
      className="group/pill inline-flex shrink-0 items-center gap-2 rounded-full border border-[rgba(173,179,189,0.22)] bg-[#151116]/92 py-1 pr-1.5 pl-1.5 font-mono text-[10.5px] tracking-wide whitespace-nowrap text-[#F0ECEB] transition-colors hover:border-[#B9233D] sm:pr-3"
    >
      <MangekyoEyes />
      <span className="hidden transition-colors group-hover/pill:text-[#D04A57] sm:inline">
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
          ? "border-[rgba(173,179,189,0.18)] bg-[#08080B]/94"
          : "border-[rgba(173,179,189,0.12)] bg-[#151116]/86"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 xl:px-6"
      >
        {/* Terminal Identity Prompt */}
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-1.5 py-1 font-mono text-xs tracking-tight text-[#F0ECEB] transition-colors hover:text-[#B9233D] sm:text-[13px]"
        >
          <span className="text-[#D04A57]">&gt;</span>
          <SlotText>{profile.terminalPrompt}</SlotText>
          <span className="inline-block h-3.5 w-[5px] animate-status-dot bg-[#B9233D]" />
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
                    className="mx-0.5 h-3 w-px bg-[rgba(173,179,189,0.16)]"
                  />
                ) : null}
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-1.5 py-2 font-mono text-[10px] tracking-[0.07em] whitespace-nowrap transition-colors ${
                    active
                      ? "text-[#F0ECEB]"
                      : "text-[#999096] hover:text-[#F0ECEB]"
                  }`}
                >
                  <SlotText>{item.label}</SlotText>
                  <span
                    aria-hidden="true"
                    className={`absolute right-2 bottom-0.5 left-2 h-[1.5px] origin-left bg-[#B9233D] transition-transform duration-200 ease-out ${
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
          <div className="hidden items-center gap-1 border-r border-[rgba(173,179,189,0.16)] pr-2.5 md:flex">
            {githubLink ? (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-[2px] text-[#ADB3BD] transition-colors hover:bg-[#28131B] hover:text-[#B9233D]"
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
                className="flex h-8 w-8 items-center justify-center rounded-[2px] text-[#ADB3BD] transition-colors hover:bg-[#28131B] hover:text-[#B9233D]"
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
                className="flex h-8 w-8 items-center justify-center rounded-[2px] text-[#ADB3BD] transition-colors hover:bg-[#28131B] hover:text-[#B9233D]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
            <a
              href={profile.resume.href}
              download={profile.resume.filename}
              aria-label="Download Resume PDF"
              title="Download Resume (PDF)"
              className="inline-flex h-8 items-center gap-1 rounded-[2px] border border-[rgba(173,179,189,0.2)] px-2 font-mono text-[10px] tracking-wider text-[#F0ECEB] uppercase transition-colors hover:border-[#B9233D] hover:text-[#B9233D]"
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
            className="inline-flex min-h-9 items-center gap-2 border border-[rgba(173,179,189,0.22)] bg-[#28131B] px-3 py-1.5 font-mono text-[11px] tracking-widest text-[#F0ECEB] uppercase transition-transform active:scale-95 hover:border-[#B9233D] xl:hidden"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? (
              <X className="h-3.5 w-3.5 text-[#B9233D]" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5 text-[#ADB3BD]" aria-hidden="true" />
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
            className="border-t border-[rgba(173,179,189,0.14)] bg-[#151116] xl:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-5 py-4">
              <div className="mb-3 flex items-center justify-between border-b border-[rgba(173,179,189,0.12)] pb-3 font-mono text-[11px] text-[#ADB3BD]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6F1528]" />
                  <span>{profile.availability.status}</span>
                </span>
                <span className="text-[#999096]">Dhaka, BD</span>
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
                        ? "border-l-2 border-[#B9233D] bg-[#28131B] text-[#B9233D]"
                        : "text-[#ADB3BD] hover:bg-[#28131B]/60 hover:text-[#F0ECEB]"
                    }`}
                  >
                    <span>
                      <span className="mr-3 text-[#999096]">0{idx + 1}</span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                );
              })}

              <div className="flex flex-wrap items-center gap-4 border-t border-[rgba(173,179,189,0.12)] pt-4 font-mono text-xs">
                {activeSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.type === "email" ? undefined : "_blank"}
                    rel={s.type === "email" ? undefined : "noopener noreferrer"}
                    className="text-[#ADB3BD] hover:text-[#B9233D]"
                  >
                    {s.label} ↗
                  </a>
                ))}
                <a
                  href={profile.resume.href}
                  download={profile.resume.filename}
                  className="ml-auto inline-flex items-center gap-1.5 border border-[rgba(185,35,61,0.4)] px-3 py-1.5 text-[#B9233D]"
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
