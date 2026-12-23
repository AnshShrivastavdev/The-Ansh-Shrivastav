"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS, SITE_PROFILE } from "@/data"
import { LiquidButton } from "@/components/ui/liquid-button"
import { AnimatedThemeToggler } from "@/components/navigation/animated-theme-toggler"
import {
  RubberSegment,
  type RubberSegmentItem,
} from "@/components/navigation/rubber-segment"
import { cn } from "@/lib/utils"
import type { ThemeMode } from "@/types"

const NAV_ITEMS: RubberSegmentItem[] = NAV_LINKS.map((link) => ({
  value: link.href.slice(1),
  label: link.label,
}))

interface SiteHeaderProps {
  visible: boolean
  activeSection?: string
  theme?: ThemeMode
  onNavigate?: (sectionId: string) => void
}

export function SiteHeader({
  visible,
  activeSection = "home",
  theme = "dark",
  onNavigate,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [pendingNav, setPendingNav] = React.useState<string | null>(null)
  const progressBarRef = React.useRef<HTMLDivElement | null>(null)
  const navTimerRef = React.useRef<number>(0)
  const pendingTimerRef = React.useRef<number>(0)

  // Keep the preceding slot highlighted while viewing sections absent from the top bar (e.g. education)
  const mappedSection =
    activeSection === "education" ? "experience" : activeSection
  const activeNavValue = pendingNav ?? mappedSection

  React.useEffect(() => {
    if (pendingNav && mappedSection === pendingNav) {
      window.clearTimeout(pendingTimerRef.current)
      setPendingNav(null)
    }
  }, [mappedSection, pendingNav])

  React.useEffect(() => {
    return () => {
      window.clearTimeout(navTimerRef.current)
      window.clearTimeout(pendingTimerRef.current)
    }
  }, [])

  const handleSegmentChange = React.useCallback(
    (sectionId: string) => {
      setPendingNav(sectionId)
      window.clearTimeout(pendingTimerRef.current)
      pendingTimerRef.current = window.setTimeout(() => {
        setPendingNav(null)
      }, 1050)
      if (!onNavigate) return
      window.clearTimeout(navTimerRef.current)
      // Allow the rubber thumb to stretch and settle before the transition curtain enters
      navTimerRef.current = window.setTimeout(() => {
        onNavigate(sectionId)
      }, 240)
    },
    [onNavigate],
  )

  React.useEffect(() => {
    let rafId = 0
    const update = () => {
      rafId = 0
      const bar = progressBarRef.current
      if (!bar) return
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`
    }
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  React.useEffect(() => {
    if (!visible) setMenuOpen(false)
  }, [visible])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none",
      )}
    >
      <div className="relative border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8">
          <a
            href="#home"
            className="flex items-center gap-2 rounded-md text-sm font-medium tracking-tight text-[var(--fg)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          >
            <span
              className="inline-block h-2 w-2 rounded-[2px] bg-[var(--accent)]"
              aria-hidden="true"
            />
            {SITE_PROFILE.name}
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <RubberSegment
              items={NAV_ITEMS}
              value={activeNavValue}
              onChange={handleSegmentChange}
              trackColor={theme === "dark" ? "#141414" : "#e6e0d6"}
              thumbColor="#bc1414"
              textColor={theme === "dark" ? "#fafafa" : "#14151a"}
              activeTextColor="#f7f3ee"
              size="md"
              radius={13}
              inset={4}
              equalSlots={false}
              stretch={100}
              squash={3}
              speed={1}
              glide={75}
              draggable
              aria-label="Section jump links"
            />
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <AnimatedThemeToggler />
            <LiquidButton
              href="#contact"
              delay={0.3}
              fillHeight={3}
              tapScale={0.97}
            >
              Let&apos;s connect
            </LiquidButton>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <AnimatedThemeToggler className="h-10 w-10" />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X size={18} strokeWidth={1.5} />
              ) : (
                <Menu size={18} strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        <div
          ref={progressBarRef}
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[var(--accent)]"
          style={{ transform: "scaleX(0)" }}
          aria-hidden="true"
        />
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-[var(--border)] bg-[var(--bg)] px-6 py-2 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[var(--border)]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
