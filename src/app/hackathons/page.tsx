import type { Metadata } from "next";
import { CommandHeader, PageShell } from "@/components/MotionPrimitives";
import { Hackathons } from "@/components/Hackathons";

export const metadata: Metadata = {
  title: "Hackathons & Achievements",
  description:
    "Verified chronological log for hackathons, Kaggle competitions, programming contests, datathons, and certifications.",
};

export default function HackathonsPage() {
  return (
    <PageShell className="py-12 sm:py-16">
      <CommandHeader
        index="04"
        command="cat ~/achievements"
        title="Hackathons, Competitions & Certifications"
        subtitle="Chronological ledger for verified participation, Kaggle competitions, datathons, programming contests, and certifications."
      />
      <Hackathons />
    </PageShell>
  );
}
