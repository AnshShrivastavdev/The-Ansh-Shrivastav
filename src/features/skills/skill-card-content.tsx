import type { MagicBentoItem } from "@/components/ui/magic-bento"
import { cn } from "@/lib/utils"
import type { SkillCategory } from "@/types"

export function buildSkillBentoItems(
  categories: SkillCategory[],
): MagicBentoItem[] {
  return categories.map((category) => {
    const isPrimary = category.tier === "primary"
    const isBackground = category.tier === "background"

    if (isBackground) {
      return {
        id: category.index,
        title: category.title,
        colSpan: 4,
        rowSpan: 1,
        content: (
          <div className="flex h-full flex-col justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
            <div className="max-w-md shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
                  {category.index}
                </span>
                <span className="rounded-md border border-[var(--border-strong)] bg-[var(--chip-bg)] px-2 py-0.5 text-xs font-medium text-[var(--muted)]">
                  Supporting background
                </span>
              </div>
              <h3 className="mt-3 text-xl font-medium text-[var(--fg)] sm:text-2xl">
                {category.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {category.subtitle}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {category.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[var(--border)] bg-[var(--chip-bg)] px-3 py-1.5 font-mono-label text-xs text-[var(--muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ),
      }
    }

    return {
      id: category.index,
      title: category.title,
      colSpan: isPrimary ? 2 : 1,
      rowSpan: 1,
      content: (
        <div className="flex h-full flex-col justify-between gap-6">
          <div>
            {isPrimary && (
              <div
                className="mb-4 h-[2px] w-12 bg-[var(--accent)]"
                aria-hidden="true"
              />
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
                {isPrimary ? `${category.index} / Primary focus` : category.index}
              </span>
              <span className="font-mono-label text-xs text-[var(--subtle)]">
                {category.items.length} {isPrimary ? "skills" : "areas"}
              </span>
            </div>
            <h3
              className={cn(
                "mt-3 font-medium text-[var(--fg)]",
                isPrimary ? "text-2xl" : "text-lg",
              )}
            >
              {category.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {category.subtitle}
            </p>
          </div>

          <ul className="mt-auto flex flex-wrap gap-2">
            {category.items.map((skill) => (
              <li
                key={skill}
                className={cn(
                  "rounded-md border bg-[var(--chip-bg)] font-mono-label text-xs text-[var(--fg)] transition-colors duration-150 hover:border-[var(--border-strong)]",
                  isPrimary
                    ? "border-[var(--border-strong)] px-3 py-1.5 font-medium"
                    : "border-[var(--border)] px-3 py-1",
                )}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ),
    }
  })
}
