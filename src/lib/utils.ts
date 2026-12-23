export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ")
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function toDuration(value: number | string): string {
  if (typeof value === "number") return `${value}s`
  const trimmed = value.trim()
  return /^-?\d*\.?\d+$/.test(trimmed) ? `${trimmed}s` : trimmed
}

export function toLength(value: number | string): string {
  if (typeof value === "number") return `${value}px`
  const trimmed = value.trim()
  return /^-?\d*\.?\d+$/.test(trimmed) ? `${trimmed}px` : trimmed
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false)
  )
}
