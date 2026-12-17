import type { Metadata } from "next";
import { CommandHeader, PageShell } from "@/components/MotionPrimitives";
import { BlogGrid } from "@/components/BlogGrid";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical articles and research notes on AI, Machine Learning, NLP, LLMs, Explainable AI, and Full-Stack Engineering.",
};

export default function BlogPage() {
  return (
    <PageShell className="py-12 sm:py-16">
      <CommandHeader
        index="05"
        command="ls ~/blog"
        title="Technical Writing & Notes"
        subtitle="Essays and study notes on Artificial Intelligence, Machine Learning, Explainable AI, and Full-Stack Systems."
      />
      <BlogGrid />
    </PageShell>
  );
}
