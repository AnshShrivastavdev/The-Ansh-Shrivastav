"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { SECTION_META } from "@/data"
import { EASE_OUT, SECTION_TRANSITION_TIMING } from "@/lib/constants"
import type { SectionMeta } from "@/types"

export type PageTransitionEffect =
  | "slide"
  | "wipe"
  | "iris"
  | "bands"
  | "fade"

export interface SectionTransitionProps {
  effect?: PageTransitionEffect
  sections?: SectionMeta[]
  /** Offset in px below the fixed header when landing on a non-hero section. */
  headerOffset?: number
  onSectionChange?: (id: string) => void
  /** Optional imperative handle so non-anchor controls (e.g. RubberSegment) trigger the same curtain transition. */
  navigateRef?: React.MutableRefObject<((id: string) => void) | null>
}

type TransitionState = {
  phase: "entering" | "leaving"
  direction: "forward" | "back"
  target: SectionMeta
  effect: PageTransitionEffect
  key: number
}

const EASE = EASE_OUT
const ENTER_MS = SECTION_TRANSITION_TIMING.enterMs
const HOLD_MS = SECTION_TRANSITION_TIMING.holdMs
const EXIT_MS = SECTION_TRANSITION_TIMING.exitMs

function getSectionIndex(sections: SectionMeta[], id: string) {
  return sections.findIndex((s) => s.id === id)
}

function getCurrentSectionId(sections: SectionMeta[]) {
  let current = sections[0]?.id ?? "home"
  for (const section of sections) {
    const el = document.getElementById(section.id)
    if (!el) continue
    const rect = el.getBoundingClientRect()
    if (rect.top <= 160) current = section.id
  }
  return current
}

export function SectionTransition({
  effect = "slide",
  sections = SECTION_META,
  headerOffset = 0,
  onSectionChange,
  navigateRef,
}: SectionTransitionProps) {
  const prefersReduced = useReducedMotion()
  const [transition, setTransition] = React.useState<TransitionState | null>(null)
  const busyRef = React.useRef(false)
  const counterRef = React.useRef(0)
  const timersRef = React.useRef<number[]>([])

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }

  React.useEffect(() => {
    return () => {
      clearTimers()
      busyRef.current = false
    }
  }, [])

  React.useEffect(() => {
    const sectionMap = new Map(sections.map((s) => [s.id, s]))

    const navigateTo = (id: string) => {
      const meta = sectionMap.get(id)
      if (!meta) return

      const destination = document.getElementById(id)
      if (!destination) return

      if (busyRef.current) return

      const rawHref = `#${id}`
      const targetTop =
        id === "home"
          ? 0
          : Math.max(
              0,
              destination.getBoundingClientRect().top +
                window.scrollY -
                headerOffset,
            )

      // Skip curtain if already aligned on the target section
      if (Math.abs(window.scrollY - targetTop) < 32) {
        window.history.pushState(null, "", rawHref)
        onSectionChange?.(id)
        return
      }

      // Instant jump for users who prefer reduced motion
      if (prefersReduced) {
        window.scrollTo({ top: targetTop, behavior: "auto" })
        window.history.pushState(null, "", rawHref)
        onSectionChange?.(id)
        return
      }

      const currentId = getCurrentSectionId(sections)
      const currentIndex = getSectionIndex(sections, currentId)
      const nextIndex = getSectionIndex(sections, id)
      const direction: "forward" | "back" =
        nextIndex >= currentIndex ? "forward" : "back"

      busyRef.current = true
      counterRef.current += 1
      const key = counterRef.current

      setTransition({
        phase: "entering",
        direction,
        target: meta,
        effect,
        key,
      })

      clearTimers()

      const t1 = window.setTimeout(() => {
        window.scrollTo({
          top: targetTop,
          behavior: "instant" as ScrollBehavior,
        })
        window.history.pushState(null, "", rawHref)
        onSectionChange?.(id)
      }, ENTER_MS)

      const t2 = window.setTimeout(() => {
        setTransition((prev) =>
          prev && prev.key === key ? { ...prev, phase: "leaving" } : prev,
        )
      }, ENTER_MS + HOLD_MS)

      const t3 = window.setTimeout(() => {
        setTransition((prev) => (prev && prev.key === key ? null : prev))
        busyRef.current = false
      }, ENTER_MS + HOLD_MS + EXIT_MS)

      timersRef.current = [t1, t2, t3]
    }

    if (navigateRef) {
      navigateRef.current = navigateTo
    }

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const targetEl = event.target
      if (!(targetEl instanceof Element)) return
      const anchor = targetEl.closest("a[href^='#']")
      if (!(anchor instanceof HTMLAnchorElement)) return

      const rawHref = anchor.getAttribute("href")
      if (!rawHref || rawHref === "#") return
      const id = rawHref.slice(1)
      if (!sectionMap.has(id)) return

      event.preventDefault()
      navigateTo(id)
    }

    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("click", onClick)
      if (navigateRef) navigateRef.current = null
    }
  }, [effect, headerOffset, navigateRef, onSectionChange, prefersReduced, sections])

  const renderPanel = (state: TransitionState) => {
    const forward = state.direction === "forward"
    const entering = state.phase === "entering"

    const caption = (
      <motion.div
        initial={{ opacity: 0, y: forward ? 14 : -14 }}
        animate={
          entering
            ? { opacity: 1, y: 0, transition: { duration: 0.22, delay: 0.08, ease: EASE } }
            : { opacity: 0, y: forward ? -10 : 10, transition: { duration: 0.16, ease: EASE } }
        }
        className="flex flex-col items-center gap-2 px-6 text-center"
      >
        <span className="font-mono-label text-xs font-medium text-[var(--accent)]">
          {state.target.index}
        </span>
        <span className="font-display text-5xl leading-none text-[var(--fg)] uppercase sm:text-7xl">
          {state.target.label}
        </span>
      </motion.div>
    )

    if (state.effect === "iris") {
      return (
        <motion.div
          key={state.key}
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          animate={
            entering
              ? { clipPath: "circle(110% at 50% 50%)", transition: { duration: ENTER_MS / 1000, ease: EASE } }
              : { clipPath: "circle(0% at 50% 50%)", transition: { duration: EXIT_MS / 1000, ease: EASE } }
          }
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--bg)] pointer-events-none"
          aria-hidden="true"
        >
          {caption}
        </motion.div>
      )
    }

    if (state.effect === "wipe") {
      return (
        <motion.div
          key={state.key}
          initial={{
            clipPath: forward
              ? "inset(100% 0% 0% 0%)"
              : "inset(0% 0% 100% 0%)",
          }}
          animate={
            entering
              ? {
                  clipPath: "inset(0% 0% 0% 0%)",
                  transition: { duration: ENTER_MS / 1000, ease: EASE },
                }
              : {
                  clipPath: forward
                    ? "inset(0% 0% 100% 0%)"
                    : "inset(100% 0% 0% 0%)",
                  transition: { duration: EXIT_MS / 1000, ease: EASE },
                }
          }
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--bg)] pointer-events-none"
          aria-hidden="true"
        >
          <span
            className={`absolute inset-x-0 h-[2px] bg-[var(--accent)] ${
              forward ? "top-0" : "bottom-0"
            }`}
          />
          {caption}
        </motion.div>
      )
    }

    if (state.effect === "fade") {
      return (
        <motion.div
          key={state.key}
          initial={{ opacity: 0 }}
          animate={
            entering
              ? { opacity: 1, transition: { duration: ENTER_MS / 1000, ease: EASE } }
              : { opacity: 0, transition: { duration: EXIT_MS / 1000, ease: EASE } }
          }
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--bg)] pointer-events-none"
          aria-hidden="true"
        >
          {caption}
        </motion.div>
      )
    }

    if (state.effect === "bands") {
      const bandCount = 5
      return (
        <div
          key={state.key}
          className="fixed inset-0 z-[70] grid grid-cols-5 pointer-events-none"
          aria-hidden="true"
        >
          {Array.from({ length: bandCount }).map((_, idx) => {
            const delay = entering ? idx * 0.035 : (bandCount - 1 - idx) * 0.03
            return (
              <motion.div
                key={idx}
                initial={{ scaleY: 0 }}
                animate={
                  entering
                    ? {
                        scaleY: 1,
                        transition: {
                          duration: ENTER_MS / 1000 - 0.06,
                          delay,
                          ease: EASE,
                        },
                      }
                    : {
                        scaleY: 0,
                        transition: {
                          duration: EXIT_MS / 1000 - 0.06,
                          delay,
                          ease: EASE,
                        },
                      }
                }
                style={{
                  transformOrigin: entering
                    ? forward
                      ? "bottom"
                      : "top"
                    : forward
                      ? "top"
                      : "bottom",
                }}
                className="h-full w-full border-r border-[var(--border)] bg-[var(--bg)] last:border-r-0"
              />
            )
          })}
          <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
            {caption}
          </div>
        </div>
      )
    }

    // Default: directional "slide" curtain with crisp signature red leading edge
    return (
      <motion.div
        key={state.key}
        initial={{ y: forward ? "100%" : "-100%" }}
        animate={
          entering
            ? {
                y: "0%",
                transition: { duration: ENTER_MS / 1000, ease: EASE },
              }
            : {
                y: forward ? "-100%" : "100%",
                transition: { duration: EXIT_MS / 1000, ease: EASE },
              }
        }
        className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--bg)] pointer-events-none"
        aria-hidden="true"
      >
        <span
          className={`absolute inset-x-0 h-[2px] bg-[var(--accent)] ${
            forward ? "top-0" : "bottom-0"
          }`}
        />
        <span
          className={`absolute inset-x-0 h-[2px] bg-[var(--accent)] ${
            forward ? "bottom-0" : "top-0"
          }`}
        />
        {caption}
      </motion.div>
    )
  }

  return (
    <AnimatePresence>
      {transition ? renderPanel(transition) : null}
    </AnimatePresence>
  )
}
