"use client"

import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"
import { cn, toDuration, toLength } from "@/lib/utils"

type CssVarStyle = React.CSSProperties & Record<`--${string}`, string>

type BaseLiquidProps = {
  /** Delay (seconds or CSS duration) before the bottom ribbon floods upward. */
  delay?: number | string
  /** Starting ribbon height (px or CSS length) along the bottom edge. */
  fillHeight?: number | string
  /** Scale applied while pressed. */
  tapScale?: number | string
  className?: string
  children: React.ReactNode
}

export type LiquidButtonProps = BaseLiquidProps &
  (
    | ({ href: string } & Omit<HTMLMotionProps<"a">, keyof BaseLiquidProps | "href">)
    | ({ href?: undefined } & Omit<HTMLMotionProps<"button">, keyof BaseLiquidProps>)
  )

const BASE_CLASSES =
  "liquid-btn inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"

export function LiquidButton({
  delay = 0.3,
  fillHeight = 3,
  tapScale = 0.97,
  className = "",
  style,
  children,
  ...rest
}: LiquidButtonProps) {
  const prefersReduced = useReducedMotion()
  const parsedTap = Number(tapScale)
  const resolvedTap = Number.isFinite(parsedTap) ? parsedTap : 0.97

  const cssVars: CssVarStyle = {
    ...(style as CssVarStyle | undefined),
    "--liquid-button-delay": toDuration(delay),
    "--liquid-button-fill-height": toLength(fillHeight),
  }

  const classes = cn(BASE_CLASSES, className)
  const tapMotion = prefersReduced ? undefined : { scale: resolvedTap }
  const tapTransition = { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.6 }

  if ("href" in rest && typeof rest.href === "string") {
    const anchorProps = rest as Omit<HTMLMotionProps<"a">, keyof BaseLiquidProps>
    return (
      <motion.a
        {...anchorProps}
        style={cssVars}
        className={classes}
        whileTap={tapMotion}
        transition={tapTransition}
      >
        <span className="relative z-10">{children}</span>
      </motion.a>
    )
  }

  const buttonProps = rest as Omit<HTMLMotionProps<"button">, keyof BaseLiquidProps>
  return (
    <motion.button
      type={buttonProps.type ?? "button"}
      {...buttonProps}
      style={cssVars}
      className={classes}
      whileTap={tapMotion}
      transition={tapTransition}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
