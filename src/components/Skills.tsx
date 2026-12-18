import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/MotionPrimitives";
import { SkillLogo } from "@/components/SkillLogo";

/**
 * Editorial typographic specification table for technical domains with authentic technology logos
 * and zero fabricated proficiency percentages.
 */
export function Skills() {
  return (
    <section aria-labelledby="skills-heading" className="py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-[#999096]">
            <span className="text-[#D04A57]">&gt;_</span> $ cat /etc/tech-stack
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#F0ECEB] sm:text-4xl"
          >
            Technical Specializations
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#999096] sm:text-sm">
          Organized by core engineering domain—displaying verified languages,
          frameworks, and tools without arbitrary proficiency percentages.
        </p>
      </div>

      <Reveal>
        <div className="divide-y divide-[rgba(173,179,189,0.14)] border-y border-[rgba(173,179,189,0.14)]">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className="grid gap-4 py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#999096]">
                  <span className="text-[#B9233D]">0{idx + 1}</span>
                  <span>{category.commandPath}</span>
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-medium text-[#F0ECEB]">
                  {category.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#ADB3BD] lg:col-span-3">
                {category.description}
              </p>

              <div className="lg:col-span-5">
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`inline-flex items-center gap-2 border px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-[#B9233D]/60 ${
                        category.isEditableSlot
                          ? "border-dashed border-[rgba(185,35,61,0.4)] text-[#B9233D]"
                          : "border-[rgba(173,179,189,0.18)] bg-[#151116]/85 text-[#F0ECEB]"
                      }`}
                    >
                      <SkillLogo name={item} className="h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
