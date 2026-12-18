import type { Metadata } from "next";
import { CommandHeader, PageShell } from "@/components/MotionPrimitives";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Debabrata Pritam via email, GitHub, LinkedIn, or the contact form.",
};

export default function ContactPage() {
  return (
    <PageShell className="py-12 sm:py-16">
      <CommandHeader
        index="07"
        command="ping pritam"
        title="Let's Build Something Meaningful"
        subtitle="Open to thoughtful engineering conversations, AI & ML research discussions, collaborative builds, and learning opportunities."
      />
      <Contact />
    </PageShell>
  );
}
