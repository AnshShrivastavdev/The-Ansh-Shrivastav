import { EXPERIENCE_ITEMS } from "@/data"
import { ExperienceItemCard } from "@/features/experience/experience-item-card"
import { SectionHeader } from "@/components/shared/section-header"
import { Reveal } from "@/components/shared/reveal"
import type { ThemeMode } from "@/types"

interface ExperienceSectionProps {
  theme?: ThemeMode
}

export function ExperienceSection({ theme = "dark" }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border)] bg-[var(--bg-alt)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="04 / Experience and internships"
          title={"Internships, Teams\n& Leadership"}
          description="Current RTL Design internship alongside student leadership, web development, and hackathon collaboration"
          descriptionClassName="max-w-xs"
        />

        <div className="relative mt-8 sm:mt-12">
          <div
            className="absolute top-3 bottom-3 left-3 w-px bg-[var(--border)] md:left-4"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <Reveal key={item.organization} delayMs={idx * 60}>
                <ExperienceItemCard item={item} theme={theme} index={idx} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
