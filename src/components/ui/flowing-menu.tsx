"use client"

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react"
import { ArrowUpRight } from "lucide-react"
import { useIsomorphicLayoutEffect } from "@/hooks/use-isomorphic-layout-effect"
import { clamp, cn, prefersReducedMotion } from "@/lib/utils"

import "@/styles/components/flowing-menu.css"

export type FlowingMenuDirection = "left" | "right" | "alternate"
export type FlowingMenuImageShape = "pill" | "rounded" | "circle"

export interface FlowingMenuItem {
  text: string
  link?: string
  image?: string
  marquee?: string
  meta?: string
}

export interface FlowingMenuProps {
  items: FlowingMenuItem[]
  speed?: number
  direction?: FlowingMenuDirection
  followCursor?: number
  duration?: number
  stretch?: number
  magnet?: number
  bandInset?: number
  bandRadius?: number
  carryContent?: boolean
  textColor?: string
  bgColor?: string
  marqueeBgColor?: string
  marqueeTextColor?: string
  borderColor?: string
  dividers?: boolean
  dimInactive?: boolean
  align?: "center" | "left"
  showIndex?: boolean
  showArrow?: boolean
  imageShape?: FlowingMenuImageShape
  intro?: boolean
  activeIndex?: number
  onItemClick?: (
    item: FlowingMenuItem,
    index: number,
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => void
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

type CssVarStyle = CSSProperties & Record<`--${string}`, string>

interface RowRef {
  item: HTMLLIElement | null
  band: HTMLDivElement | null
  track: HTMLDivElement | null
}

interface RowMetric {
  top: number
  height: number
}

interface MarqueeState {
  x: number
  part: number
  spin: number
  covered: boolean
}

const EASE = "cubic-bezier(0.2, 0.9, 0.2, 1)"

export function FlowingMenu({
  items = [],
  speed = 60,
  direction = "left",
  followCursor = 0.4,
  duration = 0.5,
  stretch = 0.6,
  magnet = 0.25,
  bandInset = 0,
  bandRadius = 0,
  carryContent = false,
  textColor = "#f7f3ee",
  bgColor = "#000000",
  marqueeBgColor = "#cf1109",
  marqueeTextColor = "#f7f3ee",
  borderColor = "rgba(247, 243, 238, 0.12)",
  dividers = true,
  dimInactive = false,
  align = "center",
  showIndex = false,
  showArrow = false,
  imageShape = "pill",
  intro = true,
  activeIndex,
  onItemClick,
  ariaLabel = "Menu",
  className,
  style,
}: FlowingMenuProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const listRef = useRef<HTMLUListElement | null>(null)
  const rows = useRef<RowRef[]>([])
  const marquees = useRef<MarqueeState[]>([])
  const metrics = useRef<Array<RowMetric | null>>([])
  const band = useRef({
    top: 0,
    bottom: 0,
    vTop: 0,
    vBottom: 0,
    toTop: 0,
    toBottom: 0,
    lead: 1,
    shown: false,
    index: -1,
    rest: 0,
  })
  const cursor = useRef<{ x: number; y: number | null; t: number; vx: number }>({
    x: 0,
    y: null,
    t: 0,
    vx: 0,
  })
  const engine = useRef<{
    raf: number
    last: number
    timers: number[]
    touched: boolean
  }>({ raf: 0, last: 0, timers: [], touched: false })
  const [copies, setCopies] = useState<number[]>([])
  const floatRef = useRef<HTMLDivElement | null>(null)
  const layerRefs = useRef<Array<HTMLDivElement | null>>([])
  const layerTracks = useRef<Array<HTMLDivElement | null>>([])
  const roll = useRef({
    current: 0,
    p: 1,
    dir: 1,
    slots: [-1, -1] as [number, number],
    fromOpacity: 0,
    fromOffset: 0,
  })
  const [slots, setSlots] = useState<[number, number]>([-1, -1])

  const settingsRef = useRef({
    speed: Math.max(0, speed),
    direction,
    followCursor: clamp(followCursor, 0, 1),
    duration: Math.max(0.1, duration),
    stretch: clamp(stretch, 0, 1),
    magnet: clamp(magnet, 0, 1),
    bandInset: Math.max(0, bandInset),
    bandRadius: Math.max(0, bandRadius),
    carryContent,
    dimInactive,
    onItemClick,
  })
  settingsRef.current = {
    speed: Math.max(0, speed),
    direction,
    followCursor: clamp(followCursor, 0, 1),
    duration: Math.max(0.1, duration),
    stretch: clamp(stretch, 0, 1),
    magnet: clamp(magnet, 0, 1),
    bandInset: Math.max(0, bandInset),
    bandRadius: Math.max(0, bandRadius),
    carryContent,
    dimInactive,
    onItemClick,
  }

  const marqueeAt = (index: number): MarqueeState => {
    if (!marquees.current[index]) {
      marquees.current[index] = { x: 0, part: 0, spin: 0, covered: false }
    }
    return marquees.current[index]
  }

  const insetFor = (height: number) =>
    Math.min(settingsRef.current.bandInset, Math.max(0, height / 2 - 2))

  const markRows = () => {
    const b = band.current
    const dim = settingsRef.current.dimInactive && b.index >= 0
    rows.current.forEach((row, index) => {
      if (!row?.item) return
      if (index === b.index) row.item.setAttribute("data-current", "")
      else row.item.removeAttribute("data-current")
      if (dim && index !== b.index) row.item.setAttribute("data-dimmed", "")
      else row.item.removeAttribute("data-dimmed")
    })
  }

  const rowHeight = () => metrics.current.find(Boolean)?.height ?? 0

  const paintFloat = () => {
    const b = band.current
    const s = settingsRef.current
    const r = roll.current
    const el = floatRef.current
    const list = listRef.current
    if (!el || !list) return
    if (!b.shown || b.bottom - b.top < 0.25) {
      el.style.visibility = "hidden"
      return
    }
    const height = rowHeight()
    const side = Math.min(s.bandInset, Math.max(0, height / 2 - 2))
    const radius = Math.min(
      s.bandRadius,
      (b.bottom - b.top) / 2,
      Math.max(0, list.clientWidth / 2 - side),
    )
    el.style.visibility = "visible"
    el.style.clipPath = `inset(${b.top.toFixed(2)}px ${side}px ${(list.clientHeight - b.bottom).toFixed(2)}px ${side}px round ${radius.toFixed(2)}px)`
    const center = (b.top + b.bottom) / 2
    const eased = 1 - Math.pow(1 - r.p, 3)
    const travel = height * 0.8 * r.dir
    ;([0, 1] as const).forEach((slot) => {
      const layer = layerRefs.current[slot]
      const index = r.slots[slot]
      if (!layer) return
      const current = slot === r.current
      const visible = index >= 0 && (current || r.p < 1)
      layer.style.visibility = visible ? "visible" : "hidden"
      if (!visible) return
      const offset = current
        ? (1 - eased) * travel
        : r.fromOffset - eased * travel
      const opacity = current ? eased : r.fromOpacity * (1 - eased)
      layer.style.height = `${height}px`
      layer.style.opacity = opacity.toFixed(3)
      layer.style.transform = `translate3d(0, ${(center - height / 2 + offset).toFixed(2)}px, 0)`
      const state = marqueeAt(index)
      state.covered = true
      const track = layerTracks.current[slot]
      if (track) track.style.transform = `translate3d(${state.x.toFixed(2)}px, 0, 0)`
    })
  }

  const paint = () => {
    const b = band.current
    const s = settingsRef.current
    const height = Math.max(0, b.bottom - b.top)
    rows.current.forEach((row, index) => {
      const m = metrics.current[index]
      if (!row?.band || !m) return
      const state = marqueeAt(index)
      state.covered = false
      const from = Math.max(b.top, m.top)
      const to = Math.min(b.bottom, m.top + m.height)
      if (s.carryContent || !b.shown || to - from < 0.25) {
        row.band.style.visibility = "hidden"
      } else {
        const side = Math.min(s.bandInset, Math.max(0, m.height / 2 - 2))
        const radius = Math.min(
          s.bandRadius,
          height / 2,
          Math.max(0, (row.item?.clientWidth ?? 0) / 2 - side),
        )
        row.band.style.visibility = "visible"
        row.band.style.clipPath = `inset(${(b.top - m.top).toFixed(2)}px ${side}px ${(m.top + m.height - b.bottom).toFixed(2)}px ${side}px round ${radius.toFixed(2)}px)`
        state.covered = (to - from) / m.height > 0.04
      }
      if (row.track) {
        row.track.style.transform = `translate3d(${state.x.toFixed(2)}px, 0, 0)`
      }
    })
    if (s.carryContent) paintFloat()
    else if (floatRef.current) floatRef.current.style.visibility = "hidden"
  }

  const frame = (now: number) => {
    const loop = engine.current
    loop.raf = 0
    const s = settingsRef.current
    const b = band.current
    const c = cursor.current
    const reduced = prefersReducedMotion()
    const elapsed = clamp((now - loop.last) / 1000, 0, 1 / 20)
    loop.last = now
    let busy = false

    if (b.shown) {
      const current = b.index >= 0 ? metrics.current[b.index] : null
      if (current) {
        const inset = insetFor(current.height)
        const lean =
          c.y === null || reduced
            ? 0
            : clamp(
                (c.y - (current.top + current.height / 2)) * s.magnet,
                -current.height * 0.3,
                current.height * 0.3,
              )
        b.toTop = current.top + inset + lean
        b.toBottom = current.top + current.height - inset + lean
      } else if (b.index < 0) {
        b.toTop = b.toBottom = b.rest
      }
      const gap = (b.toTop + b.toBottom) / 2 - (b.top + b.bottom) / 2
      if (Math.abs(gap) > 2) b.lead = gap > 0 ? 1 : -1
      if (reduced) {
        b.top = b.toTop
        b.bottom = b.toBottom
        b.vTop = b.vBottom = 0
      } else {
        const omega = (Math.PI * 2) / s.duration
        const fast = omega * (1 + 1.1 * s.stretch)
        const slow = omega * (1 - 0.4 * s.stretch)
        const zeta = 1 - 0.3 * s.stretch
        const wTop = b.lead > 0 ? slow : fast
        const wBottom = b.lead > 0 ? fast : slow
        const steps = Math.max(1, Math.ceil(elapsed / (1 / 240)))
        const dt = elapsed / steps
        for (let i = 0; i < steps; i++) {
          b.vTop +=
            (-wTop * wTop * (b.top - b.toTop) - 2 * zeta * wTop * b.vTop) * dt
          b.vBottom +=
            (-wBottom * wBottom * (b.bottom - b.toBottom) -
              2 * zeta * wBottom * b.vBottom) *
            dt
          b.top += b.vTop * dt
          b.bottom += b.vBottom * dt
          if (b.bottom < b.top) {
            const mid = (b.top + b.bottom) / 2
            const v = (b.vTop + b.vBottom) / 2
            b.top = b.bottom = mid
            b.vTop = b.vBottom = v
          }
        }
      }
      const resting =
        Math.abs(b.top - b.toTop) < 0.1 &&
        Math.abs(b.bottom - b.toBottom) < 0.1 &&
        Math.abs(b.vTop) < 2 &&
        Math.abs(b.vBottom) < 2
      if (resting) {
        b.top = b.toTop
        b.bottom = b.toBottom
        b.vTop = b.vBottom = 0
        if (b.index < 0 && b.bottom - b.top < 0.5) b.shown = false
      } else busy = true
    }

    const r = roll.current
    if (r.p < 1) {
      r.p = reduced ? 1 : Math.min(1, r.p + elapsed / (s.duration * 0.8))
      busy = true
    }

    c.vx *= Math.exp(-elapsed / 0.3)
    const push = clamp(c.vx * s.followCursor * 0.55, -1600, 1600)

    marquees.current.forEach((state, index) => {
      if (!state) return
      const goal = state.covered ? 1 : 0
      state.spin += (goal - state.spin) * (1 - Math.exp(-elapsed / 0.35))
      if (Math.abs(goal - state.spin) < 0.002) state.spin = goal
      if (!state.covered && state.spin === 0) return
      busy = true
      if (state.part <= 0 || reduced) return
      const flow =
        s.direction === "alternate"
          ? index % 2
            ? 1
            : -1
          : s.direction === "right"
            ? 1
            : -1
      state.x += (flow * s.speed + push) * state.spin * elapsed
      state.x = (((state.x % state.part) + state.part) % state.part) - state.part
    })

    paint()
    if (busy) loop.raf = requestAnimationFrame(frame)
  }

  const kick = () => {
    const loop = engine.current
    if (loop.raf || typeof window === "undefined") return
    loop.last = performance.now()
    loop.raf = requestAnimationFrame(frame)
  }

  const goTo = (index: number, from: "top" | "bottom" | "center") => {
    const m = metrics.current[index]
    if (!m) return
    const b = band.current
    const inset = insetFor(m.height)
    const top = m.top + inset
    const bottom = m.top + m.height - inset
    const r = roll.current
    const showing = r.slots[r.current]
    if (settingsRef.current.carryContent && showing !== index) {
      if (!b.shown || showing < 0) {
        r.slots[r.current] = index
        r.p = 1
      } else {
        const eased = 1 - Math.pow(1 - r.p, 3)
        r.fromOpacity = eased
        r.fromOffset = (1 - eased) * m.height * 0.8 * r.dir
        r.dir = index > showing ? 1 : -1
        r.current = 1 - r.current
        r.slots[r.current] = index
        r.p = 0
      }
      setSlots([r.slots[0], r.slots[1]])
    }
    if (!b.shown) {
      const start =
        from === "bottom" ? bottom : from === "center" ? (top + bottom) / 2 : top
      b.top = b.bottom = start
      b.vTop = b.vBottom = 0
      b.shown = true
    }
    const shift = (top + bottom) / 2 - (b.top + b.bottom) / 2
    if (Math.abs(shift) > 0.5) b.lead = shift > 0 ? 1 : -1
    else b.lead = from === "bottom" ? -1 : 1
    b.toTop = top
    b.toBottom = bottom
    b.index = index
    markRows()
    kick()
  }

  const release = (toward: "top" | "bottom" | "center") => {
    const b = band.current
    if (!b.shown) return
    const point =
      toward === "top"
        ? b.toTop
        : toward === "bottom"
          ? b.toBottom
          : (b.toTop + b.toBottom) / 2
    b.lead = toward === "top" ? -1 : 1
    b.rest = point
    b.toTop = b.toBottom = point
    b.index = -1
    cursor.current.y = null
    markRows()
    kick()
  }

  const rowAt = (clientY: number) => {
    const list = listRef.current
    if (!list) return -1
    const y = clientY - list.getBoundingClientRect().top
    return metrics.current.findIndex(
      (m) => m && y >= m.top && y < m.top + m.height,
    )
  }

  const halfOf = (clientY: number, index: number): "top" | "bottom" => {
    const list = listRef.current
    const m = metrics.current[index]
    if (!list || !m) return "top"
    return clientY - list.getBoundingClientRect().top - m.top < m.height / 2
      ? "top"
      : "bottom"
  }

  const stopIntro = () => {
    const loop = engine.current
    loop.touched = true
    loop.timers.forEach((id) => window.clearTimeout(id))
    loop.timers = []
  }

  const measure = () => {
    const list = listRef.current
    metrics.current = rows.current.map((row) =>
      row?.item ? { top: row.item.offsetTop, height: row.item.offsetHeight } : null,
    )
    if (list && metrics.current[0]) {
      const height = metrics.current[0].height
      const inset = insetFor(height)
      rootRef.current?.style.setProperty(
        "--flowing-menu-band",
        String(height ? (height - inset * 2) / height : 1),
      )
    }
    const next = rows.current.map((row, index) => {
      const state = marqueeAt(index)
      const part = row?.track?.firstElementChild
      const width = part?.getBoundingClientRect().width ?? 0
      const total = row?.item?.getBoundingClientRect().width ?? 0
      if (width > 0) {
        state.part = width
        state.x = (((state.x % width) + width) % width) - width
      }
      return width > 0 ? Math.max(2, Math.ceil(total / width) + 1) : 3
    })
    setCopies((current) =>
      current.length === next.length &&
      current.every((value, index) => value === next[index])
        ? current
        : next,
    )
    const b = band.current
    if (b.shown && b.index >= 0) {
      const m = metrics.current[b.index]
      if (m) {
        const inset = insetFor(m.height)
        b.toTop = m.top + inset
        b.toBottom = m.top + m.height - inset
      }
    }
    paint()
    kick()
  }

  const measureRef = useRef(measure)
  measureRef.current = measure

  useIsomorphicLayoutEffect(() => {
    measureRef.current()
    const root = rootRef.current
    if (!root || typeof ResizeObserver === "undefined") return undefined
    const observer = new ResizeObserver(() => measureRef.current())
    observer.observe(root)
    rows.current.forEach((row) => {
      const part = row?.track?.firstElementChild
      if (part) observer.observe(part)
    })
    return () => observer.disconnect()
  }, [items, bandInset])

  useIsomorphicLayoutEffect(() => {
    rows.current.length = items.length
    marquees.current.length = items.length
    paint()
  })

  const goToRef = useRef(goTo)
  goToRef.current = goTo
  const releaseRef = useRef(release)
  releaseRef.current = release

  // Play the row reveal and single band sweep once the menu scrolls into view
  useEffect(() => {
    if (!intro || prefersReducedMotion()) return undefined
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === "undefined") return undefined
    const loop = engine.current
    let started = false

    const playIntro = () => {
      if (started || loop.touched) return
      started = true
      root.querySelectorAll<HTMLElement>("[data-intro-line]").forEach((node, index) => {
        node.animate([{ transform: "translateY(110%)" }, { transform: "none" }], {
          duration: 750,
          delay: index * 65,
          easing: EASE,
          fill: "backwards",
        })
      })
      root.querySelectorAll<HTMLElement>("[data-intro-fade]").forEach((node, index) => {
        node.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 600,
          delay: 160 + index * 35,
          easing: "ease",
          fill: "backwards",
        })
      })
      root.querySelectorAll<HTMLElement>("[data-intro-rule]").forEach((node, index) => {
        node.animate([{ transform: "scaleX(0)" }, { transform: "none" }], {
          duration: 900,
          delay: index * 65,
          easing: EASE,
          fill: "backwards",
        })
      })
      const count = rows.current.filter(Boolean).length
      const start = 480 + count * 65
      for (let index = 0; index < count; index++) {
        loop.timers.push(
          window.setTimeout(() => {
            if (!loop.touched) goToRef.current(index, "top")
          }, start + index * 150),
        )
      }
      loop.timers.push(
        window.setTimeout(() => {
          if (!loop.touched) releaseRef.current("bottom")
        }, start + count * 150 + 120),
      )
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          playIntro()
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(root)

    return () => {
      observer.disconnect()
      loop.timers.forEach((id) => window.clearTimeout(id))
      loop.timers = []
    }
  }, [intro])

  useEffect(() => {
    const loop = engine.current
    return () => cancelAnimationFrame(loop.raf)
  }, [])

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType === "touch") return
    stopIntro()
    const c = cursor.current
    const now = performance.now()
    const gap = (now - c.t) / 1000
    if (gap > 0 && gap < 0.1) {
      const instant = (event.clientX - c.x) / gap
      c.vx += (instant - c.vx) * (1 - Math.exp(-gap / 0.08))
    }
    c.x = event.clientX
    c.t = now
    const list = listRef.current
    if (list) c.y = event.clientY - list.getBoundingClientRect().top
    const index = rowAt(event.clientY)
    if (index >= 0 && index !== band.current.index) {
      goTo(index, halfOf(event.clientY, index))
    } else {
      kick()
    }
  }

  const onPointerLeave = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType === "touch") return
    const list = listRef.current
    const b = band.current
    if (!list || b.index < 0) return
    const rect = list.getBoundingClientRect()
    if (event.clientY <= rect.top) release("top")
    else if (event.clientY >= rect.bottom) release("bottom")
    else release(halfOf(event.clientY, b.index))
  }

  const linkHandlers = (item: FlowingMenuItem, index: number) => ({
    onPointerDown: (event: PointerEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      if (event.pointerType !== "touch") return
      stopIntro()
      goTo(index, halfOf(event.clientY, index))
    },
    onFocus: (event: FocusEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      if (!event.currentTarget.matches(":focus-visible")) return
      stopIntro()
      goTo(index, "top")
    },
    onBlur: (event: FocusEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      const next = event.relatedTarget
      if (next instanceof Node && listRef.current?.contains(next)) return
      release("bottom")
    },
    onClick: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      settingsRef.current.onItemClick?.(item, index, event)
    },
  })

  const cssVars: CssVarStyle = {
    ...style,
    backgroundColor: bgColor,
    color: textColor,
    "--flowing-menu-border": borderColor,
  }

  return (
    <nav
      ref={rootRef}
      className={cn("flowing-menu", className)}
      style={cssVars}
      aria-label={ariaLabel}
      data-align={align === "left" ? "left" : "center"}
      data-shape={imageShape}
    >
      <ul
        ref={listRef}
        className="flowing-menu__list"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {items.map((item, index) => {
          const active = index === activeIndex
          const handlers = linkHandlers(item, index)
          const content = (
            <>
              <span className="flowing-menu__index" data-intro-fade="" aria-hidden="true">
                {showIndex ? String(index + 1).padStart(2, "0") : null}
              </span>
              <span className="flowing-menu__label">
                <span className="flowing-menu__label-text" data-intro-line="">
                  {item.text}
                </span>
                {active && <span className="flowing-menu__dot" aria-hidden="true" />}
              </span>
              <span className="flowing-menu__end" data-intro-fade="" aria-hidden="true">
                {item.meta ? <span className="flowing-menu__meta">{item.meta}</span> : null}
                {showArrow ? (
                  <span className="flowing-menu__arrow">
                    <ArrowUpRight size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                ) : null}
              </span>
            </>
          )
          return (
            <li
              key={`${item.text}-${index}`}
              ref={(node) => {
                rows.current[index] = {
                  item: node,
                  band: rows.current[index]?.band ?? null,
                  track: rows.current[index]?.track ?? null,
                }
              }}
              className="flowing-menu__item"
            >
              {dividers && index > 0 && (
                <span
                  className="flowing-menu__divider"
                  data-intro-rule=""
                  aria-hidden="true"
                />
              )}
              {item.link ? (
                <a
                  className="flowing-menu__link"
                  href={item.link}
                  aria-current={active ? "page" : undefined}
                  {...handlers}
                >
                  {content}
                </a>
              ) : (
                <button
                  type="button"
                  className="flowing-menu__link"
                  aria-current={active ? "page" : undefined}
                  {...handlers}
                >
                  {content}
                </button>
              )}
              <div
                className="flowing-menu__band"
                aria-hidden="true"
                style={{
                  backgroundColor: marqueeBgColor,
                  color: marqueeTextColor,
                }}
                ref={(node) => {
                  rows.current[index] = {
                    item: rows.current[index]?.item ?? null,
                    band: node,
                    track: rows.current[index]?.track ?? null,
                  }
                }}
              >
                <div
                  className="flowing-menu__track"
                  ref={(node) => {
                    rows.current[index] = {
                      item: rows.current[index]?.item ?? null,
                      band: rows.current[index]?.band ?? null,
                      track: node,
                    }
                  }}
                >
                  {Array.from({ length: copies[index] ?? 3 }, (_, copy) => (
                    <div className="flowing-menu__part" key={copy}>
                      <span className="flowing-menu__part-text">
                        {item.marquee ?? item.text}
                      </span>
                      {item.image && (
                        <span
                          className="flowing-menu__image"
                          style={{ backgroundImage: `url(${item.image})` }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      {carryContent && (
        <div
          className="flowing-menu__float"
          aria-hidden="true"
          ref={floatRef}
          style={{ backgroundColor: marqueeBgColor, color: marqueeTextColor }}
        >
          {([0, 1] as const).map((slot) => {
            const item = slots[slot] >= 0 ? items[slots[slot]] : null
            return (
              <div
                key={slot}
                className="flowing-menu__float-layer"
                ref={(node) => {
                  layerRefs.current[slot] = node
                }}
              >
                <div
                  className="flowing-menu__track"
                  ref={(node) => {
                    layerTracks.current[slot] = node
                  }}
                >
                  {item &&
                    Array.from({ length: copies[slots[slot]] ?? 3 }, (_, copy) => (
                      <div className="flowing-menu__part" key={copy}>
                        <span className="flowing-menu__part-text">
                          {item.marquee ?? item.text}
                        </span>
                        {item.image && (
                          <span
                            className="flowing-menu__image"
                            style={{ backgroundImage: `url(${item.image})` }}
                          />
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </nav>
  )
}

export default FlowingMenu
