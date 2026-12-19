"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { getActiveSocials, profile } from "@/data/profile";
import {
  validateContactFields,
  validateContactPayload,
} from "@/lib/contactValidation";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/SocialIcons";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "delivered"; message: string }
  | { kind: "mailto-fallback"; message: string; mailtoUrl: string }
  | { kind: "error"; message: string };

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };
    const validationErrors = validateContactFields(payload);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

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
        ok?: boolean;
        delivered?: boolean;
        mailtoUrl?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          kind: "error",
          message:
            data.error ?? "Unable to process your request. Please try again.",
        });
        return;
      }

      if (data.delivered) {
        setSubmitState({
          kind: "delivered",
          message:
            data.message ??
            "Your message was delivered successfully. Thank you for reaching out.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (data.mailtoUrl) {
        setSubmitState({
          kind: "mailto-fallback",
          message:
            data.message ??
            "Direct server mail delivery is not configured in this deployment. Use the pre-filled email button below to send directly via your mail client.",
          mailtoUrl: data.mailtoUrl,
        });
        return;
      }

      setSubmitState({
        kind: "error",
        message: "Unexpected response from contact endpoint.",
      });
    } catch {
      const fallbackUrl = `mailto:pritamdebabrata@gmail.com?subject=${encodeURIComponent(
        subject.trim()
      )}&body=${encodeURIComponent(
        `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
      )}`;
      setSubmitState({
        kind: "mailto-fallback",
        message:
          "Network unavailable for the API handler. Use the pre-filled email link below to contact pritamdebabrata@gmail.com directly.",
        mailtoUrl: fallbackUrl,
      });
    }
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      {/* Left Direct Channels Table */}
      <div className="lg:col-span-5">
        <p className="font-mono text-xs text-[#ABA3A9]">
          <span className="text-[#D32943]">$</span> cat ~/contact/direct.txt
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#EAE5E6]">
          Direct Channels
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#D8D2D3]">
          Whether you want to discuss AI & ML research, full-stack engineering, or
          collaborative builds, reach out directly through any channel below.
        </p>

        <dl className="mt-8 divide-y divide-[rgba(216,210,211,0.14)] border-y border-[rgba(216,210,211,0.14)] font-mono text-xs">
          <div className="flex items-center justify-between gap-4 py-4">
            <dt className="text-[#ABA3A9]">EMAIL</dt>
            <dd>
              <a
                href="mailto:pritamdebabrata@gmail.com"
                className="inline-flex items-center gap-1.5 text-[#B5122B] transition-colors hover:text-[#EAE5E6] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>pritamdebabrata@gmail.com</span>
              </a>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <dt className="text-[#ABA3A9]">GITHUB</dt>
            <dd>
              <a
                href="https://github.com/PritamHeree"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#EAE5E6] transition-colors hover:text-[#B5122B]"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-[#ABA3A9]" />
                <span>github.com/PritamHeree</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <dt className="text-[#ABA3A9]">LINKEDIN</dt>
            <dd>
              <a
                href="https://www.linkedin.com/in/debabrata-pritam/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#EAE5E6] transition-colors hover:text-[#B5122B]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#ABA3A9]" />
                <span>debabrata-pritam</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </dd>
          </div>

          {(() => {
            const ig = getActiveSocials().find((s) => s.type === "instagram");
            if (!ig) return null;
            return (
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[#ABA3A9]">INSTAGRAM</dt>
                <dd>
                  <a
                    href={ig.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#EAE5E6] transition-colors hover:text-[#B5122B]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-[#ABA3A9]" />
                    <span>{ig.handle}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            );
          })()}

          <div className="flex items-center justify-between gap-4 py-4">
            <dt className="text-[#ABA3A9]">LOCATION</dt>
            <dd className="inline-flex items-center gap-1.5 text-[#D8D2D3]">
              <MapPin className="h-3.5 w-3.5 text-[#800E20]" aria-hidden="true" />
              <span>{profile.location}</span>
            </dd>
          </div>
        </dl>
      </div>

      {/* Right Hairline Architectural Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="editorial-surface p-6 sm:p-8"
        >
          <div className="mb-6 border-b border-[rgba(216,210,211,0.14)] pb-4">
            <p className="font-mono text-xs text-[#B5122B]">
              <span className="text-[#D32943]">&gt;_</span> Say hello
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#EAE5E6]">
              Send a Message
            </h2>
          </div>

          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] tracking-widest text-[#ABA3A9] uppercase"
                >
                  01 // Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 w-full rounded-[2px] border border-[rgba(216,210,211,0.2)] bg-[#111014] px-3.5 py-2.5 text-sm text-[#EAE5E6] placeholder-[#ABA3A9]/60 transition-colors focus:border-[#B5122B] focus:outline-none"
                />
                {errors.name ? (
                  <p className="mt-1.5 font-mono text-xs text-[#B5122B]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] tracking-widest text-[#ABA3A9] uppercase"
                >
                  02 // Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  maxLength={200}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full rounded-[2px] border border-[rgba(216,210,211,0.2)] bg-[#111014] px-3.5 py-2.5 text-sm text-[#EAE5E6] placeholder-[#ABA3A9]/60 transition-colors focus:border-[#B5122B] focus:outline-none"
                />
                {errors.email ? (
                  <p className="mt-1.5 font-mono text-xs text-[#B5122B]">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[11px] tracking-widest text-[#ABA3A9] uppercase"
              >
                03 // Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                maxLength={200}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration, research, or hello"
                aria-invalid={Boolean(errors.subject)}
                className="mt-2 w-full rounded-[2px] border border-[rgba(216,210,211,0.2)] bg-[#111014] px-3.5 py-2.5 text-sm text-[#EAE5E6] placeholder-[#ABA3A9]/60 transition-colors focus:border-[#B5122B] focus:outline-none"
              />
              {errors.subject ? (
                <p className="mt-1.5 font-mono text-xs text-[#B5122B]">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] tracking-widest text-[#ABA3A9] uppercase"
              >
                04 // Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={5000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what you'd like to build or discuss..."
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full rounded-[2px] border border-[rgba(216,210,211,0.2)] bg-[#111014] p-3.5 text-sm text-[#EAE5E6] placeholder-[#ABA3A9]/60 transition-colors focus:border-[#B5122B] focus:outline-none"
              />
              {errors.message ? (
                <p className="mt-1.5 font-mono text-xs text-[#B5122B]">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono text-[11px] text-[#ABA3A9]">
                pritam@portfolio:~$ send
              </span>
              <button
                type="submit"
                disabled={submitState.kind === "submitting"}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#B5122B] px-7 py-3 font-mono text-xs font-semibold tracking-widest text-[#EAE5E6] uppercase transition-colors hover:bg-[#EAE5E6] hover:text-[#070709] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {submitState.kind === "submitting"
                    ? "Processing..."
                    : "Send Message"}
                </span>
              </button>
            </div>
          </div>
        </form>

        {/* Honest Feedback States */}
        {submitState.kind === "delivered" ? (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 border border-[rgba(117,139,119,0.5)] bg-[rgba(117,139,119,0.12)] p-4 text-sm text-[#EAE5E6]"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#800E20]"
              aria-hidden="true"
            />
            <p>{submitState.message}</p>
          </div>
        ) : null}

        {submitState.kind === "mailto-fallback" ? (
          <div
            role="status"
            className="mt-5 space-y-3 border border-dashed border-[rgba(181,18,43,0.5)] bg-[rgba(181,18,43,0.08)] p-4 text-sm text-[#EAE5E6]"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B5122B]"
                aria-hidden="true"
              />
              <p className="leading-relaxed text-[#D8D2D3]">
                {submitState.message}
              </p>
            </div>
            <div>
              <a
                href={submitState.mailtoUrl}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#B5122B] bg-[#211116] px-4 py-2 font-mono text-xs font-medium text-[#B5122B] transition-colors hover:bg-[#B5122B] hover:text-[#EAE5E6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Pre-filled Email to pritamdebabrata@gmail.com</span>
              </a>
            </div>
          </div>
        ) : null}

        {submitState.kind === "error" ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-3 border border-[rgba(181,18,43,0.5)] bg-[#211116] p-4 text-sm text-[#B5122B]"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{submitState.message}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
