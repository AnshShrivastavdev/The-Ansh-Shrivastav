"use client"

import * as React from "react"
import { ArrowUpRight, Github, Info, X } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PortfolioProject } from "@/types"

interface ProjectModalProps {
  project: PortfolioProject | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = React.useState(0)

  React.useEffect(() => {
    setActiveIndex(0)
  }, [project?.id])

  React.useEffect(() => {
    if (!project) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const mediaItems =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [
          {
            src: project.imageSrc,
            alt: project.isPlaceholder
              ? `${project.title} preview placeholder`
              : `${project.title} preview`,
            caption: "",
          },
        ]
  const currentMedia = mediaItems[Math.min(activeIndex, mediaItems.length - 1)]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 px-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
              Project {project.index}
            </span>
            {project.statusBadge && (
              <span className="rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 text-xs font-medium text-[var(--muted)]">
                {project.statusBadge}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-label="Close project details"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6">
          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--modal-media-bg)]">
            <img
              src={currentMedia.src}
              alt={currentMedia.alt}
              className="aspect-[3/2] w-full object-contain"
            />
          </div>

          {currentMedia.caption && (
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {currentMedia.caption}
            </p>
          )}

          {mediaItems.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {mediaItems.map((media, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={media.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View image ${idx + 1}: ${media.alt}`}
                    aria-pressed={isActive}
                    className={cn(
                      "overflow-hidden rounded-lg border bg-[var(--modal-media-bg)] transition-[border-color,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      isActive
                        ? "border-[var(--accent)] opacity-100"
                        : "border-[var(--border)] opacity-65 hover:border-[var(--border-strong)] hover:opacity-100",
                    )}
                  >
                    <img
                      src={media.src}
                      alt=""
                      className="h-16 w-24 object-cover"
                    />
                  </button>
                )
              })}
            </div>
          )}

          {project.isPlaceholder && (
            <p className="mt-3 font-mono-label text-xs text-[var(--subtle)]">
              Placeholder visual — replace with an actual screenshot at{" "}
              <code className="text-[var(--muted)]">
                public{project.placeholderPathHint}
              </code>{" "}
              and update{" "}
              <code className="text-[var(--muted)]">src/data/projects.ts</code>
            </p>
          )}

          <div className="mt-6">
            <p className="text-xs font-normal text-[var(--subtle)]">
              {project.categoryLabel}
            </p>
            <h3
              id="project-modal-title"
              className="font-display mt-2 text-4xl leading-none tracking-tight text-[var(--fg)] uppercase sm:text-5xl"
            >
              {project.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              {project.shortDescription}
            </p>
          </div>

          {project.note && (
            <div className="mt-6 flex items-start gap-3 rounded-lg border border-[var(--border-strong)] border-l-2 border-l-[var(--accent)] bg-[var(--surface-elevated)] px-4 py-3 text-sm text-[var(--fg)]">
              <Info
                size={16}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <p className="leading-relaxed text-[var(--muted)]">{project.note}</p>
            </div>
          )}

          <div className="mt-6 border-t border-[var(--border)] pt-6">
            <h4 className="text-xs font-medium text-[var(--subtle)]">
              Key contributions and notes
            </h4>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--fg)]/90"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-6">
            <h4 className="text-xs font-medium text-[var(--subtle)]">
              Technologies and focus
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono-label text-xs text-[var(--fg)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--fg)] px-5 text-sm font-medium text-[var(--bg)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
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
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--fg)]/40 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Github size={16} strokeWidth={1.5} aria-hidden="true" />
                  Source code
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
