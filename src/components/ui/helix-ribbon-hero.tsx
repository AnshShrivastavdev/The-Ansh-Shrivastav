"use client"

import * as React from "react"
import { ArrowDown, ArrowUpRight } from "lucide-react"

/**
 * HelixRibbonHero — a portfolio hero on a flat colour field. The name lands
 * letter by letter beside a small portrait; scrolling pulls the two lines of
 * the name apart while a ribbon of project screenshots, bent around a helix,
 * rises through the screen and spins past. When it has gone, the first six
 * projects drop into a captioned grid.
 *
 * The section pins its stage for "screens" screen heights of scroll. "height"
 * is the stage height and must be a definite length (default 100svh).
 * autoPlay (off by default) runs the scroll story on a loop for an unattended
 * preview; the first wheel, touch, key or scroll hands control back.
 */

export type HelixProject = {
  /** Screenshot or blueprint placeholder, about 3:2. */
  src: string
  /** Caption under the card in the closing grid. */
  title: string
  /** Optional linked project id so landed grid cards can open details. */
  projectId?: string
}

export interface HelixRibbonHeroProps {
  id?: string
  /** Stage height. Must be a definite length. */
  height?: string
  /** Screen heights of scroll the story takes. */
  screens?: number
  /** First line of the headline. */
  greeting?: string
  /** Second line, set under the first. */
  name?: string
  portrait?: string
  portraitAlt?: string
  /** Up to twelve ride the ribbon; the first six fill the closing grid. */
  projects?: HelixProject[]
  brand?: string
  links?: ReadonlyArray<{ label: string; href: string }>
  cta?: { label: string; href: string }
  /** Small label beside or beneath the headline. */
  count?: string
  /** Main identity headline in the bottom-left footer area. */
  bio?: string
  /** Optional concise supporting sentence beneath the headline. */
  supportingText?: string
  /** Primary hero action link. */
  primaryCta?: { label: string; href: string }
  /** Secondary hero action link. */
  secondaryCta?: { label: string; href: string }
  scrollHint?: string
  /** Field colour. */
  background?: string
  /** Type colour. */
  foreground?: string
  autoPlay?: boolean
  /** Google Fonts stylesheet, or null when fonts are already loaded in layout.tsx. */
  fontHref?: string | null
  className?: string
  /** Called when a user clicks one of the six landed project cards. */
  onProjectClick?: (project: HelixProject) => void
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"

// #region motion
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
/** 0 before a, 1 after b, linear between. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

/** Scroll windows of the story, 0 to 1 over the pin. */
export const PHASE = {
  bio: [0, 0.07],
  split: [0.08, 0.36],
  helix: [0.02, 0.62],
  grid: [0.53, 0.63],
  gridStagger: 0.026,
  gridScroll: [0.8, 1],
  /** reduced motion: fades in place instead */
  calmOut: [0.04, 0.2],
  calmIn: [0.42, 0.58],
}

/** Cards per helix turn, and the turn's rise in card heights. */
export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

/** Headline lines slide apart: line one right, line two left. */
export function headline(p: number) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]))
  return { l1: t, l2: -t, gone: t >= 1 }
}

/** Where the ribbon is: rise 0 = hidden below, 1 = gone above; spin in radians. */
export function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1])
  return {
    rise: easeSine(t) * 0.35 + t * 0.65,
    spin: -0.85 * Math.PI + t * 2.1 * Math.PI,
    t,
  }
}

/** Landing progress of grid card i. */
export function gridCard(p: number, i: number) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])))
}

export function gridScroll(p: number) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]))
}

/** Autoplay: play forward, hold on the grid, rewind, rest on the hero, repeat. */
export const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 }
export function autoProgress(ms: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest
  const m = ((ms % cycle) + cycle) % cycle
  if (m < AUTO.play) return easeSine(m / AUTO.play)
  if (m < AUTO.play + AUTO.hold) return 1
  if (m < AUTO.play + AUTO.hold + AUTO.rewind)
    return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind)
  return 0
}
// #endregion

const CSS = [
  ".hrh-root{position:relative;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;top:0;overflow:hidden;color:var(--hrh-fg);background:var(--hrh-bg);--hrh-g:clamp(16px,2.4vw,36px);font-family:'Inter Tight',ui-sans-serif,system-ui,sans-serif}",
  ".hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}",
  ".hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",
  ".hrh-line{position:absolute;left:0;top:0;white-space:nowrap;font-family:Anton,Impact,'Arial Narrow',sans-serif;font-weight:400;line-height:1;letter-spacing:-0.005em;text-transform:uppercase}",
  ".hrh-ch{display:inline-block}",
  ".hrh-port{position:absolute;left:0;top:0;overflow:hidden;background:#111216}",
  ".hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-count,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}",
  ".hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}",
  ".hrh-root[data-ready=true] .hrh-port{animation:hrh-port .8s cubic-bezier(.2,.75,.2,1) .32s both}",
  ".hrh-port img{width:100%;height:100%;object-fit:cover;object-position:42% 33%}",
  ".hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .55s both}",
  ".hrh-nav{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;padding:var(--hrh-g);padding-top:calc(var(--hrh-g) * .72);padding-bottom:calc(var(--hrh-g) * .72);background:var(--hrh-bg);font-size:13px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1}",
  ".hrh-nav a{color:inherit;text-decoration:none;transition:opacity .2s ease}",
  ".hrh-nav a:hover{opacity:.72}",
  ".hrh-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:.85em;white-space:nowrap}",
  ".hrh-links span{opacity:.55}",
  ".hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;padding:var(--hrh-g)}",
  ".hrh-bio-wrap{max-width:34rem;display:flex;flex-direction:column;gap:8px}",
  ".hrh-bio{margin:0;font-size:clamp(14px,1.2vw,18px);font-weight:700;line-height:1.25;letter-spacing:-0.01em}",
  ".hrh-sub{margin:0;font-size:clamp(13px,0.95vw,15px);font-weight:500;line-height:1.4;opacity:.92}",
  ".hrh-actions-col{display:flex;flex-direction:column;align-items:flex-end;gap:12px}",
  ".hrh-cta-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:flex-end}",
  ".hrh-btn-primary{display:inline-flex;align-items:center;gap:6px;padding:10px 16px;background:var(--hrh-fg);color:var(--hrh-bg);font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;text-decoration:none;line-height:1;transition:transform .2s ease,opacity .2s ease}",
  ".hrh-btn-primary:hover{opacity:.92;transform:translateY(-1px)}",
  ".hrh-btn-secondary{display:inline-flex;align-items:center;gap:6px;padding:9px 15px;border:1.5px solid var(--hrh-fg);color:var(--hrh-fg);font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;text-decoration:none;line-height:1;transition:background-color .2s ease,color .2s ease}",
  ".hrh-btn-secondary:hover{background:var(--hrh-fg);color:var(--hrh-bg)}",
  ".hrh-hint{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;line-height:1;white-space:nowrap;opacity:.88}",
  ".hrh-count{position:absolute;left:0;top:0;z-index:3;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;line-height:1;white-space:nowrap}",
  ".hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}",
  ".hrh-card{position:absolute;left:0;top:0;opacity:0;padding:0;border:0;background:transparent;color:inherit;text-align:left;font:inherit}",
  ".hrh-card-img{position:relative;overflow:hidden;background:#111216}",
  ".hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;transition:transform .35s cubic-bezier(.22,1,.36,1)}",
  ".hrh-card[data-clickable=true]:hover .hrh-card-img img{transform:scale(1.03)}",
  ".hrh-card[data-clickable=true]:focus-visible{outline:2px solid var(--hrh-fg);outline-offset:4px}",
  ".hrh-cap{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-top:10px;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1.1}",
  ".hrh-cap-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  "@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}",
  "@keyframes hrh-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}",
  "@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
  "@media (max-width:1180px){.hrh-links{font-size:11px;gap:.55em}}",
  "@media (max-width:940px){.hrh-links{display:none}}",
  "@media (max-width:767px){.hrh-foot{flex-direction:column;align-items:flex-start;gap:14px}.hrh-actions-col{align-items:flex-start}.hrh-cta-row{justify-content:flex-start}.hrh-sub{display:none}}",
  "@media (prefers-reduced-motion:reduce){.hrh-root[data-ready=true] .hrh-ch,.hrh-root[data-ready=true] .hrh-port,.hrh-root[data-ready=true] .hrh-fade{animation:none}}",
].join("\n")

const px = (v: number) => v.toFixed(2) + "px"

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function HelixRibbonHero({
  id = "home",
  height = "100svh",
  screens = 4,
  greeting = "HELLO, I'M",
  name = "ANSH SHRIVASTAV",
  portrait = "/images/ansh-profile.jpg",
  portraitAlt = "Portrait of Ansh Shrivastav",
  projects = [],
  brand = "Ansh Shrivastav",
  links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  cta = { label: "Let's Connect", href: "#contact" },
  count = "( Web Dev · AI/ML · 2025–2029 )",
  bio = "Building Digital Experiences with Code & Intelligence.",
  supportingText = "",
  primaryCta,
  secondaryCta,
  scrollHint = "Scroll to spin ↓",
  background = "#f2140c",
  foreground = "#f7f3ee",
  autoPlay = false,
  fontHref = FONT_HREF,
  className,
  onProjectClick,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const viewRef = React.useRef<HTMLDivElement | null>(null)
  const groupRef = React.useRef<HTMLDivElement | null>(null)
  const screwRef = React.useRef<HTMLDivElement | null>(null)
  const l1Ref = React.useRef<HTMLDivElement | null>(null)
  const l2Ref = React.useRef<HTMLDivElement | null>(null)
  const portRef = React.useRef<HTMLDivElement | null>(null)
  const countRef = React.useRef<HTMLDivElement | null>(null)
  const footRef = React.useRef<HTMLDivElement | null>(null)
  const gridRef = React.useRef<HTMLDivElement | null>(null)
  const onProjectClickRef = React.useRef(onProjectClick)
  onProjectClickRef.current = onProjectClick

  // The ribbon's lower end leaves the screen last, while the grid lands, so
  // the grid's six sit at its upper end and are gone before their tiles arrive.
  const ribbon = projects.slice(0, 12).reverse()
  const tiles = projects.slice(0, 6)
  const [ready, setReady] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  // Lay out once the faces are in (or after 1.8 s without them), so the
  // headline is measured once and its intro plays once.
  React.useEffect(() => {
    setReduced(prefersReduced())
    let live = true
    const go = () => live && setReady(true)
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    const t = window.setTimeout(go, 1800)
    if (fonts) {
      Promise.all([
        fonts.load("400 100px Anton"),
        fonts.load("700 13px 'Inter Tight'"),
      ])
        .catch(() => undefined)
        .then(go)
    } else go()
    return () => {
      live = false
      window.clearTimeout(t)
    }
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const l1 = l1Ref.current
    const l2 = l2Ref.current
    const port = portRef.current
    const countEl = countRef.current
    const foot = footRef.current
    const grid = gridRef.current
    if (
      !ready ||
      !root ||
      !stage ||
      !view ||
      !group ||
      !screw ||
      !l1 ||
      !l2 ||
      !port ||
      !countEl ||
      !foot ||
      !grid
    )
      return
    const slices = Array.from(screw.children) as HTMLDivElement[]
    const cards = Array.from(grid.children) as HTMLButtonElement[]
    const n = ribbon.length
    const S = HELIX.slices

    // ---- layout, redone on resize and when the fonts land ----
    const L = {
      W: 0,
      H: 0,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      zHead: 0,
      cols: 3,
      slot: [] as { x: number; y: number }[],
      tw: 0,
      th: 0,
      gridH: 0,
      top: 0,
      g: 0,
    }
    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const mobile = W < 720
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24
      L.g = g

      // helix
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62)
      L.cw = U * 0.4
      L.ch = L.cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = L.cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI
      // two faces per slice, both readable: the back one is turned round and
      // shows the mirror segment, so the ribbon never shows reversed text
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        // 1px of overlap each side hides the anti-aliasing hairline at every seam
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch)
        el.style.backgroundPosition =
          px(1 - (back ? S - 1 - j : j) * sw) + " 0px"
        el.style.transform =
          "rotateY(" +
          ((a * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(" +
          px(-sw / 2 - 1) +
          "," +
          px(y - L.ch / 2 + dy / 2) +
          "," +
          px(L.R) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }

      // headline: measured at 100px, then fitted. Sits behind the ribbon's
      // front plane so near cards sweep past in front of the typography.
      L.zHead = -L.R * 0.45
      const s = L.persp / (L.persp - L.zHead)
      l1.style.fontSize = "100px"
      l2.style.fontSize = "100px"
      const w1 = l1.offsetWidth
      const w2 = l2.offsetWidth
      // Anton's cap height and baseline metrics in a line-height: 1 box
      const cap = 0.86
      const base = 0.925
      const lead1 = l1.querySelector("[data-lead]") as HTMLElement | null
      const rawLead = lead1 ? lead1.offsetWidth / 100 : 0.5
      const pw = cap * 0.8
      const gap = 0.08
      const lg = cap * 0.1
      // Keep the stepped indent for short names; flush-left stack for wider names
      // so ANSH SHRIVASTAV scales maximally with zero awkward left overhang.
      const o2 = w2 > w1 * 1.25 ? 0 : rawLead
      const bw = Math.max(w1 / 100 + gap + pw, o2 + w2 / 100)
      const bh = cap * 2 + lg
      const maxHFrac = mobile ? 0.34 : 0.43
      const f = Math.min(
        ((mobile ? 0.9 : 0.86) * W) / bw,
        (maxHFrac * H) / bh,
      )
      const capH = cap * f
      const left = -(bw * f) / 2
      const topY = H * (mobile ? -0.09 : -0.075) - (bh * f) / 2
      const place = (el: HTMLElement, x: number, capTop: number) => {
        el.style.fontSize = px(f / s)
        el.dataset.x = String(x / s)
        el.dataset.y = String((capTop - base * f + capH) / s)
      }
      place(l1, left, topY)
      place(l2, left + o2 * f, topY + capH + lg * f)
      port.style.width = px((pw * f) / s)
      port.style.height = px(capH / s)
      port.dataset.x = String((left + (w1 / 100 + gap) * f) / s)
      port.dataset.y = String(topY / s)

      // Position the label neatly in the open pocket (short names) or below line 2 (wide names)
      const ch = countEl.offsetHeight
      const baseline2 = topY + capH * 2 + lg * f
      if (mobile || o2 < 0.6) {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baseline2 + (mobile ? 18 : 22))
      } else {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baseline2 - ch)
      }

      // closing 3×2 (or 2×3 mobile) grid
      const cols = mobile ? 2 : 3
      const gx = mobile ? 12 : Math.round(g * 0.9)
      const gy = mobile ? 22 : Math.round(g * 1.15)
      const navH = (stage.querySelector(".hrh-nav") as HTMLElement).offsetHeight
      L.cols = cols
      L.tw = (W - 2 * g - (cols - 1) * gx) / cols
      L.th = L.tw / 1.5
      const capRow = 24
      const rows = Math.ceil(tiles.length / cols)
      L.gridH = rows * (L.th + capRow) + (rows - 1) * gy
      L.top = navH + (mobile ? 12 : g * 0.65)
      L.slot = tiles.map((_, i) => ({
        x: g + (i % cols) * (L.tw + gx),
        y: Math.floor(i / cols) * (L.th + capRow + gy),
      }))
      cards.forEach((c) => {
        const img = c.firstElementChild as HTMLElement
        img.style.width = px(L.tw)
        img.style.height = px(L.th)
        c.style.width = px(L.tw)
      })
      draw(true)
    }

    // ---- per frame ----
    let cur = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)
    const draw = (force?: boolean) => {
      const p = cur
      const { W, H } = L
      if (!W) return
      const calm = reduced

      // headline + chrome
      const hd = headline(p)
      const out = calm ? 1 - seg(p, PHASE.calmOut[0], PHASE.calmOut[1]) : 1
      const shift = W * 0.98
      const z = L.zHead
      const s = L.persp / (L.persp - z)
      const setHead = (el: HTMLElement, dx: number) => {
        const x = Number(el.dataset.x) + dx / s
        const y = Number(el.dataset.y)
        el.style.transform =
          "translate3d(" + px(x) + "," + px(y) + "," + px(z) + ")"
        el.style.opacity = calm ? String(out) : hd.gone ? "0" : "1"
      }
      setHead(l1, calm ? 0 : hd.l1 * shift)
      setHead(port, calm ? 0 : hd.l1 * shift)
      setHead(l2, calm ? 0 : hd.l2 * shift)
      const bioT = calm ? 1 - out : seg(p, PHASE.bio[0], PHASE.bio[1])
      foot.style.opacity = String(1 - bioT)
      foot.style.transform = "translateY(" + px(bioT * 36) + ")"
      foot.style.pointerEvents = bioT > 0.7 ? "none" : "auto"
      const cT = calm ? 1 - out : seg(p, PHASE.split[0], PHASE.split[0] + 0.08)
      countEl.style.opacity = String(1 - cT)
      countEl.style.transform = "translateX(" + px(-cT * 30) + ")"

      // helix
      const hx = helix(p)
      if (calm || hx.t <= 0 || hx.t >= 1 || n === 0) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + L.ch * 1.6
        const rise = reach - hx.rise * 2 * reach
        const phi = hx.spin
        const screwY = -(L.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform =
          "translate3d(" +
          px(-W * 0.04) +
          "," +
          px(rise - centre) +
          "," +
          px(-L.R) +
          ") rotateZ(" +
          HELIX.tiltZ +
          "deg) rotateX(" +
          HELIX.tiltX +
          "deg)"
        screw.style.transform =
          "rotateY(" +
          ((phi * 180) / Math.PI).toFixed(3) +
          "deg) translateY(" +
          px(screwY) +
          ")"
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
          const c = k % 2 ? -Math.cos(a) : Math.cos(a)
          if (c < -0.05) continue
          const b = 0.66 + 0.34 * Math.max(0, c)
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
          }
        }
      }

      // closing grid
      const scrollY = gridScroll(p)
      const avail = H - L.top - L.g
      const landY = H * 0.4
      const endY =
        L.gridH <= avail ? L.top + (avail - L.gridH) / 2 : H - L.g - L.gridH
      const baseY = landY + (endY - landY) * scrollY
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        const slot = L.slot[i]
        const t = calm ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1]) : gridCard(p, i)
        if (t <= 0) {
          el.style.opacity = "0"
          el.style.pointerEvents = "none"
          el.setAttribute("data-clickable", "false")
          continue
        }
        const img = el.firstElementChild as HTMLElement
        const cap = el.lastElementChild as HTMLElement
        const interactive = t >= 0.92 && !!onProjectClickRef.current
        el.style.pointerEvents = interactive ? "auto" : "none"
        el.style.cursor = interactive ? "pointer" : "default"
        el.setAttribute("data-clickable", interactive ? "true" : "false")
        if (calm) {
          el.style.opacity = String(t)
          el.style.transform =
            "translate(" + px(slot.x) + "," + px(baseY + slot.y) + ")"
          img.style.width = px(L.tw)
          img.style.height = px(L.th)
          el.style.width = px(L.tw)
          cap.style.opacity = "1"
          continue
        }
        const k = 1 - t
        const grow = 1 + 0.4 * k
        const w = L.tw * grow
        const h = L.th * grow
        const row = Math.floor(i / L.cols)
        const col = i % L.cols
        const sx = slot.x - (w - L.tw) / 2
        const sy = baseY + slot.y
        let fromX = sx
        let fromY = sy
        if (row > 0) fromY = H + h * 0.1
        else if (col === 0) fromX = -w * 1.05
        else if (col === L.cols - 1) fromX = W + w * 0.05
        else fromY = -h * 1.05
        const x = sx + (fromX - sx) * k
        const y = sy + (fromY - sy) * k
        img.style.width = px(w)
        img.style.height = px(h)
        el.style.width = px(w)
        el.style.opacity = String(Math.min(1, t * 3))
        img.style.filter = k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : ""
        el.style.transform =
          "translate(" +
          px(x) +
          "," +
          px(y) +
          ") perspective(" +
          px(L.persp) +
          ") rotateX(" +
          (k * 16).toFixed(2) +
          "deg)"
        cap.style.opacity = String(seg(t, 0.8, 1))
      }
    }

    // ---- scroll, autoplay, loop ----
    const target = () => {
      const r = root.getBoundingClientRect()
      const run = r.height - stage.offsetHeight
      return run > 0 ? clamp01(-r.top / run) : 0
    }
    let auto = autoPlay && !reduced && target() < 0.002
    let autoT0 = -1
    const INTRO = 1400
    const stop = () => {
      if (!auto) return
      auto = false
      goal = target()
    }
    let raf = 0
    let last = performance.now()
    const start = last
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now
          goal = autoProgress(now - autoT0)
        } else goal = 0
      } else goal = target()
      if (reduced) cur = goal
      else {
        const k = 1 - Math.exp(-dt / (auto ? 40 : 110))
        cur += (goal - cur) * k
        if (Math.abs(goal - cur) < 0.00005) cur = goal
      }
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    let visible = true
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)
    const onUser = () => stop()
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop()
    }
    window.addEventListener("wheel", onUser, { passive: true })
    window.addEventListener("touchstart", onUser, { passive: true })
    window.addEventListener("keydown", onUser)
    window.addEventListener("scroll", onScroll, { passive: true })
    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)
    layout()
    cur = auto ? 0 : target()
    draw(true)
    root.setAttribute("data-ready", "true")
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("wheel", onUser)
      window.removeEventListener("touchstart", onUser)
      window.removeEventListener("keydown", onUser)
      window.removeEventListener("scroll", onScroll)
    }
  }, [ready, reduced, autoPlay, greeting, name, ribbon.length, tiles.length])

  const letters = (text: string, delay0: number) =>
    Array.from(text).map((c, i) => (
      <span
        key={i}
        className="hrh-ch"
        style={{ animationDelay: delay0 + i * 0.036 + "s" }}
      >
        {c === " " ? (
          <span style={{ display: "inline-block", width: "0.18em" }} />
        ) : (
          c
        )}
      </span>
    ))

  const firstWord = greeting.split(" ")[0]
  const restWords = greeting.slice(firstWord.length)

  return (
    <section
      id={id}
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={{
        height: "calc(" + height + " * " + (screens + 1) + ")",
        ["--hrh-bg" as string]: background,
        ["--hrh-fg" as string]: foreground,
      }}
      aria-label={greeting + " " + name}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height, width: "100%" }}>
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <h1
              ref={l1Ref}
              className="hrh-line"
              style={{ margin: 0 }}
              aria-label={greeting + " " + name}
            >
              <span data-lead="" style={{ display: "inline-block" }}>
                {letters(firstWord + " ", 0.08)}
              </span>
              {letters(
                restWords.trimStart(),
                0.08 + (firstWord.length + 1) * 0.036,
              )}
            </h1>
            <div ref={portRef} className="hrh-port">
              <img
                src={portrait}
                alt={portraitAlt}
                width={480}
                height={600}
                style={{ maxWidth: "none" }}
                draggable={false}
              />
            </div>
            <div ref={l2Ref} className="hrh-line" aria-hidden="true">
              {letters(name, 0.28)}
            </div>
            <div
              ref={groupRef}
              className="hrh-group"
              aria-hidden="true"
              style={{ visibility: "hidden" }}
            >
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div
                      key={i + "-" + j}
                      className="hrh-slice"
                      style={{
                        backgroundImage: "url(" + JSON.stringify(pr.src) + ")",
                      }}
                    />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count">
          <span className="hrh-fade" style={{ display: "block" }}>
            {count}
          </span>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => (
            <button
              key={pr.projectId ?? pr.title}
              type="button"
              className="hrh-card"
              onClick={() => onProjectClick?.(pr)}
              aria-label={`View details for ${pr.title}`}
            >
              <div className="hrh-card-img">
                <img
                  src={pr.src}
                  alt={pr.title}
                  width={720}
                  height={480}
                  style={{ maxWidth: "none" }}
                  loading="lazy"
                  draggable={false}
                />
              </div>
              <div className="hrh-cap" style={{ opacity: 0 }}>
                <span className="hrh-cap-title">{pr.title}</span>
                <span>
                  {String(i + 1).padStart(2, "0")}/{String(tiles.length).padStart(2, "0")}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div ref={footRef} className="hrh-foot">
          <div className="hrh-bio-wrap hrh-fade">
            <p className="hrh-bio">{bio}</p>
            {supportingText && <p className="hrh-sub">{supportingText}</p>}
          </div>
          <div className="hrh-actions-col hrh-fade">
            {(primaryCta || secondaryCta) && (
              <div className="hrh-cta-row">
                {primaryCta && (
                  <a href={primaryCta.href} className="hrh-btn-primary">
                    {primaryCta.label}
                    <ArrowDown size={13} strokeWidth={2.5} aria-hidden="true" />
                  </a>
                )}
                {secondaryCta && (
                  <a href={secondaryCta.href} className="hrh-btn-secondary">
                    {secondaryCta.label}
                    <ArrowUpRight size={13} strokeWidth={2.5} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
            <span className="hrh-hint">{scrollHint}</span>
          </div>
        </div>

        <nav className="hrh-nav hrh-fade" aria-label="Primary hero navigation">
          <a href={"#" + id}>{brand}</a>
          <div className="hrh-links">
            {links.map((l, i) => (
              <React.Fragment key={l.label}>
                {i > 0 && <span aria-hidden="true">/</span>}
                <a href={l.href}>{l.label}</a>
              </React.Fragment>
            ))}
          </div>
          <a href={cta.href}>{cta.label}</a>
        </nav>
      </div>
    </section>
  )
}
