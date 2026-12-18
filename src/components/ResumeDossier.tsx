"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { educationRecord } from "@/data/experience";
import { researchInterests } from "@/data/research";
import { useScrollLock } from "@/hooks/smoothScroll";
import { Tilt3D } from "@/components/Tilt3D";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ResumeSection({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
      <Tilt3D maxTilt={3}>
        <div className="editorial-surface p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.2em] text-[#B9233D] uppercase">
                FINALE DOSSIER // CURRICULUM VITAE
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F0ECEB] sm:text-3xl">
                {profile.fullName} — Résumé Sheet
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#ADB3BD]">
                {profile.title} · {educationRecord.institution} (
                {educationRecord.degree}). {profile.resume.note}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {researchInterests.slice(0, 4).map((r) => (
                  <span
                    key={r.id}
                    className="border border-[rgba(173,179,189,0.18)] bg-[#08080B] px-2.5 py-1 font-mono text-[11px] text-[#ADB3BD]"
                  >
                    {r.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={onOpenModal}
                data-cursor="view"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#B9233D] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#F0ECEB] uppercase transition hover:bg-[#F0ECEB] hover:text-[#08080B]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Inspect Dossier</span>
              </button>

              <a
                href={profile.resume.href}
                download={profile.resume.filename}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(173,179,189,0.3)] bg-[#08080B] px-5 py-3 font-mono text-xs font-medium tracking-wider text-[#F0ECEB] uppercase transition hover:border-[#B9233D] hover:text-[#B9233D]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </Tilt3D>
    </div>
  );
}

export function ResumeModal({ onClose }: { onClose: () => void }) {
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
      className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae viewer"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden border border-[rgba(173,179,189,0.25)] bg-[#151116] shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(173,179,189,0.16)] px-5 py-3.5">
          <div>
            <p className="font-mono text-xs font-semibold text-[#F0ECEB]">
              {profile.fullName} — Curriculum Vitae
            </p>
            <p className="font-mono text-[11px] text-[#999096]">
              {profile.title} · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={profile.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-[rgba(173,179,189,0.22)] px-3 py-1.5 font-mono text-[11px] text-[#ADB3BD] hover:border-[#B9233D] hover:text-[#B9233D]"
            >
              <span>Open PDF</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>

            <a
              href={profile.resume.href}
              download={profile.resume.filename}
              className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#B9233D] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#F0ECEB] uppercase hover:bg-[#F0ECEB] hover:text-[#08080B]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              data-cursor="close"
              className="p-1.5 text-[#ADB3BD] hover:text-[#F0ECEB]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#08080B] p-4 sm:p-6">
          <div className="mx-auto max-w-3xl space-y-6 border border-[#151116]/15 bg-[#F0ECEB] p-6 text-[#151116] shadow-xl sm:p-9">
              <div className="border-b border-[#151116]/20 pb-4">
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
                  DEBABRATA PRITAM
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-[#4A3A42] uppercase">
                  {profile.title} · {profile.location}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-[#4A3A42]">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.type === "email" ? undefined : "_blank"}
                      rel={s.type === "email" ? undefined : "noopener noreferrer"}
                      className="underline underline-offset-2"
                    >
                      {s.handle}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#4A3A42] uppercase">
                  Education
                </h4>
                <p className="mt-1.5 text-sm font-semibold">
                  {educationRecord.institution}
                </p>
                <p className="text-xs text-[#4A3A42]">
                  Department of {educationRecord.degree} · {educationRecord.period}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#4A3A42] uppercase">
                  Research Interests
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A3A42]">
                  {researchInterests.map((r) => r.name).join(" · ")}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#4A3A42] uppercase">
                  Technical Domains
                </h4>
                <div className="mt-2 space-y-1.5 text-xs text-[#4A3A42]">
                  {skillCategories.map((c) => (
                    <p key={c.id}>
                      <span className="font-semibold text-[#151116]">
                        {c.title}:
                      </span>{" "}
                      {c.items.join(", ")}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-bold tracking-widest text-[#4A3A42] uppercase">
                  Selected Repositories &amp; Builds
                </h4>
                <div className="mt-2 space-y-2 text-xs text-[#4A3A42]">
                  {projects.slice(0, 5).map((p) => (
                    <p key={p.slug}>
                      <span className="font-semibold text-[#151116]">
                        {p.title} ({p.year}):
                      </span>{" "}
                      {p.tagline}
                    </p>
                  ))}
                </div>
              </div>
            </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
