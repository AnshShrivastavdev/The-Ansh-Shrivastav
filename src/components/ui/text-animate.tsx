"use client"

import { memo } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionProps,
  type Variants,
} from "motion/react"

type AnimationType = "text" | "word" | "character" | "line"
type AnimationVariant =
  | "fadeIn"
  | "blurIn"
  | "blurInUp"
  | "blurInDown"
  | "slideUp"
  | "scaleUp"

const MOTION_ELEMENTS = {
  p: motion.p,
  span: motion.span,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
} as const

type TextAnimateTag = keyof typeof MOTION_ELEMENTS

export interface TextAnimateProps extends MotionProps {
  children: string
  className?: string
  segmentClassName?: string
  delay?: number
  duration?: number
  variants?: Variants
  as?: TextAnimateTag
  by?: AnimationType
  startOnView?: boolean
  once?: boolean
  animation?: AnimationVariant
  accessible?: boolean
}

const staggerTimings: Record<AnimationType, number> = {
  text: 0.06,
  word: 0.04,
  character: 0.02,
  line: 0.06,
}

const defaultContainerVariants: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 0,
      staggerChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
}

const defaultItemAnimationVariants: Record<
  AnimationVariant,
  { container: Variants; item: Variants }
> = {
  fadeIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 12 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      },
      exit: { opacity: 0, y: 12, transition: { duration: 0.25 } },
    },
  },
  blurIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(6px)" },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
      },
      exit: {
        opacity: 0,
        filter: "blur(6px)",
        transition: { duration: 0.2 },
      },
    },
  },
  blurInUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(6px)", y: 12 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
      },
      exit: {
        opacity: 0,
        filter: "blur(6px)",
        y: 12,
        transition: { duration: 0.2 },
      },
    },
  },
  blurInDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(6px)", y: -12 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
      },
    },
  },
  slideUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: 16, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      },
      exit: { y: -16, opacity: 0, transition: { duration: 0.25 } },
    },
  },
  scaleUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 0.9, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      },
    },
  },
}

function TextAnimateBase({
  children,
  delay = 0,
  duration = 0.45,
  variants,
  className = "",
  segmentClassName = "",
  as: Component = "p",
  startOnView = true,
  once = true,
  by = "word",
  animation = "blurIn",
  accessible = true,
  ...props
}: TextAnimateProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    const PlainTag = Component
    return <PlainTag className={className}>{children}</PlainTag>
  }

  const MotionComponent = MOTION_ELEMENTS[Component]

  let segments: string[] = []
  switch (by) {
    case "word":
      segments = children.split(/(\s+)/)
      break
    case "character":
      segments = children.split("")
      break
    case "line":
      segments = children.split("\n")
      break
    case "text":
    default:
      segments = [children]
      break
  }

  const preset = defaultItemAnimationVariants[animation]
  const stepDelay =
    segments.length > 0 ? Math.min(staggerTimings[by], duration / segments.length) : 0

  const finalContainerVariants: Variants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        delayChildren: delay,
        staggerChildren: stepDelay,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.02,
        staggerDirection: -1,
      },
    },
  }

  const finalItemVariants: Variants = variants
    ? {
        hidden: variants.hidden,
        show: {
          ...variants.show,
          transition: {
            duration,
            ease: [0.22, 1, 0.36, 1],
          },
        },
        exit: variants.exit,
      }
    : preset.item

  const splitAccessible = accessible && by !== "text"

  return (
    <AnimatePresence mode="popLayout">
      <MotionComponent
        variants={finalContainerVariants}
        initial="hidden"
        whileInView={startOnView ? "show" : undefined}
        animate={startOnView ? undefined : "show"}
        exit="exit"
        className={`whitespace-pre-wrap ${className}`.trim()}
        viewport={{ once, amount: 0.2 }}
        {...props}
      >
        {splitAccessible && <span className="sr-only">{children}</span>}
        {segments.map((segment, i) => (
          <motion.span
            key={`${by}-${segment}-${i}`}
            variants={finalItemVariants}
            aria-hidden={splitAccessible ? true : undefined}
            className={`${
              by === "text"
                ? "block whitespace-normal"
                : by === "line"
                  ? "block whitespace-pre-wrap"
                  : /^\s+$/.test(segment)
                    ? "inline whitespace-pre"
                    : "inline-block whitespace-nowrap"
            } ${segmentClassName}`.trim()}
          >
            {segment}
          </motion.span>
        ))}
      </MotionComponent>
    </AnimatePresence>
  )
}

export const TextAnimate = memo(TextAnimateBase)
