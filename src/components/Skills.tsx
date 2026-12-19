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
          <p className="font-mono text-xs text-[#ABA3A9]">
            <span className="text-[#D32943]">&gt;_</span> $ cat /etc/tech-stack
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#EAE5E6] sm:text-4xl"
          >
            Technical Specializations
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#ABA3A9] sm:text-sm">
          Organized by core engineering domain—displaying verified languages,
          frameworks, and tools without arbitrary proficiency percentages.
        </p>
      </div>

      <Reveal>
        <div className="divide-y divide-[rgba(216,210,211,0.14)] border-y border-[rgba(216,210,211,0.14)]">
          {skillCategories.map((category, idx) => (
            <div
              key={category.id}
              className="grid gap-4 py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#ABA3A9]">
                  <span className="text-[#B5122B]">0{idx + 1}</span>
                  <span>{category.commandPath}</span>
                </div>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-medium text-[#EAE5E6]">
                  {category.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#D8D2D3] lg:col-span-3">
                {category.description}
              </p>

              <div className="lg:col-span-5">
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`inline-flex items-center gap-2 border px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-[#B5122B]/60 ${
                        category.isEditableSlot
                          ? "border-dashed border-[rgba(181,18,43,0.4)] text-[#B5122B]"
                          : "border-[rgba(216,210,211,0.18)] bg-[#111014]/85 text-[#EAE5E6]"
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
