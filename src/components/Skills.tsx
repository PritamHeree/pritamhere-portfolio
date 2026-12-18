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
          <p className="font-mono text-xs text-[#9FB3BF]">
            <span className="text-[#9CB39E]">&gt;_</span> $ cat /etc/tech-stack
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#E9E8E0] sm:text-4xl"
          >
            Technical Specializations
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#9FB3BF] sm:text-sm">
          Organized by core engineering domain—displaying verified languages,
          frameworks, and tools without arbitrary proficiency percentages.
        </p>
      </div>

      <Reveal>
        <div className="divide-y divide-[rgba(197,201,196,0.14)] border-y border-[rgba(197,201,196,0.14)]">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className="grid gap-4 py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#9FB3BF]">
                  <span className="text-[#D6B68C]">0{idx + 1}</span>
                  <span>{category.commandPath}</span>
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-medium text-[#E9E8E0]">
                  {category.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#C5C9C4] lg:col-span-3">
                {category.description}
              </p>

              <div className="lg:col-span-5">
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`inline-flex items-center gap-2 border px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-[#D5B68E]/60 ${
                        category.isEditableSlot
                          ? "border-dashed border-[rgba(214,182,140,0.4)] text-[#D6B68C]"
                          : "border-[rgba(197,201,196,0.18)] bg-[#1B242C]/85 text-[#E9E8E0]"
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
