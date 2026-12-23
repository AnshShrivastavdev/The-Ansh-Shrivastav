import { PixelCard } from "@/components/ui/pixel-card"
import { cn } from "@/lib/utils"
import type { ExperienceItem, ThemeMode } from "@/types"

interface ExperienceItemCardProps {
  item: ExperienceItem
  theme?: ThemeMode
  index?: number
}

export function ExperienceItemCard({
  item,
  theme = "dark",
  index = 0,
}: ExperienceItemCardProps) {
  const colors = item.featured
    ? theme === "dark"
      ? ["#f2140c", "#cf1109", "#f7f3ee"]
      : ["#cf1109", "#bc1414", "#14151a"]
    : theme === "dark"
      ? ["#f7f3ee", "#b3b0a9", "#737373"]
      : ["#14151a", "#525252", "#a3a3a3"]

  const glowColor = item.featured
    ? theme === "dark"
      ? "#f2140c"
      : "#cf1109"
    : theme === "dark"
      ? "#a3a3a3"
      : "#525252"

  return (
    <div className="relative pl-10 md:pl-14">
      <span
        className={cn(
          "absolute top-6 left-0 flex h-6 w-6 items-center justify-center rounded-md border md:h-8 md:w-8",
          item.featured
            ? "border-[var(--accent)] bg-[var(--accent)]"
            : "border-[var(--border-strong)] bg-[var(--bg)]",
        )}
        aria-hidden="true"
      >
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            item.featured ? "bg-[var(--hero-fg)]" : "bg-[var(--accent)]",
          )}
        />
      </span>

      <PixelCard
        theme={theme}
        colors={colors}
        glowColor={glowColor}
        shape="square"
        origin="center"
        gap={5}
        pixelSize={2}
        speed={35}
        revealDuration={600}
        spotlight={0.5}
        glow={0.5}
        opacity={item.featured ? 0.4 : 0.35}
        fade={0.7}
        trigger="hover"
        radius={16}
        clickPulse
        intro
        introDelay={index * 90}
        className={cn(
          item.featured &&
            "pixel-card--featured border-l-2 border-l-[var(--accent)]",
        )}
      >
        <article className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-label font-medium text-[var(--accent)]">
                {item.index}
              </span>
              <span className="text-[var(--muted)]">{item.type}</span>
              {item.duration && (
                <span className="font-mono-label text-[var(--subtle)]">
                  · {item.duration}
                </span>
              )}
            </div>

            {item.statusBadge && (
              <span className="inline-flex items-center gap-2 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--fg)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                {item.statusBadge}
              </span>
            )}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-start">
            <div className="md:col-span-6">
              <h3
                className={cn(
                  "font-medium text-[var(--fg)]",
                  item.featured ? "text-2xl sm:text-3xl" : "text-xl",
                )}
              >
                {item.organization}
              </h3>
              <p className="mt-2 text-sm font-medium text-[var(--accent)]">
                {item.role}
                {item.domain ? ` · ${item.domain}` : ""}
              </p>
            </div>

            <div className="md:col-span-6">
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          </div>

          {item.focusAreas && item.focusAreas.length > 0 && (
            <div className="mt-6 border-t border-[var(--border)] pt-4">
              <p className="text-xs font-medium text-[var(--subtle)]">
                Key focus areas
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 font-mono-label text-xs text-[var(--fg)]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </PixelCard>
    </div>
  )
}
