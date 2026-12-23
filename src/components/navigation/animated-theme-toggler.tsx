"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { applyTheme, useTheme } from "@/hooks/use-theme"
import { cn, prefersReducedMotion } from "@/lib/utils"
import type { ThemeMode } from "@/types"

export interface AnimatedThemeTogglerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Duration of the circular View Transition reveal in milliseconds. */
  duration?: number
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> }
}

export function AnimatedThemeToggler({
  className,
  duration = 400,
  onClick,
  ...props
}: AnimatedThemeTogglerProps) {
  const theme = useTheme()
  const isDark = theme === "dark"
  const buttonRef = React.useRef<HTMLButtonElement | null>(null)

  const toggleTheme = async (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return

    const nextTheme: ThemeMode = isDark ? "light" : "dark"
    const docWithVT = document as ViewTransitionDocument

    if (
      prefersReducedMotion() ||
      !buttonRef.current ||
      typeof docWithVT.startViewTransition !== "function"
    ) {
      applyTheme(nextTheme)
      return
    }

    const { top, left, width, height } =
      buttonRef.current.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    const transition = docWithVT.startViewTransition(() => {
      flushSync(() => applyTheme(nextTheme))
    })

    try {
      await transition.ready
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      )
    } catch {
      // Transition skipped or aborted; theme class is already updated
    }
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] transition-colors duration-150 hover:border-[var(--accent)]/60 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]",
        className,
      )}
      {...props}
    >
      {isDark ? (
        <Sun size={16} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon size={16} strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  )
}
