import { MapPin } from "lucide-react"
import { EDUCATION_ITEMS } from "@/data"
import { SectionHeader } from "@/components/shared/section-header"
import { Reveal } from "@/components/shared/reveal"

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="05 / Education"
          title="Academic Background"
          headingClassName="text-4xl sm:text-5xl"
        />

        <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
          {EDUCATION_ITEMS.map((item) => (
            <Reveal key={item.institution} delayMs={60}>
              <article className="grid gap-4 py-6 sm:gap-6 sm:py-8 md:grid-cols-12 md:items-center md:gap-8">
                <div className="md:col-span-3">
                  <p className="font-mono-label text-sm font-medium text-[var(--accent)]">
                    {item.duration}
                  </p>
                  <p className="mt-1 text-xs text-[var(--subtle)]">
                    {item.year}
                  </p>
                </div>

                <div className="md:col-span-6">
                  <h3 className="text-2xl font-medium text-[var(--fg)]">
                    {item.institution}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--muted)] sm:text-base">
                    {item.degree}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-[var(--subtle)] md:col-span-3 md:justify-end">
                  <MapPin
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item.location}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
