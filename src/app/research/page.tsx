import type { Metadata } from "next";
import { CommandHeader, PageShell } from "@/components/MotionPrimitives";
import { ResearchSection } from "@/components/ResearchSection";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research interests and exploratory investigations in NLP, Explainable AI, Trustworthy AI, LLMs, Machine Learning, and Human-AI Interaction.",
};

export default function ResearchPage() {
  return (
    <PageShell className="py-12 sm:py-16">
      <CommandHeader
        index="03"
        command="cat ~/research"
        title="Research Agenda & Investigations"
        subtitle="Exploring NLP, Explainable AI, Trustworthy AI, Large Language Models, and Human-AI Interaction with reproducibility and honesty."
      />
      <ResearchSection />
    </PageShell>
  );
}
