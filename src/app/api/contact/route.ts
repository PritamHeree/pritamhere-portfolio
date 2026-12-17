import { NextResponse } from "next/server";
import {
  validateContactPayload,
  type ContactPayload,
} from "@/lib/contactValidation";

const RECIPIENT_EMAIL =
  process.env.CONTACT_TO_EMAIL || "pritamdebabrata@gmail.com";

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, error: validation.error },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = validation.data;

  // Option 1: Formspree endpoint configured via env
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    try {
      const upstream = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (upstream.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          message:
            "Your message was delivered successfully. Thank you for reaching out.",
        });
      }
    } catch {
      // Fall through to honest mailto fallback below
    }
  }

  // Option 2: Resend API key configured via env
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const resendFrom =
        process.env.RESEND_FROM_EMAIL ||
        "Portfolio Contact <onboarding@resend.dev>";
      const upstream = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (upstream.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          message:
            "Your message was delivered via email. Thank you for reaching out.",
        });
      }
    } catch {
      // Fall through to honest mailto fallback below
    }
  }

  // Honest fallback when no server email provider is configured
  const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

  return NextResponse.json({
    ok: true,
    delivered: false,
    mailtoUrl,
    message:
      "Form validated. Direct server mail delivery is not configured yet in this environment, so please send via your email client using the button below.",
  });
}
