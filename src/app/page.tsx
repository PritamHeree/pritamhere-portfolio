import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { DualPolarityShowcase } from "@/components/DualPolarityShowcase";
import { PageShell, Reveal } from "@/components/MotionPrimitives";
import { SlotText } from "@/components/SlotText";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { researchInterests, researchStudies } from "@/data/research";
import { experienceItems } from "@/data/experience";

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Asymmetric Editorial Hero + Quiet Orbit + Spatial Note */}
      <Hero />

      {/* 2. Concise Builder Bio + Core Toolkit + Research Pillars */}
      <Reveal>
        <section
          id="identity"
          aria-labelledby="identity-heading"
          className="scroll-mt-24 border-y border-dashed border-[rgba(197,203,201,0.2)] py-14"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#9FB3BF] uppercase">
                — As a quiet builder,
              </p>
              <h2
                id="identity-heading"
                className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#E9E8E0] sm:text-3xl"
              >
                Curiosity first. Structure underneath.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C5CBC9] sm:text-base">
                {profile.aboutIntro[0]} {profile.aboutIntro[2]}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6 font-mono text-xs">
                <Link
                  href="/about"
                  className="group/slot inline-flex items-center gap-2 text-[#D5B68E] hover:text-[#E9E8E0]"
                >
                  <SlotText>Full Bio &amp; CV</SlotText>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/research"
                  className="group/slot inline-flex items-center gap-2 text-[#9FB3BF] hover:text-[#D5B68E]"
                >
                  <SlotText>Research Agenda</SlotText>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[#9FB3BF] uppercase">
                (Core Toolkit)
              </p>
              <div className="divide-y divide-dashed divide-[rgba(197,203,201,0.18)] border-y border-dashed border-[rgba(197,203,201,0.18)]">
                {skillCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="grid gap-2 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <span className="font-mono text-xs text-[#D5B68E] sm:col-span-4">
                      {cat.title}
                    </span>
                    <p className="font-mono text-xs leading-relaxed text-[#C5CBC9] sm:col-span-8">
                      {cat.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Research Focus Strip */}
          <div className="mt-10 border-t border-dashed border-[rgba(197,203,201,0.16)] pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#9FB3BF] uppercase">
                (Research Interests · {researchStudies.length} Active Studies)
              </p>
              <Link
                href="/research"
                className="group/slot inline-flex items-center gap-1.5 font-mono text-xs text-[#D5B68E] hover:text-[#E9E8E0]"
              >
                <SlotText>Explore Research</SlotText>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {researchInterests.map((interest) => (
                <Link
                  key={interest.id}
                  href="/research"
                  className="border border-[rgba(197,203,201,0.18)] bg-[#202B31]/65 px-3 py-1.5 font-mono text-xs text-[#E9E8E0] transition-colors hover:border-[#D5B68E] hover:text-[#D5B68E]"
                >
                  {interest.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 3. Selected Work Spread + Monochrome-to-Warmth Interactive Index */}
      <DualPolarityShowcase />

      {/* 4. Minimalist Milestones & Contact Invitation */}
      <Reveal>
        <section
          aria-labelledby="milestones-heading"
          className="border-t border-dashed border-[rgba(197,203,201,0.2)] py-14"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#9FB3BF] uppercase">
                (Milestones)
              </p>
              <h2
                id="milestones-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#E9E8E0] sm:text-3xl"
              >
                Education &amp; Engineering Trajectory
              </h2>
            </div>

            <div className="flex flex-wrap gap-5 font-mono text-xs">
              <Link
                href="/experience"
                className="group/slot inline-flex items-center gap-1.5 text-[#D5B68E] hover:text-[#E9E8E0]"
              >
                <SlotText>Full Timeline</SlotText>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/hackathons"
                className="group/slot inline-flex items-center gap-1.5 text-[#9FB3BF] hover:text-[#D5B68E]"
              >
                <SlotText>Competitions</SlotText>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="group/slot inline-flex items-center gap-1.5 text-[#E9E8E0] hover:text-[#D5B68E]"
              >
                <SlotText>Get in Touch</SlotText>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-dashed divide-[rgba(197,203,201,0.18)] border-y border-dashed border-[rgba(197,203,201,0.18)]">
            {experienceItems.map((item) => (
              <div
                key={item.id}
                className="grid gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <p className="font-[family-name:var(--font-display)] text-base font-medium text-[#E9E8E0] sm:col-span-5">
                  {item.organization}
                </p>
                <p className="text-sm text-[#C5CBC9] sm:col-span-5">
                  {item.title}
                </p>
                <p className="font-mono text-xs text-[#D5B68E] sm:col-span-2 sm:text-right">
                  {item.period}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </PageShell>
  );
}
