import * as React from "react"

import { cn } from "@/lib/utils"

const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

// Monotone cubic through evenly spaced points, so the curve never overshoots the data.
function monotonePath(points: [number, number][]) {
  const n = points.length
  const slopes: number[] = []
  for (let i = 0; i < n - 1; i++) {
    slopes.push((points[i + 1][1] - points[i][1]) / (points[i + 1][0] - points[i][0]))
  }
  const tangents = points.map((_, i) => {
    if (i === 0) return slopes[0]
    if (i === n - 1) return slopes[n - 2]
    const a = slopes[i - 1]
    const b = slopes[i]
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  })
  let d = `M${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i]
    const [x1, y1] = points[i + 1]
    const h = (x1 - x0) / 3
    d += ` C${x0 + h} ${y0 + tangents[i] * h} ${x1 - h} ${y1 - tangents[i + 1] * h} ${x1} ${y1}`
  }
  return d
}

type SparklineProps = Omit<React.ComponentProps<"div">, "children"> & {
  data: number[]
  /** "area" adds a gradient fill under the line. */
  variant?: "area" | "line"
  /** Dotted grid behind the line. */
  grid?: boolean
  /** Index of a point to mark with an accent dot. */
  activeIndex?: number
  /** Metric name used in the accessible summary. */
  label?: string
}

function Sparkline({
  data,
  variant = "area",
  grid = false,
  activeIndex,
  label = "Trend",
  className,
  ...props
}: SparklineProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const values = data.length === 1 ? [data[0], data[0]] : data
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const top = 10
  const bottom = variant === "area" ? 96 : 90
  const points = values.map(
    (v, i): [number, number] => [
      (i / (values.length - 1)) * 100,
      top + (1 - (v - min) / range) * (bottom - top),
    ]
  )
  const line = values.length > 1 ? monotonePath(points) : ""
  const active = activeIndex !== undefined ? points[activeIndex] : undefined
  const summary =
    data.length > 0
      ? `${label}: ${format.format(data[0])} to ${format.format(data[data.length - 1])}, low ${format.format(min)}, high ${format.format(max)}`
      : `${label}: no data`

  return (
    <div
      data-slot="sparkline"
      role="img"
      aria-label={summary}
      className={cn("relative h-20 w-full", className)}
      {...props}
    >
      {grid ? (
        <div
          aria-hidden
          data-slot="sparkline-grid"
          className="absolute inset-0 bg-[radial-gradient(circle,var(--muted-foreground)_1px,transparent_1.5px)] bg-size-[16px_16px] opacity-35"
        />
      ) : null}
      {line ? (
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--primary)" stopOpacity="0.45" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {variant === "area" ? (
            <path d={`${line} L100 100 L0 100 Z`} fill={`url(#${id}-fill)`} />
          ) : null}
          <path
            d={line}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ) : null}
      {active ? (
        <span
          aria-hidden
          data-slot="sparkline-active-point"
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/25"
          style={{ left: `${active[0]}%`, top: `${active[1]}%` }}
        />
      ) : null}
    </div>
  )
}

export { Sparkline, type SparklineProps }
