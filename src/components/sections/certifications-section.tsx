"use client"

import * as React from "react"
import { ArrowUpRight, Award } from "lucide-react"
import { CERTIFICATION_ITEMS } from "@/data"
import { SectionHeader } from "@/components/shared/section-header"
import { Reveal } from "@/components/shared/reveal"
import { Folder, type FolderItem } from "@/components/ui/folder"
import { cn } from "@/lib/utils"
import type { ThemeMode } from "@/types"

interface CertificationsSectionProps {
  theme?: ThemeMode
}

export function CertificationsSection({
  theme = "dark",
}: CertificationsSectionProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [folderOpen, setFolderOpen] = React.useState(false)
  const [folderSize, setFolderSize] = React.useState(1.1)

  // Scale folder down on compact phones so 4 fanned pages stay inside the viewport
  React.useEffect(() => {
    const syncSize = () => {
      const w = window.innerWidth
      setFolderSize(w < 480 ? 0.66 : w < 768 ? 0.88 : 1.1)
    }
    syncSize()
    window.addEventListener("resize", syncSize, { passive: true })
    return () => window.removeEventListener("resize", syncSize)
  }, [])

  const folderItems = React.useMemo<FolderItem[]>(
    () =>
      CERTIFICATION_ITEMS.map((cert) => ({
        content: (
          <div className="flex h-full flex-col justify-between p-3 text-[#14151a]">
            <div>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono-label text-[9px] font-semibold text-[#bc1414]">
                  {cert.index}
                </span>
                <Award
                  size={11}
                  strokeWidth={2}
                  className="shrink-0 text-[#bc1414]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-[9px] font-medium leading-tight text-[#525252]">
                {cert.issuer}
              </p>
              <p className="mt-1 text-[10px] font-semibold leading-snug text-[#14151a]">
                {cert.title}
              </p>
            </div>
            <div className="border-t border-[#14151a]/12 pt-1.5">
              <span className="inline-block rounded bg-[#bc1414]/10 px-1.5 py-0.5 text-[8px] font-semibold text-[#991b1b]">
                {cert.badge}
              </span>
            </div>
          </div>
        ),
      })),
    [],
  )

  const handleFolderItemClick = React.useCallback(
    (_item: FolderItem, index: number) => {
      setSelectedIndex(index)
    },
    [],
  )

  return (
    <section
      id="certifications"
      className="relative overflow-x-clip border-t border-[var(--border)] bg-[var(--bg-alt)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="06 / Certifications"
          title={"Certifications &\nVerified Learning"}
          description="Selected coursework, industry simulations, and cloud learning credentials"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-6" delayMs={60}>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 pt-36 pb-16 sm:pt-44 sm:pb-20">
              <Folder
                label="certifications"
                items={folderItems}
                mode="flap"
                variant="matte"
                color="#bc1414"
                paperColor="#f7f3ee"
                tabPosition="right"
                layout="spread"
                size={folderSize}
                tilt={1.15}
                theme={theme}
                open={folderOpen}
                onOpenChange={setFolderOpen}
                onItemClick={handleFolderItemClick}
                draggable
                zoomOnClick
                peek
                intro
                closeOnOutsideClick
              />
              <p className="mt-10 text-center font-mono-label text-xs text-[var(--subtle)]">
                {folderOpen
                  ? "Click a certificate to zoom · drag out or press Esc to close"
                  : "Click folder to open certifications"}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={120}>
            <div className="space-y-3">
              {CERTIFICATION_ITEMS.map((cert, idx) => {
                const active = idx === selectedIndex
                return (
                  <div
                    key={cert.index}
                    onClick={() => {
                      setSelectedIndex(idx)
                      setFolderOpen(true)
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") return
                      event.preventDefault()
                      setSelectedIndex(idx)
                      setFolderOpen(true)
                    }}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      active
                        ? "border-[var(--accent)]/50 border-l-2 border-l-[var(--accent)] bg-[var(--surface-elevated)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
                        {cert.index} / {cert.issuer}
                      </span>
                      <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
                        {cert.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-medium text-[var(--fg)]">
                      {cert.title}
                    </h3>

                    <ul className="mt-3 space-y-1.5 text-sm text-[var(--muted)]">
                      {cert.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                            aria-hidden="true"
                          />
                          <span>{detail.replace(/\.$/, "")}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 border-t border-[var(--border)] pt-3">
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          View credential
                          <ArrowUpRight
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="font-mono-label text-xs text-[var(--subtle)]">
                          Credential link pending
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
