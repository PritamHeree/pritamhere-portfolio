import { GraduationCap, MapPin } from "lucide-react";
import { educationRecord } from "@/data/experience";
import { Reveal } from "@/components/MotionPrimitives";

export function Education() {
  return (
    <Reveal>
      <section aria-labelledby="education-heading" className="py-4">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#9FB3BF]">
          <span className="text-[#9CB39E]">&gt;_</span>
          <span>$ cat /etc/education</span>
        </div>

        <div className="editorial-surface p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(197,201,196,0.14)] pb-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[rgba(214,182,140,0.4)] bg-[#151B20] text-[#D6B68C]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="education-heading"
                  className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#E9E8E0] sm:text-2xl"
                >
                  {educationRecord.institution}
                </h2>
                <p className="mt-1 text-base text-[#D6B68C]">
                  Department of {educationRecord.degree}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#9FB3BF]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{educationRecord.location}</span>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-block border border-[rgba(117,139,119,0.5)] bg-[#151B20] px-3 py-1 font-mono text-xs text-[#C5C9C4]">
                {educationRecord.period}
              </span>
              <p className="mt-2 font-mono text-[11px] text-[#9FB3BF]">
                {educationRecord.status}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-mono text-xs tracking-wider text-[#9FB3BF] uppercase">
              Focus Areas
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {educationRecord.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 border-l border-[rgba(214,182,140,0.4)] pl-3 text-sm text-[#E9E8E0]"
                >
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[11px] text-[#9FB3BF]">
              {educationRecord.note}
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
