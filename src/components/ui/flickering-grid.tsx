"use client"

import * as React from "react"

export interface FlickeringGridProps
  extends React.HTMLAttributes<HTMLDivElement> {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  width?: number
  height?: number
  maxOpacity?: number
  className?: string
}

function toRgbPrefix(color: string): string {
  if (typeof window === "undefined") {
    return "rgba(82, 82, 82,"
  }
  const canvas = document.createElement("canvas")
  canvas.width = 1
  canvas.height = 1
  const ctx = canvas.getContext("2d")
  if (!ctx) return "rgba(82, 82, 82,"
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return `rgba(${r}, ${g}, ${b},`
}

export function FlickeringGrid({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.1,
  color = "#525252",
  width,
  height,
  maxOpacity = 0.5,
  className = "",
  ...props
}: FlickeringGridProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const [isInView, setIsInView] = React.useState(false)
  const [size, setSize] = React.useState({ width: 0, height: 0 })

  const memoizedColor = React.useMemo(() => toRgbPrefix(color), [color])

  const setupCanvas = React.useCallback(
    (canvas: HTMLCanvasElement, w: number, h: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`

      const sq = Math.max(1, Math.round(squareSize * dpr))
      const step = sq + Math.max(1, Math.round(gridGap * dpr))
      const cols = Math.ceil((w * dpr) / step)
      const rows = Math.ceil((h * dpr) / step)
      const squares = new Float32Array(cols * rows)
      for (let i = 0; i < squares.length; i++) {
        squares[i] = Math.random() * maxOpacity
      }
      return { cols, rows, squares, dpr, sq, step }
    },
    [squareSize, gridGap, maxOpacity],
  )

  const drawGrid = React.useCallback(
    (
      ctx: CanvasRenderingContext2D,
      canvasW: number,
      canvasH: number,
      cols: number,
      rows: number,
      squares: Float32Array,
      sq: number,
      step: number,
    ) => {
      ctx.clearRect(0, 0, canvasW, canvasH)
      for (let i = 0; i < cols; i++) {
        const x = i * step
        for (let j = 0; j < rows; j++) {
          const opacity = squares[i * rows + j]
          ctx.fillStyle = `${memoizedColor}${opacity.toFixed(3)})`
          ctx.fillRect(x, j * step, sq, sq)
        }
      }
    },
    [memoizedColor],
  )

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const updateSize = () => {
      setSize({
        width: width ?? container.clientWidth,
        height: height ?? container.clientHeight,
      })
    }
    updateSize()

    const resizeObserver = new ResizeObserver(updateSize)
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting))
      },
      { threshold: 0 },
    )
    intersectionObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
    }
  }, [width, height])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || size.width <= 0 || size.height <= 0) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const grid = setupCanvas(canvas, size.width, size.height)
    drawGrid(ctx, canvas.width, canvas.height, grid.cols, grid.rows, grid.squares, grid.sq, grid.step)

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    if (!isInView || prefersReduced) return

    const { step, sq } = grid
    const MIN_FRAME_MS = 66 // ~15 fps is visually smooth for ambient flicker

    let frameId = 0
    let lastTime = performance.now()

    const animate = (time: number) => {
      const elapsed = time - lastTime
      if (elapsed >= MIN_FRAME_MS) {
        const deltaTime = Math.min(0.15, elapsed / 1000)
        lastTime = time
        const prob = flickerChance * deltaTime

        // Redraw only cells whose opacity actually changed
        for (let i = 0; i < grid.cols; i++) {
          const x = i * step
          const colOffset = i * grid.rows
          for (let j = 0; j < grid.rows; j++) {
            if (Math.random() < prob) {
              const nextOpacity = Math.random() * maxOpacity
              grid.squares[colOffset + j] = nextOpacity
              const y = j * step
              ctx.clearRect(x, y, sq, sq)
              ctx.fillStyle = `${memoizedColor}${nextOpacity.toFixed(3)})`
              ctx.fillRect(x, y, sq, sq)
            }
          }
        }
      }

      frameId = window.requestAnimationFrame(animate)
    }

    frameId = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frameId)
  }, [
    size,
    isInView,
    setupCanvas,
    drawGrid,
    flickerChance,
    maxOpacity,
    memoizedColor,
    squareSize,
    gridGap,
  ])

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none h-full w-full ${className}`.trim()}
      aria-hidden="true"
      {...props}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

export default FlickeringGrid
