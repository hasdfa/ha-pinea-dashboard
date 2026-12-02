import * as React from "react"

import { cn } from "@/lib/utils"

type ScoreBarsItem = { label: string; value: number; valueLabel?: string }

type ScoreBarsProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Scores from 0 to 100. */
  items: ScoreBarsItem[]
  /** Row drawn in the accent color. Defaults to the highest score. */
  highlightIndex?: number
  /** Uppercase eyebrow, e.g. "Why this tree". */
  label?: React.ReactNode
  /** Right side of the header, e.g. "Best: shape". */
  summary?: React.ReactNode
}

function ScoreBars({
  items,
  highlightIndex,
  label,
  summary,
  className,
  ...props
}: ScoreBarsProps) {
  const best = items.reduce((b, item, i) => (item.value > items[b].value ? i : b), 0)
  const highlighted = highlightIndex ?? best

  return (
    <div data-slot="score-bars" className={cn("flex flex-col gap-4", className)} {...props}>
      {label || summary ? (
        <div data-slot="score-bars-header" className="flex items-baseline justify-between gap-3">
          <span className="text-xs tracking-[0.16em] text-muted-foreground uppercase">{label}</span>
          {summary ? <span className="text-sm text-muted-foreground">{summary}</span> : null}
        </div>
      ) : null}
      <ul className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3">
        {items.map((item, i) => {
          const isHighlighted = i === highlighted
          const v = Math.min(100, Math.max(0, item.value))
          return (
            <li
              key={item.label}
              data-slot="score-bars-row"
              data-highlighted={isHighlighted || undefined}
              className="col-span-3 grid grid-cols-subgrid items-center"
            >
              <span title={item.label} className={cn("text-sm", isHighlighted ? "text-foreground" : "text-foreground/80")}>
                {item.label}
                {isHighlighted ? <span className="sr-only"> (highlighted)</span> : null}
              </span>
              <div
                role="meter"
                aria-label={item.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={v}
                aria-valuetext={item.valueLabel}
                className="h-2 overflow-hidden rounded-full bg-track"
              >
                <div
                  className={cn(
                    "h-full rounded-full",
                    isHighlighted
                      ? "bg-linear-to-r from-primary-deep to-primary"
                      : "bg-linear-to-r from-chart-4/70 to-chart-3/70"
                  )}
                  style={{ width: `${v}%` }}
                />
              </div>
              <span
                className={cn(
                  "text-right text-sm tabular-nums",
                  isHighlighted ? "font-semibold text-foreground" : "font-medium text-foreground/80"
                )}
              >
                {item.valueLabel ?? `${v}%`}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { ScoreBars, type ScoreBarsItem, type ScoreBarsProps }
