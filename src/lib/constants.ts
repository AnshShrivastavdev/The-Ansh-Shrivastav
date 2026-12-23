import type { DecryptedTextProps } from "@/components/ui/decrypted-text"

export const THEME_STORAGE_KEY = "theme"

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const SECTION_TRANSITION_TIMING = {
  enterMs: 320,
  holdMs: 120,
  exitMs: 380,
} as const

export const HEADER_THRESHOLDS = {
  revealOffsetPx: 96,
  activeSectionOffsetPx: 160,
} as const

/** Shared scramble preset for section headings so behavior stays uniform. */
export const SECTION_HEADING_DECRYPT: Omit<DecryptedTextProps, "text"> = {
  animateOn: "inViewHover",
  effect: "scramble",
  sequential: false,
  revealDirection: "start",
  speed: 65,
  maxIterations: 13,
  hoverRadius: 140,
  scrambleColor: "#f2140c",
  loop: false,
  loopDelay: 2000,
  useOriginalCharsOnly: false,
  characters: "!<>-_/[]{}=+*^?#",
  parentClassName: "cursor-default",
}
