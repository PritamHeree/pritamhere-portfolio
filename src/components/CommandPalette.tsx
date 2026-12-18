"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Command,
  Copy,
  Download,
  ExternalLink,
  Home,
  Mail,
  Search,
  Trophy,
  User,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

interface CommandItem {
  id: string;
  label: string;
  category: string;
  keywords: string;
  action: () => void;
  icon: "home" | "user" | "code" | "briefcase" | "trophy" | "book" | "mail" | "download" | "external" | "copy";
}

function ItemIcon({ icon }: { icon: CommandItem["icon"] }) {
  switch (icon) {
    case "home":
      return <Home className="h-4 w-4 text-[#999096]" aria-hidden="true" />;
    case "user":
      return <User className="h-4 w-4 text-[#999096]" aria-hidden="true" />;
    case "code":
      return <Code2 className="h-4 w-4 text-[#B9233D]" aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className="h-4 w-4 text-[#6F1528]" aria-hidden="true" />;
    case "trophy":
      return <Trophy className="h-4 w-4 text-[#B9233D]" aria-hidden="true" />;
    case "book":
      return <BookOpen className="h-4 w-4 text-[#999096]" aria-hidden="true" />;
    case "mail":
      return <Mail className="h-4 w-4 text-[#B9233D]" aria-hidden="true" />;
    case "download":
      return <Download className="h-4 w-4 text-[#6F1528]" aria-hidden="true" />;
    case "copy":
      return <Copy className="h-4 w-4 text-[#B9233D]" aria-hidden="true" />;
    default:
      return <ExternalLink className="h-4 w-4 text-[#999096]" aria-hidden="true" />;
  }
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  const items: CommandItem[] = useMemo(() => {
    const go = (href: string) => {
      setOpen(false);
      setQuery("");
      router.push(href);
    };

    const routeItems: CommandItem[] = [
      { id: "nav-home", label: "Home", category: "Navigate", keywords: "hero calm", action: () => go("/"), icon: "home" },
      { id: "nav-about", label: "About & Philosophy", category: "Navigate", keywords: "aiub bio skills", action: () => go("/about"), icon: "user" },
      { id: "nav-projects", label: "Projects", category: "Navigate", keywords: "urochithi work github schoolpro", action: () => go("/projects"), icon: "code" },
      { id: "nav-research", label: "Research & AI Focus", category: "Navigate", keywords: "nlp explainable trustworthy llm rag", action: () => go("/research"), icon: "book" },
      { id: "nav-experience", label: "Experience & Education", category: "Navigate", keywords: "aiub timeline", action: () => go("/experience"), icon: "briefcase" },
      { id: "nav-hackathons", label: "Hackathons & Achievements", category: "Navigate", keywords: "kaggle certs", action: () => go("/hackathons"), icon: "trophy" },
      { id: "nav-blog", label: "Technical Blog", category: "Navigate", keywords: "writing notes ai", action: () => go("/blog"), icon: "book" },
      { id: "nav-contact", label: "Contact", category: "Navigate", keywords: "email message", action: () => go("/contact"), icon: "mail" },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.title,
      category: "Project",
      keywords: `${p.category} ${p.technologies.join(" ")}`,
      action: () => go(`/projects/${p.slug}`),
      icon: "code",
    }));

    const quickActions: CommandItem[] = [
      {
        id: "act-resume",
        label: "Download Resume (PDF)",
        category: "Action",
        keywords: "cv pdf download",
        action: () => {
          setOpen(false);
          const link = document.createElement("a");
          link.href = profile.resume.href;
          link.download = profile.resume.filename;
          link.click();
        },
        icon: "download",
      },
      {
        id: "act-copy-email",
        label: copied ? "Copied: pritamdebabrata@gmail.com" : "Copy Email (pritamdebabrata@gmail.com)",
        category: "Action",
        keywords: "email contact clipboard",
        action: async () => {
          try {
            await navigator.clipboard.writeText("pritamdebabrata@gmail.com");
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // ignore clipboard errors in restricted frames
          }
        },
        icon: "copy",
      },
      {
        id: "act-github",
        label: "Open GitHub (PritamHeree)",
        category: "External",
        keywords: "github repositories",
        action: () => {
          setOpen(false);
          window.open("https://github.com/PritamHeree", "_blank", "noopener,noreferrer");
        },
        icon: "external",
      },
      {
        id: "act-linkedin",
        label: "Open LinkedIn Profile",
        category: "External",
        keywords: "linkedin social",
        action: () => {
          setOpen(false);
          window.open("https://www.linkedin.com/in/debabrata-pritam/", "_blank", "noopener,noreferrer");
        },
        icon: "external",
      },
    ];

    return [...routeItems, ...projectItems, ...quickActions];
  }, [copied, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeActiveIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setActiveIndex(0);
          setOpen(true);
        }}
        aria-label="Open command palette"
        className="hidden items-center gap-1.5 rounded-md border border-[rgba(173,179,189,0.2)] bg-[#151116] px-2.5 py-1 font-mono text-[11px] text-[#ADB3BD] transition-colors hover:border-[#B9233D]/70 hover:text-[#F0ECEB] sm:inline-flex"
      >
        <Command className="h-3 w-3 text-[#999096]" aria-hidden="true" />
        <span>K</span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio command palette"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-[2px] border border-[rgba(153,144,150,0.35)] bg-[#151116] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[rgba(173,179,189,0.14)] px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-[#999096]" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" && filtered.length > 0) {
                      e.preventDefault();
                      setActiveIndex((prev) => (prev + 1) % filtered.length);
                    } else if (e.key === "ArrowUp" && filtered.length > 0) {
                      e.preventDefault();
                      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
                    } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
                      e.preventDefault();
                      filtered[safeActiveIndex].action();
                    }
                  }}
                  placeholder="Jump to route, project, or action..."
                  className="w-full bg-transparent font-mono text-sm text-[#F0ECEB] placeholder-[#999096] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="rounded p-1 text-[#ADB3BD] hover:bg-[#28131B] hover:text-[#F0ECEB]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length > 0 ? (
                  filtered.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between rounded-[2px] px-3 py-2.5 text-left transition-colors ${
                        idx === safeActiveIndex
                          ? "bg-[#28131B]"
                          : "hover:bg-[#28131B]/70"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {item.id === "act-copy-email" && copied ? (
                          <Check className="h-4 w-4 text-[#6F1528]" aria-hidden="true" />
                        ) : (
                          <ItemIcon icon={item.icon} />
                        )}
                        <span className="text-sm text-[#F0ECEB]">{item.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#999096]">
                        <span>{item.category}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="py-8 text-center font-mono text-xs text-[#999096]">
                    No matching commands found.
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[rgba(173,179,189,0.12)] bg-[#151116]/70 px-4 py-2 font-mono text-[11px] text-[#999096]">
                <span>pritam@portfolio:~$ jump</span>
                <span>↑↓ select · ↵ go · ESC close</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
