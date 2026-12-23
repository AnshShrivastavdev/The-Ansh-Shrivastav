"use client"

import * as React from "react"
import { FEATURED_PROJECTS, PROJECT_FILTER_OPTIONS } from "@/data"
import { SectionHeader } from "@/components/shared/section-header"
import {
  FlowingMenu,
  type FlowingMenuItem,
} from "@/components/ui/flowing-menu"
import { cn } from "@/lib/utils"
import type { PortfolioProject, ProjectCategoryTag, ThemeMode } from "@/types"

interface ProjectsSectionProps {
  theme?: ThemeMode
  onSelectProject: (project: PortfolioProject) => void
}

export function ProjectsSection({
  theme = "dark",
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = React.useState<
    "All" | ProjectCategoryTag
  >("All")

  const filtered = React.useMemo(
    () =>
      activeFilter === "All"
        ? FEATURED_PROJECTS
        : FEATURED_PROJECTS.filter((project) =>
            project.filterTags.includes(activeFilter),
          ),
    [activeFilter],
  )

  const menuItems = React.useMemo<FlowingMenuItem[]>(
    () =>
      filtered.map((project) => ({
        text: project.title,
        image: project.imageSrc,
        marquee: project.statusBadge
          ? `${project.title} · ${project.statusBadge}`
          : project.title,
        meta: project.statusBadge ?? project.filterTags.join(" · "),
      })),
    [filtered],
  )

  const handleItemClick = React.useCallback(
    (_item: FlowingMenuItem, index: number) => {
      const match = filtered[index]
      if (match) onSelectProject(match)
    },
    [filtered, onSelectProject],
  )

  const isDark = theme === "dark"
  const menuHeight = Math.max(240, filtered.length * 108)

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="03 / Featured projects"
          title={"Web Apps, AI Systems\n& Engineering Builds"}
          aside={
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by discipline"
            >
              {PROJECT_FILTER_OPTIONS.map((option) => {
                const active = activeFilter === option
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(option)}
                    className={cn(
                      "h-9 rounded-lg border px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      active
                        ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                        : "border-[var(--border)] bg-transparent text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]",
                    )}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          }
        />

        <div
          className="relative mt-6 w-full sm:mt-10"
          style={{ height: `${menuHeight}px` }}
        >
          <FlowingMenu
            key={activeFilter}
            items={menuItems}
            speed={60}
            direction="alternate"
            stretch={0.6}
            magnet={0.25}
            followCursor={0.4}
            align="left"
            showIndex
            showArrow
            dimInactive
            imageShape="rounded"
            intro={activeFilter === "All"}
            textColor={isDark ? "#f7f3ee" : "#14151a"}
            bgColor={isDark ? "#000000" : "#f7f3ee"}
            marqueeBgColor="#cf1109"
            marqueeTextColor="#f7f3ee"
            borderColor={
              isDark ? "rgba(247, 243, 238, 0.12)" : "rgba(20, 21, 26, 0.14)"
            }
            onItemClick={handleItemClick}
            ariaLabel="Featured projects"
          />
        </div>

        <p className="mt-6 text-xs text-[var(--subtle)]">
          Hover a row to preview · click any project for screenshots, stack, and links
        </p>
      </div>
    </section>
  )
}
