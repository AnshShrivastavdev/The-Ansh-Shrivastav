"use client"

import * as React from "react"
import { FEATURED_PROJECTS, PROJECT_FILTER_OPTIONS } from "@/data"
import {
  ProjectCard,
  SecondaryProjectRow,
} from "@/features/projects/project-card"
import { SectionHeader } from "@/components/shared/section-header"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"
import type { PortfolioProject, ProjectCategoryTag } from "@/types"

interface ProjectsSectionProps {
  onSelectProject: (project: PortfolioProject) => void
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = React.useState<
    "All" | ProjectCategoryTag
  >("All")

  const filtered =
    activeFilter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) =>
          project.filterTags.includes(activeFilter),
        )

  const primaryProjects =
    activeFilter === "All" ? filtered.filter((p) => !p.secondary) : filtered
  const secondaryProjects =
    activeFilter === "All" ? filtered.filter((p) => p.secondary) : []

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-24 sm:py-28"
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

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {primaryProjects.map((project, idx) => {
            const isFeatured = activeFilter === "All" && idx === 0
            return (
              <Reveal
                key={project.id}
                delayMs={(idx % 2) * 60}
                className={isFeatured ? "md:col-span-2" : undefined}
              >
                <ProjectCard
                  project={project}
                  featured={isFeatured}
                  onSelect={onSelectProject}
                />
              </Reveal>
            )
          })}
        </div>

        {secondaryProjects.length > 0 && (
          <div className="mt-10 space-y-4">
            <p className="text-xs font-medium text-[var(--subtle)]">
              Additional hardware and electronics work
            </p>
            {secondaryProjects.map((project) => (
              <Reveal key={project.id} delayMs={60}>
                <SecondaryProjectRow
                  project={project}
                  onSelect={onSelectProject}
                />
              </Reveal>
            ))}
          </div>
        )}

        <p className="mt-8 text-xs text-[var(--subtle)]">
          Blueprint placeholders mark projects awaiting screenshots
        </p>
      </div>
    </section>
  )
}
