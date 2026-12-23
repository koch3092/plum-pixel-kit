"use client"

// Plum Pixel — Rating: interactive keyboard-accessible pixel rating picker (star, heart, or flame) with hover preview and optional step labels.
import * as React from "react"

import { cn } from "@/lib/utils"
import { PixelIcon } from "@/components/plum/pixel-icon"

export type RatingIconKind = "star" | "heart" | "flame"

const TONE_ACTIVE: Record<RatingIconKind, string> = {
  star: "text-(--pp-warning)",
  heart: "text-(--pp-secondary-focus)",
  flame: "text-(--pp-accent-focus)",
}

export function Rating({
  value: controlledValue,
  defaultValue = 0,
  max = 5,
  icon = "star",
  size = 24,
  labels,
  allowClear = true,
  readOnly = false,
  disabled = false,
  onValueChange,
  "aria-label": ariaLabel = "评分",
  className,
}: {
  value?: number
  defaultValue?: number
  max?: number
  /** Built-in 8×8 pixel symbol: star (amber), heart (rose), or flame (streak). */
  icon?: RatingIconKind
  /** Pixel multiple of 8: 16, 24 (default), or 32. */
  size?: 16 | 24 | 32
  /** Optional text description for each score (1..max), e.g. ["较难", "一般", "顺手", "推荐", "满分"]. */
  labels?: string[]
  /** Clicking the current score resets back to 0. */
  allowClear?: boolean
  readOnly?: boolean
  disabled?: boolean
  onValueChange?: (next: number) => void
  "aria-label"?: string
  className?: string
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const [hovered, setHovered] = React.useState<number | null>(null)

  const current = controlledValue !== undefined ? controlledValue : uncontrolled
  const display = !readOnly && !disabled && hovered !== null ? hovered : current
  const activeLabel = display > 0 && labels?.[display - 1] ? labels[display - 1] : null

  const pick = (n: number) => {
    if (readOnly || disabled) return
    const next = allowClear && n === current ? 0 : n
    if (controlledValue === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="rating"
      role={readOnly ? "img" : "radiogroup"}
      aria-label={readOnly ? `${ariaLabel}：${current} / ${max}` : ariaLabel}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "inline-flex items-center gap-1.5",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <div className="inline-flex items-center gap-1">
        {Array.from({ length: max }, (_, idx) => {
          const score = idx + 1
          const filled = score <= display
          const checked = score === current
          if (readOnly) {
            return (
              <span
                key={score}
                className={cn("inline-flex p-0.5", filled ? TONE_ACTIVE[icon] : "text-(--pp-base-300)")}
              >
                <PixelIcon name={icon} size={size} />
              </span>
            )
          }
          return (
            <button
              key={score}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={labels?.[idx] ? `${score} 分 · ${labels[idx]}` : `${score} 分`}
              tabIndex={checked || (current === 0 && score === 1) ? 0 : -1}
              disabled={disabled}
              onMouseEnter={() => setHovered(score)}
              onClick={() => pick(score)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                  e.preventDefault()
                  pick(Math.min(max, current + 1))
                } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                  e.preventDefault()
                  pick(Math.max(allowClear ? 0 : 1, current - 1))
                }
              }}
              className={cn(
                "inline-flex cursor-pointer rounded-(--pp-radius-lg) p-1 transition-transform duration-100 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pp-neutral-focus)",
                filled ? TONE_ACTIVE[icon] : "text-(--pp-base-300) hover:text-(--pp-ink-subtle)"
              )}
            >
              <PixelIcon name={icon} size={size} />
            </button>
          )
        })}
      </div>

      {activeLabel ? (
        <span className="ml-1 text-xs font-bold text-(--pp-ink-muted)">{activeLabel}</span>
      ) : !readOnly && display > 0 ? (
        <span className="ml-1 font-mono text-xs font-bold text-(--pp-ink-subtle)">
          {display}/{max}
        </span>
      ) : null}
    </div>
  )
}
