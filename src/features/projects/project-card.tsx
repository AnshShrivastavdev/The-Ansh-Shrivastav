import { ArrowUpRight, Github, Images, Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PortfolioProject } from "@/types"

interface ProjectCardProps {
  project: PortfolioProject
  featured?: boolean
  onSelect: (project: PortfolioProject) => void
}

export function ProjectCard({
  project,
  featured = false,
  onSelect,
}: ProjectCardProps) {
  return (
    <article
      id={`project-${project.id}`}
      className={cn(
        "group flex h-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)]",
        featured ? "flex-col lg:grid lg:grid-cols-12" : "flex-col",
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={cn(
          "relative block overflow-hidden border-b border-[var(--border)] bg-[var(--modal-media-bg)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]",
          featured && "lg:col-span-7 lg:border-r lg:border-b-0",
        )}
        aria-label={`Open details for ${project.title}`}
      >
        <img
          src={project.imageSrc}
          alt={
            project.isPlaceholder
              ? `${project.title} preview placeholder`
              : `${project.title} preview`
          }
          width={720}
          height={480}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-95"
        />
        {project.gallery && project.gallery.length > 1 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--pill-bg)] px-2.5 py-1 font-mono-label text-xs text-[var(--fg)]">
            <Images size={14} strokeWidth={1.5} aria-hidden="true" />
            {project.gallery.length} photos
          </span>
        )}
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--pill-bg)] px-2.5 py-1 text-xs font-medium text-[var(--fg)]">
          <Maximize2 size={14} strokeWidth={1.5} aria-hidden="true" />
          Details
        </span>
      </button>

      <div
        className={cn(
          "flex flex-1 flex-col p-6",
          featured && "lg:col-span-5 lg:p-8",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
            {project.index} / 06
          </span>
          {project.statusBadge && (
            <span
              className={cn(
                "rounded-md border px-2.5 py-0.5 text-xs font-medium",
                project.statusBadge === "Live Demo"
                  ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--fg)]"
                  : "border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--muted)]",
              )}
            >
              {project.statusBadge}
            </span>
          )}
        </div>

        <p className="mt-3 text-xs font-normal text-[var(--subtle)]">
          {project.categoryLabel}
        </p>

        <h3 className="mt-2 text-2xl font-medium text-[var(--fg)]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="rounded-sm text-left transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {project.shortDescription}
        </p>

        {featured && (
          <ul className="mt-4 space-y-2 text-sm text-[var(--fg)]/88">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {project.note && (
          <p className="mt-4 border-l-2 border-[var(--accent)] pl-3 text-xs leading-relaxed text-[var(--muted)]">
            {project.note}
          </p>
        )}

        <div className="mt-5 mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-label text-xs text-[var(--muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Overview
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--accent)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Live demo
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--muted)] transition-colors duration-150 hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Github size={16} strokeWidth={1.5} aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function SecondaryProjectRow({
  project,
  onSelect,
}: Omit<ProjectCardProps, "featured">) {
  return (
    <article
      id={`project-${project.id}`}
      className="group grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/75 p-6 transition-colors duration-200 hover:border-[var(--border-strong)] md:grid-cols-12 md:items-center"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--modal-media-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:col-span-3"
        aria-label={`Open details for ${project.title}`}
      >
        <img
          src={project.imageSrc}
          alt={
            project.isPlaceholder
              ? `${project.title} preview placeholder`
              : `${project.title} preview`
          }
          width={720}
          height={480}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full object-cover transition-opacity duration-200 group-hover:opacity-95"
        />
      </button>

      <div className="md:col-span-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
            {project.index} / 06
          </span>
          <span className="text-xs text-[var(--subtle)]">
            {project.categoryLabel}
          </span>
        </div>
        <h3 className="mt-2 text-xl font-medium text-[var(--fg)]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="rounded-sm text-left transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {project.shortDescription}
        </p>
      </div>

      <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
        <div className="flex flex-wrap gap-2 md:justify-end">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-label text-xs text-[var(--muted)]"
            >
              {tech}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Overview
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
