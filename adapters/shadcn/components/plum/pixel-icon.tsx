// Plum Pixel — pixel icons, line icons and pixel art, all drawn in SVG so they stay crisp.
import * as React from "react"

import { cn } from "@/lib/utils"
import { LINE_ICONS, PIXEL_AVATARS, PIXEL_ICONS, type PixelArtData, type PixelIconName } from "@/components/plum/pixel-data"

export type { PixelArtData, PixelIconName }

/** An 8×8 pixel icon in currentColor. Keep `size` a multiple of 8 (16 is the standard). */
export function PixelIcon({
  name,
  size = 16,
  className,
  title,
}: {
  /** One of the 60 built-in PIXEL_ICONS names (or a custom key added to PIXEL_ICONS). */
  name: PixelIconName | (string & {})
  size?: number
  className?: string
  /** Accessible name; without it the icon is decorative. */
  title?: string
}) {
  const rows = (PIXEL_ICONS as Record<string, readonly string[]>)[name] ?? PIXEL_ICONS.dashboard
  const rects = React.useMemo(() => {
    const out: { x: number; y: number; w: number }[] = []
    rows.forEach((row, y) => {
      let x = 0
      while (x < row.length) {
        if (row[x] === "#") {
          let w = 1
          while (x + w < row.length && row[x + w] === "#") w++
          out.push({ x, y, w })
          x += w
        } else {
          x++
        }
      }
    })
    return out
  }, [rows])

  return (
    <svg
      data-slot="pixel-icon"
      width={size}
      height={size}
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      className={cn("shrink-0", className)}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill="currentColor" />
      ))}
    </svg>
  )
}

/** A 24×24 line icon (stroke 2, round caps): the back office's icon set. Lucide icons work the same way. */
export function LineIcon({
  name,
  size = 20,
  className,
  title,
}: {
  /** One of LINE_ICONS: search, users, list, download, close, monitor, phone, info, check, flag, shield, chart, terminal, key, history, lock, alert. */
  name: string
  size?: number
  className?: string
  title?: string
}) {
  return (
    <svg
      data-slot="line-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: LINE_ICONS[name] ?? LINE_ICONS.info }}
    />
  )
}

/** 16×16 pixel art as one <rect> per run of same-coloured pixels. `art` is your data or a PIXEL_AVATARS id. */
export function PixelArt({ art, size, className }: { art: PixelArtData | string; size: number; className?: string }) {
  const data = typeof art === "string" ? (PIXEL_AVATARS.find((a) => a.id === art) ?? PIXEL_AVATARS[0]) : art
  const rects = React.useMemo(() => {
    const out: { x: number; y: number; w: number; c: string }[] = []
    data.rows.forEach((row, y) => {
      let x = 0
      while (x < row.length) {
        const ch = row[x]
        let w = 1
        while (x + w < row.length && row[x + w] === ch) w++
        if (ch !== "." && data.palette[ch]) out.push({ x, y, w, c: data.palette[ch] })
        x += w
      }
    })
    return out
  }, [data])
  const n = data.rows.length
  return (
    <svg
      data-slot="pixel-art"
      width={size}
      height={size}
      viewBox={`0 0 ${n} ${n}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={data.name}
      className={cn("[image-rendering:pixelated]", className)}
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.c} />
      ))}
    </svg>
  )
}
