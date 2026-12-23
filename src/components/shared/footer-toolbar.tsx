"use client"

import * as React from "react"
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react"
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react"
import { CONTACT_INFO } from "@/data"
import { useOutsideDismiss } from "@/hooks/use-outside-dismiss"
import { cn } from "@/lib/utils"

type ToolbarId = "github" | "linkedin" | "email"

const SPRING_TRANSITION = {
  type: "spring" as const,
  bounce: 0.1,
  duration: 0.25,
}

export function FooterToolbar() {
  const [active, setActive] = React.useState<ToolbarId | null>(null)
  const [copiedEmail, setCopiedEmail] = React.useState(false)
  const [contentHeight, setContentHeight] = React.useState(0)
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()
  const isOpen = active !== null

  const dismiss = React.useCallback(() => setActive(null), [])
  useOutsideDismiss(containerRef, isOpen, dismiss)

  React.useEffect(() => {
    const el = contentRef.current
    if (!el || !isOpen) return
    const update = () => setContentHeight(el.getBoundingClientRect().height)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [isOpen, active])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  const items: Array<{
    id: ToolbarId
    label: string
    icon: React.ReactNode
    content: React.ReactNode
  }> = [
    {
      id: "github",
      label: "GitHub",
      icon: <Github size={16} strokeWidth={1.6} aria-hidden="true" />,
      content: (
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
              GitHub
            </span>
            <p className="truncate text-sm font-medium text-[var(--fg)]">
              {CONTACT_INFO.githubHandle}
            </p>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Source code for full-stack, AI/ML, and engineering projects.
            </p>
          </div>
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-xs font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--accent)]/60 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:scale-[0.98]"
          >
            Open GitHub
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      ),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: <Linkedin size={16} strokeWidth={1.6} aria-hidden="true" />,
      content: (
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
              LinkedIn
            </span>
            <p className="truncate text-sm font-medium text-[var(--fg)]">
              {CONTACT_INFO.name}
            </p>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Connect for internships, collaborations, and updates.
            </p>
          </div>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-xs font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--accent)]/60 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:scale-[0.98]"
          >
            Open LinkedIn
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      ),
    },
    {
      id: "email",
      label: "Email",
      icon: <Mail size={16} strokeWidth={1.6} aria-hidden="true" />,
      content: (
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
              Email
            </span>
            <p className="break-all text-sm font-medium text-[var(--fg)]">
              {CONTACT_INFO.email}
            </p>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Reach out directly via mail or copy the address.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-xs font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--accent)]/60 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:scale-[0.98]"
            >
              Send email
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copiedEmail ? "Email copied" : "Copy email address"}
              className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-[var(--border)] px-2.5 text-xs font-medium text-[var(--muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:scale-[0.98]"
            >
              {copiedEmail ? (
                <>
                  <Check size={13} strokeWidth={1.7} aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      ),
    },
  ]

  const activeItem = items.find((item) => item.id === active)

  return (
    <MotionConfig
      transition={prefersReduced ? { duration: 0 } : SPRING_TRANSITION}
    >
      <div ref={containerRef} className="relative inline-flex">
        <AnimatePresence initial={false}>
          {isOpen && activeItem && (
            <motion.div
              key="panel"
              role="region"
              aria-label={`${activeItem.label} details`}
              id={`footer-toolbar-panel-${activeItem.id}`}
              initial={
                prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6, height: 0 }
              }
              animate={{
                opacity: 1,
                y: 0,
                height: contentHeight || "auto",
              }}
              exit={
                prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, height: 0 }
              }
              className="absolute bottom-full left-0 z-30 mb-2 w-[min(280px,calc(100vw-3rem))] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] sm:right-0 sm:left-auto"
            >
              <div ref={contentRef} className="p-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeItem.id}
                    initial={
                      prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }
                    }
                    transition={
                      prefersReduced ? { duration: 0 } : { duration: 0.16 }
                    }
                  >
                    {activeItem.content}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          role="toolbar"
          aria-label="Social links and contact actions"
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1"
        >
          {items.map((item) => {
            const isSelected = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-expanded={isSelected}
                aria-controls={
                  isSelected ? `footer-toolbar-panel-${item.id}` : undefined
                }
                onClick={() =>
                  setActive((curr) => (curr === item.id ? null : item.id))
                }
                className={cn(
                  "relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:scale-[0.97]",
                  isSelected
                    ? "bg-[var(--surface-elevated)] text-[var(--accent)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--fg)]",
                )}
              >
                {item.icon}
              </button>
            )
          })}
        </div>
      </div>
    </MotionConfig>
  )
}
