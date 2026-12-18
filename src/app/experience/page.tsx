import type { Metadata } from "next";
import { CommandHeader, PageShell } from "@/components/MotionPrimitives";
import { Education } from "@/components/Education";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Experience & Education",
  description:
    "Academic foundation at AIUB CSE, independent AI & ML research exploration, and technical project timeline.",
};

export default function ExperiencePage() {
  return (
    <PageShell className="py-12 sm:py-16">
      <CommandHeader
        index="04"
        command="cat ~/experience"
        title="Experience & Education"
        subtitle="My continuous learning journey across Computer Science at AIUB, independent AI & ML exploration, and software engineering projects."
      />
      <div className="space-y-12">
        <Education />
        <ExperienceTimeline />
      </div>
    </PageShell>
  );
}
