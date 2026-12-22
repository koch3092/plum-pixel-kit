// Plum Pixel — small marks: presence dots, stars, categorical squares, rank badges, search highlights, two-line cells.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

const STATUS = {
  online: "bg-(--pp-success)",
  away: "bg-(--pp-info)",
  busy: "bg-(--pp-warning)",
  offline: "bg-(--pp-base-300)",
} as const

/** Presence: a 10px dot with a faint ink rim, always with its word (在线 / 自习室中 / 专注中 / 离线). */
export function StatusDot({ status, className, children }: { status: keyof typeof STATUS; className?: string; children?: React.ReactNode }) {
  return (
    <span data-slot="status-dot" className={cn("inline-flex items-center gap-1.5 text-xs", className)}>
      <i className={cn("inline-block size-2.5 rounded-full border border-(--pp-neutral)/40", STATUS[status])} />
      {children}
    </span>
  )
}

/** ★★★☆☆ in warning yellow, the rest in base-300. */
export function Stars({ n, of = 5, className }: { n: number; of?: number; className?: string }) {
  return (
    <span data-slot="stars" aria-label={`${n} 星`} className={cn("tracking-tight text-(--pp-warning)", className)}>
      {"★".repeat(n)}
      <span className="text-(--pp-base-300)">{"★".repeat(Math.max(0, of - n))}</span>
    </span>
  )
}

/** Categorical "pixels": 10px squares with an ink outline, always with their name (shown, or as a tooltip). */
export function ColorSquares({ colors, title, label }: { colors: string[]; title: string; label?: boolean }) {
  const squares = (
    <span className="inline-flex flex-none gap-px" title={label ? undefined : title} aria-hidden={label ? true : undefined}>
      {colors.map((c, i) => (
        <i key={i} className="inline-block size-2.5 border border-(--pp-neutral)" style={{ background: c }} />
      ))}
    </span>
  )
  if (!label) return squares
  return (
    <span data-slot="color-squares" className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap">
      {squares}
      {title}
    </span>
  )
}

const LEVEL_TONE = ["ghost", "ghost", "info", "info", "success", "success", "warning", "warning", "pink"] as const

/** A rank on a ladder: two steps per colour (ghost → info → success → warning), the top one pink; ink outline, bold.
 *  Sizes follow the badge scale 16 / 20 / 24: sm under a name (UserChip), md beside a name in a list row (same height as Badge), lg on a profile card.
 *  leading-none: a 16px badge has 14px inside its 1px outline, so a 16px line box would spill out. */
export function LevelBadge({ level, size = "sm", children }: { level: number; size?: "sm" | "md" | "lg"; children: React.ReactNode }) {
  const tone = LEVEL_TONE[Math.max(0, Math.min(LEVEL_TONE.length - 1, level))]
  return (
    <Badge
      variant={tone}
      data-level={level}
      className={cn(
        "border-(--pp-neutral) font-bold leading-none",
        size === "sm" ? "h-4 px-1.5 text-xs" : size === "md" ? "h-5 px-2 text-xs" : "h-6 px-2.5 text-base"
      )}
    >
      {children}
    </Badge>
  )
}

/** `text` with the first occurrence of `query` marked in amber. */
export function Highlight({ text, query }: { text: string; query: string }) {
  const at = query === "" ? -1 : text.indexOf(query)
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-xs bg-(--pp-accent)/40 px-px text-inherit">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  )
}

/** A two-line table cell: a name over its mono ID (`sub`), or a date over its time (`time`). */
export function CellStack({ sub, time, children }: { sub?: React.ReactNode; time?: React.ReactNode; children: React.ReactNode }) {
  return (
    <span data-slot="cell-stack" className="block leading-tight">
      {children}
      {sub !== undefined && <span className="block font-mono text-xs text-(--pp-ink-subtle)">{sub}</span>}
      {time !== undefined && <span className="block text-muted-foreground">{time}</span>}
    </span>
  )
}
