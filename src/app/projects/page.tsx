import type { Metadata } from "next";
import { CommandHeader, PageShell } from "@/components/MotionPrimitives";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Curated collection of real projects including Urochithi.me and verified GitHub repositories.",
};

export default function ProjectsPage() {
  return (
    <PageShell className="py-12 sm:py-16">
      <CommandHeader
        index="02"
        command="ls ~/projects"
        title="Projects & Engineering Builds"
        subtitle="Anchored by my featured project Urochithi.me alongside verified public repositories from GitHub—presented cleanly without fabricated metrics."
      />
      <ProjectGrid />
    </PageShell>
  );
}
