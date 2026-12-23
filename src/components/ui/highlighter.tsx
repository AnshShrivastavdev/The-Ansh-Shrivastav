"use client"

import * as React from "react"
import { motion, useInView, useReducedMotion } from "motion/react"

export type HighlighterAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket"

export interface HighlighterProps {
  children: React.ReactNode
  action?: HighlighterAction
  color?: string
  strokeWidth?: number
  animationDuration?: number
  iterations?: number
  padding?: number
  isView?: boolean
  delay?: number
  className?: string
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Highlighter({
  children,
  action = "highlight",
  color,
  strokeWidth = 2,
  animationDuration = 600,
  iterations = 2,
  padding = 2,
  isView = true,
  delay = 0.25,
  className = "",
}: HighlighterProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const prefersReduced = useReducedMotion()
  const active = prefersReduced || !isView || inView
  const duration = Math.max(0.15, animationDuration / 1000)
  const strokeColor =
    color ?? (action === "highlight" ? "var(--highlighter-mark)" : "var(--accent)")

  const renderMark = () => {
    if (action === "highlight") {
      return (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -inset-x-[4px] -z-0"
          style={{
            transformOrigin: "left center",
          }}
          initial={prefersReduced ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.85 }}
          animate={active ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.85 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration, delay, ease: EASE }
          }
        >
          <svg
            viewBox="0 0 100 32"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
          >
            <path
              d="M1.2 6.4 C24 3.6 73 4.2 98.8 5.4 L99.4 25.8 C74 28.4 27 27.2 0.8 25.6 Z"
              fill={strokeColor}
            />
          </svg>
        </motion.span>
      )
    }

    if (action === "underline") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 12"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-[-2px] -bottom-[2px] h-[10px] w-[calc(100%+4px)] overflow-visible"
        >
          <motion.path
            d="M1 7.2 Q26 4.4 52 6.8 T99 5.2"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={active ? { pathLength: 1 } : { pathLength: 0 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration, delay, ease: EASE }
            }
          />
          {iterations > 1 && (
            <motion.path
              d="M2.5 9.6 Q34 7.6 66 9.1 T98 7.5"
              fill="none"
              stroke={strokeColor}
              strokeWidth={Math.max(1, strokeWidth * 0.7)}
              strokeLinecap="round"
              strokeOpacity={0.55}
              vectorEffect="non-scaling-stroke"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={active ? { pathLength: 1 } : { pathLength: 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: duration * 0.9, delay: delay + 0.14, ease: EASE }
              }
            />
          )}
        </svg>
      )
    }

    if (action === "strike-through" || action === "crossed-off") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <motion.path
            d={action === "crossed-off" ? "M2 16 L98 4" : "M1 10.5 Q48 8.6 99 10.2"}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={active ? { pathLength: 1 } : { pathLength: 0 }}
            transition={prefersReduced ? { duration: 0 } : { duration, delay, ease: EASE }}
          />
          {action === "crossed-off" && (
            <motion.path
              d="M2 4 L98 16"
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={active ? { pathLength: 1 } : { pathLength: 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: duration * 0.9, delay: delay + 0.12, ease: EASE }
              }
            />
          )}
        </svg>
      )
    }

    if (action === "bracket") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 32"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-[6px] -inset-y-[2px] h-[calc(100%+4px)] w-[calc(100%+12px)] overflow-visible"
        >
          <motion.path
            d="M6 2 L2 2 L2 30 L6 30"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={active ? { pathLength: 1 } : { pathLength: 0 }}
            transition={prefersReduced ? { duration: 0 } : { duration, delay, ease: EASE }}
          />
          <motion.path
            d="M94 2 L98 2 L98 30 L94 30"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={active ? { pathLength: 1 } : { pathLength: 0 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration, delay: delay + 0.08, ease: EASE }
            }
          />
        </svg>
      )
    }

    const d =
      action === "circle"
        ? "M12 4 C38 -1 84 0 96 10 C104 20 82 31 48 30 C16 30 -2 22 4 10 C7 4 16 2 28 3"
        : "M2 3 L98 2.4 L98.6 29.2 L1.6 29.8 Z"

    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 100 32"
        preserveAspectRatio="none"
        className="pointer-events-none absolute overflow-visible"
        style={{
          inset: `-${padding}px -${padding + 2}px`,
          width: `calc(100% + ${(padding + 2) * 2}px)`,
          height: `calc(100% + ${padding * 2}px)`,
        }}
      >
        <motion.path
          d={d}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={active ? { pathLength: 1 } : { pathLength: 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration, delay, ease: EASE }}
        />
      </svg>
    )
  }

  return (
    <span
      ref={ref}
      className={`relative inline-block whitespace-nowrap align-baseline ${className}`.trim()}
    >
      {renderMark()}
      <span className="relative z-10">{children}</span>
    </span>
  )
}

export default Highlighter
