import { GraduationCap, MapPin } from "lucide-react";
import { educationRecord } from "@/data/experience";
import { Reveal } from "@/components/MotionPrimitives";

export function Education() {
  return (
    <Reveal>
      <section aria-labelledby="education-heading" className="py-4">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#ABA3A9]">
          <span className="text-[#D8D2D3]">&gt;_</span>
          <span>$ cat /etc/education</span>
        </div>

        <div className="editorial-surface p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(216,210,211,0.14)] pb-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[rgba(128,14,32,0.4)] bg-[#111014] text-[#D8D2D3]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="education-heading"
                  className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#EAE5E6] sm:text-2xl"
                >
                  {educationRecord.institution}
                </h2>
                <p className="mt-1 text-base text-[#D8D2D3]">
                  Department of {educationRecord.degree}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#ABA3A9]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{educationRecord.location}</span>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-block border border-[rgba(117,139,119,0.5)] bg-[#111014] px-3 py-1 font-mono text-xs text-[#D8D2D3]">
                {educationRecord.period}
              </span>
              <p className="mt-2 font-mono text-[11px] text-[#ABA3A9]">
                {educationRecord.status}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-mono text-xs tracking-wider text-[#ABA3A9] uppercase">
              Focus Areas
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {educationRecord.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 border-l border-[rgba(128,14,32,0.4)] pl-3 text-sm text-[#EAE5E6]"
                >
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[11px] text-[#ABA3A9]">
              {educationRecord.note}
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
