"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, ExternalLink, RotateCcw } from "lucide-react";
import { getActiveSocials, profile } from "@/data/profile";
import { KakashiMotif } from "@/components/KakashiMotif";
import { SlotText } from "@/components/SlotText";
import {
  validateContactFields,
  validateContactPayload,
} from "@/lib/contactValidation";

const aroundHereLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/research", label: "RESEARCH" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/hackathons", label: "HACKATHONS" },
  { href: "/blog", label: "BLOG" },
  { href: "/contact", label: "CONTACT" },
];

type FooterSubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "delivered"; message: string }
  | { kind: "mailto-fallback"; message: string; mailtoUrl: string }
  | { kind: "error"; message: string };

/**
 * Full-bleed Soft Ivory (#E9E8E0) contrast finale with conversational quick-contact form,
 * clean 2-column directory, handwritten autograph, and subtle giant watermark.
 */
export function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorText, setErrorText] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<FooterSubmitState>({
    kind: "idle",
  });

  const handleQuickSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText(null);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      subject: "Portfolio Quick Inquiry",
      message: message.trim(),
    };

    const fieldErrors = validateContactFields(payload);
    if (Object.keys(fieldErrors).length > 0) {
      setErrorText(
        fieldErrors.name ??
          fieldErrors.email ??
          fieldErrors.message ??
          "Please review your input."
      );
      return;
    }

    const check = validateContactPayload(payload);
    if (!check.ok) return;

    setSubmitState({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        delivered?: boolean;
        mailtoUrl?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          kind: "error",
          message: data.error ?? "Unable to send message right now.",
        });
        return;
      }

      if (data.delivered) {
        setSubmitState({
          kind: "delivered",
          message: data.message ?? "Message delivered. Thank you.",
        });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (data.mailtoUrl) {
        setSubmitState({
          kind: "mailto-fallback",
          message:
            data.message ??
            "Validated. Direct mail relay is not configured yet—send via your email app below.",
          mailtoUrl: data.mailtoUrl,
        });
      }
    } catch {
      setSubmitState({
        kind: "error",
        message: "Network issue. Use direct email below instead.",
      });
    }
  };

  return (
    <footer className="relative z-10 mt-20 overflow-hidden border-t border-[rgba(21,27,32,0.12)] bg-[#E9E8E0] text-[#151B20]">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8 lg:px-10">
        {/* Upper Band: Editorial Sign-Off + Quick Conversational Form */}
        <div className="grid gap-12 border-b border-[#151B20]/15 pb-14 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#3F4E59] uppercase">
                TO BE CONTINUED // {profile.terminalPrompt}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight font-semibold tracking-tight text-[#151B20] sm:text-4xl">
                You made it to the finale.
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#2C3942]">
                Appreciate you watching through. Open to thoughtful software
                engineering, AI & ML research discussions, and collaborative builds.
              </p>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  window.dispatchEvent(new CustomEvent("pritam-replay-series"));
                }}
                className="mt-5 inline-flex w-fit items-center gap-2 border border-[#151B20]/25 bg-white/70 px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#151B20] uppercase transition hover:border-[#151B20] hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Premiere Intro</span>
              </button>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <KakashiMotif className="h-9 w-9 shrink-0" />
              <div>
                <p className="font-[family-name:var(--font-script)] text-2xl leading-none text-[#151B20]">
                  Debabrata Pritam
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#3F4E59]">
                  {profile.title}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wider text-[#3F4E59] uppercase">
              Got something in mind?
            </p>
            <form onSubmit={handleQuickSubmit} noValidate className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="footer-name" className="sr-only">
                    What should I call you?
                  </label>
                  <input
                    id="footer-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="What should I call you?"
                    className="w-full rounded-[2px] border border-[#151B20]/20 bg-white/65 px-3.5 py-2.5 text-sm text-[#151B20] placeholder-[#52626D] focus:border-[#151B20] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="footer-email" className="sr-only">
                    Where can I reach you?
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Where can I reach you?"
                    className="w-full rounded-[2px] border border-[#151B20]/20 bg-white/65 px-3.5 py-2.5 text-sm text-[#151B20] placeholder-[#52626D] focus:border-[#151B20] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="footer-message" className="sr-only">
                  Your message
                </label>
                <textarea
                  id="footer-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="A project idea, research question, or collaboration note..."
                  className="w-full resize-none rounded-[2px] border border-[#151B20]/20 bg-white/65 px-3.5 py-2.5 text-sm text-[#151B20] placeholder-[#52626D] focus:border-[#151B20] focus:outline-none"
                />
              </div>

              {errorText ? (
                <p className="font-mono text-xs text-[#8C2D2D]" role="alert">
                  {errorText}
                </p>
              ) : null}

              {submitState.kind === "delivered" ? (
                <p className="flex items-center gap-2 font-mono text-xs text-[#2B5332]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </p>
              ) : null}

              {submitState.kind === "mailto-fallback" ? (
                <div className="border border-[#151B20]/20 bg-white/75 p-3 font-mono text-xs text-[#151B20]">
                  <p>{submitState.message}</p>
                  <a
                    href={submitState.mailtoUrl}
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"
                  >
                    <span>Open Email App to pritamdebabrata@gmail.com</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : null}

              {submitState.kind === "error" ? (
                <p className="flex items-center gap-2 font-mono text-xs text-[#8C2D2D]">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState.kind === "submitting"}
                  className="group/slot inline-flex items-center gap-3 rounded-[2px] bg-[#151B20] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#E9E8E0] uppercase transition-colors hover:bg-[#202B31] disabled:opacity-60"
                >
                  <SlotText>
                    {submitState.kind === "submitting" ? "Sending..." : "Send Note"}
                  </SlotText>
                  <ArrowRight
                    className="h-4 w-4 text-[#D5B68E] transition-transform group-hover/slot:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <Link
                  href="/contact"
                  className="font-mono text-xs text-[#2C3942] underline underline-offset-4 hover:text-[#151B20]"
                >
                  Prefer the full contact page? →
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Lower Directory: Around Here + Elsewhere */}
        <div className="grid gap-10 py-10 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#3F4E59] uppercase">
              Around Here
            </p>
            <nav
              aria-label="Footer Navigation"
              className="mt-4 grid grid-cols-2 gap-y-2.5 font-mono text-xs"
            >
              {aroundHereLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#151B20] transition-colors hover:text-[#788F7B]"
                >
                  <SlotText>{link.label}</SlotText>
                </Link>
              ))}
            </nav>
          </div>

          <div className="sm:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#3F4E59] uppercase">
              Elsewhere
            </p>
            <div className="mt-4 grid gap-2.5 font-mono text-xs">
              {[...getActiveSocials(), ...profile.researchProfiles].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.type === "email" ? undefined : "_blank"}
                  rel={s.type === "email" ? undefined : "noopener noreferrer"}
                  className="inline-flex w-fit flex-wrap items-center gap-x-2 gap-y-0.5 text-[#151B20] transition-colors hover:text-[#788F7B]"
                >
                  <SlotText>{s.label} ↗</SlotText>
                  <span className="text-[#52626D]">({s.handle})</span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-end font-mono text-xs text-[#3F4E59] sm:col-span-3 sm:text-right">
            <p>{profile.location}</p>
            <p className="mt-1">
              © {new Date().getFullYear()} {profile.fullName}
            </p>
          </div>
        </div>

        {/* Edge-to-Edge Quiet Architectural Watermark */}
        <div
          aria-hidden="true"
          className="mt-4 border-t border-[#151B20]/10 pt-4 text-center select-none"
        >
          <p className="font-[family-name:var(--font-display)] text-[11vw] leading-[0.88] font-bold tracking-[-0.04em] text-[#151B20]/[0.07] sm:text-8xl lg:text-[7.5rem]">
            CALM IN CHAOS
          </p>
        </div>
      </div>
    </footer>
  );
}
