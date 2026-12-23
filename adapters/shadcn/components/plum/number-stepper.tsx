"use client"

// Plum Pixel — NumberStepper: tactile pill numeric stepper (− / value / +) matching 40px desktop & 48px phone controls.
import * as React from "react"

import { cn } from "@/lib/utils"
import { PixelIcon } from "@/components/plum/pixel-icon"

export function NumberStepper({
  value: controlledValue,
  defaultValue = 1,
  min = 0,
  max = 999,
  step = 1,
  suffix,
  size = "md",
  disabled = false,
  onValueChange,
  "aria-label": ariaLabel = "数值调节",
  className,
}: {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  /** Optional unit shown beside the number (e.g. "分钟", "席", "次"). */
  suffix?: React.ReactNode
  /** sm = 32px · md = 40px on computer, 48px on phone portrait. */
  size?: "sm" | "md"
  disabled?: boolean
  onValueChange?: (next: number) => void
  "aria-label"?: string
  className?: string
}) {
  const clamp = React.useCallback(
    (n: number) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : min)),
    [min, max]
  )

  const [uncontrolled, setUncontrolled] = React.useState(() => clamp(defaultValue))
  const current = controlledValue !== undefined ? clamp(controlledValue) : uncontrolled
  const [draft, setDraft] = React.useState(String(current))

  React.useEffect(() => {
    setDraft(String(current))
  }, [current])

  const commit = (nextRaw: number) => {
    const next = clamp(nextRaw)
    if (controlledValue === undefined) setUncontrolled(next)
    setDraft(String(next))
    if (next !== current) onValueChange?.(next)
  }

  const atMin = disabled || current <= min
  const atMax = disabled || current >= max

  return (
    <div
      data-slot="number-stepper"
      data-size={size}
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center overflow-hidden rounded-(--pp-radius-btn) border-2 border-(--pp-neutral) bg-(--pp-base-100) shadow-(--pp-shadow-pixel-sm) transition-opacity",
        size === "sm"
          ? "h-(--pp-control-sm) mobile:h-(--pp-control-sm)"
          : "h-(--pp-control-md) mobile:h-(--pp-control-md-touch)",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <button
        type="button"
        disabled={atMin}
        onClick={() => commit(current - step)}
        aria-label="减少"
        className={cn(
          "flex h-full cursor-pointer items-center justify-center border-r border-(--pp-base-300) px-3 transition-colors hover:bg-(--pp-base-200) active:bg-(--pp-base-300) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--pp-neutral-focus) disabled:cursor-not-allowed disabled:opacity-35",
          size === "sm" ? "px-2.5" : "px-3.5 mobile:px-4"
        )}
      >
        <PixelIcon name="minus" size={16} />
      </button>

      <div className="flex min-w-16 items-center justify-center gap-1 px-2.5">
        <input
          type="text"
          inputMode="numeric"
          disabled={disabled}
          value={draft}
          aria-label={ariaLabel}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          onChange={(e) => {
            const raw = e.target.value.replace(/[^\d-]/g, "")
            setDraft(raw)
          }}
          onBlur={() => {
            const parsed = Number(draft)
            commit(Number.isNaN(parsed) || draft.trim() === "" ? current : parsed)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") {
              e.preventDefault()
              commit(current + step)
            } else if (e.key === "ArrowDown") {
              e.preventDefault()
              commit(current - step)
            } else if (e.key === "Enter") {
              const parsed = Number(draft)
              commit(Number.isNaN(parsed) || draft.trim() === "" ? current : parsed)
            }
          }}
          className={cn(
            "w-12 bg-transparent text-center font-bold tabular-nums outline-none",
            size === "sm" ? "text-sm" : "text-base"
          )}
        />
        {suffix && <span className="text-xs font-medium text-(--pp-ink-muted) select-none">{suffix}</span>}
      </div>

      <button
        type="button"
        disabled={atMax}
        onClick={() => commit(current + step)}
        aria-label="增加"
        className={cn(
          "flex h-full cursor-pointer items-center justify-center border-l border-(--pp-base-300) px-3 transition-colors hover:bg-(--pp-base-200) active:bg-(--pp-base-300) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--pp-neutral-focus) disabled:cursor-not-allowed disabled:opacity-35",
          size === "sm" ? "px-2.5" : "px-3.5 mobile:px-4"
        )}
      >
        <PixelIcon name="plus" size={16} />
      </button>
    </div>
  )
}
