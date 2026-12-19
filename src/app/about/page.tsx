import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { CommandHeader, PageShell, Reveal } from "@/components/MotionPrimitives";
import { ProfileImage } from "@/components/ProfileImage";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${profile.fullName} — ${profile.title} at ${profile.university}.`,
};

export default function AboutPage() {
  return (
    <PageShell className="py-12 sm:py-16">
      <CommandHeader
        index="01"
        command="whoami"
        title="About Debabrata Pritam"
        subtitle={`${profile.title} · ${profile.location}`}
      />

      {/* Asymmetric Bio + Framed Portrait Split */}
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section className="space-y-4">
            <p className="font-mono text-xs text-[#ABA3A9]">
              <span className="text-[#D32943]">$</span> cat ~/about/intro.md
            </p>
            <div className="space-y-4 text-base leading-relaxed text-[#D8D2D3]">
              {profile.aboutIntro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Research & Technical Interests */}
          <Reveal>
            <section className="border-t border-[rgba(216,210,211,0.16)] pt-8">
              <p className="font-mono text-xs text-[#ABA3A9]">
                <span className="text-[#D32943]">$</span> cat /etc/specialties
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#EAE5E6]">
                Technical &amp; Research Interests
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <li
                    key={interest}
                    className="border border-[rgba(216,210,211,0.18)] bg-[#111014]/80 px-3 py-1.5 font-mono text-xs text-[#EAE5E6]"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        {/* Right Light-Neutral Original Portrait & Inline CV Strip */}
        <div className="space-y-6 lg:col-span-5">
          <ProfileImage variant="about" surface="neutral" priority />

          <div className="editorial-surface p-6">
            <p className="font-mono text-xs text-[#ABA3A9]">
              <span className="text-[#D32943]">$</span> ls ~/resume
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-lg font-medium text-[#EAE5E6]">
              Curriculum Vitae
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#D8D2D3]">
              {profile.resume.note}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={profile.resume.href}
                download={profile.resume.filename}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#B5122B] px-4 py-2.5 font-mono text-xs font-semibold text-[#EAE5E6] uppercase transition-colors hover:bg-[#EAE5E6] hover:text-[#070709]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[rgba(216,210,211,0.26)] px-4 py-2.5 font-mono text-xs text-[#EAE5E6] uppercase transition-colors hover:border-[#B5122B] hover:text-[#B5122B]"
              >
                <span>Contact</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Philosophy 3-Column Hairline Strip + Sanctuary Visual */}
      <Reveal>
        <section className="mt-16 border-t border-[rgba(216,210,211,0.16)] pt-12">
          <div className="mb-8 overflow-hidden border border-[rgba(216,210,211,0.16)] bg-[#070709]">
            <div className="relative h-44 w-full sm:h-56">
              <Image
                src="/images/art/ep-pilot.jpg"
                alt="Quiet glass-and-slate study desk overlooking misty twilight hills illustrating Calm in Chaos philosophy"
                fill
                sizes="(max-width: 1024px) 94vw, 1100px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-transparent"
              />
              <div className="absolute bottom-3 left-5 font-mono text-[11px] tracking-[0.18em] text-[#B5122B] uppercase">
                CALM IN CHAOS // ENGINEERING TEMPERAMENT
              </div>
            </div>
          </div>

          <p className="font-mono text-xs text-[#ABA3A9]">
            <span className="text-[#D32943]">$</span> cat ~/about/engineering-approach.md
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#EAE5E6]">
            03 // Engineering Approach
          </h2>
          <div className="mt-8 grid gap-8 divide-y divide-[rgba(216,210,211,0.14)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {profile.engineeringPhilosophy.map((item, idx) => (
              <div
                key={item.principle}
                className={idx > 0 ? "pt-6 md:pt-0 md:pl-8" : ""}
              >
                <span className="font-mono text-xs text-[#ABA3A9]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-medium text-[#B5122B]">
                  {item.principle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D8D2D3]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <div className="mt-12">
        <Education />
      </div>

      <div className="mt-6">
        <Skills />
      </div>
    </PageShell>
  );
}
