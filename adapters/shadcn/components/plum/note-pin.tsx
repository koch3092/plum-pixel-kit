"use client"

// Plum Pixel — NotePin: a numbered yellow pin for an open question in a prototype ("待确认").
// Click to read it; the note lives on <body>, above everything, and stays inside the window.
// (It positions itself instead of using Popover, so the same file works with Base UI and Radix.)
import * as React from "react"
import { createPortal } from "react-dom"

import { Badge } from "@/components/ui/badge"

const POP_W = 320
const POP_MARGIN = 8

export function NotePin({
  n,
  title,
  label = "待确认",
  where,
  quote,
  meanwhile,
  align = "left",
  defaultOpen = false,
  children,
}: {
  /** The number on the pin. */
  n: number | string
  /** Headline of the open question. */
  title: React.ReactNode
  label?: string
  /** Where it belongs (a page name), after the badge. */
  where?: React.ReactNode
  /** The quoted source text, in a grey box. */
  quote?: React.ReactNode
  /** What the prototype does meanwhile, small and muted. */
  meanwhile?: React.ReactNode
  /** Open the note toward the left or right edge of the pin. */
  align?: "left" | "right"
  /** Start open (docs, previews). */
  defaultOpen?: boolean
  /** The question itself. */
  children?: React.ReactNode
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [pos, setPos] = React.useState<{ top: number; left: number } | null>(null)
  const pin = React.useRef<HTMLButtonElement>(null)
  const pop = React.useRef<HTMLDivElement>(null)
  const place = React.useCallback(() => {
    const r = pin.current?.getBoundingClientRect()
    if (!r) return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const h = Math.min(pop.current?.offsetHeight ?? 280, vh - 2 * POP_MARGIN)
    const left = Math.max(POP_MARGIN, Math.min(align === "right" ? r.right - POP_W : r.left, vw - POP_W - POP_MARGIN))
    const below = vh - r.bottom - POP_MARGIN
    const top = below >= h + 6 || below >= r.top ? r.bottom + 6 : r.top - 6 - h
    setPos({ top: Math.max(POP_MARGIN, Math.min(top, vh - h - POP_MARGIN)), left })
  }, [align])
  React.useLayoutEffect(() => {
    if (open) place()
    else setPos(null)
  }, [open, place])
  React.useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      const t = e.target as Node
      if (!pin.current?.contains(t) && !pop.current?.contains(t)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      e.stopImmediatePropagation()
      setOpen(false)
    }
    window.addEventListener("mousedown", close)
    window.addEventListener("keydown", onKey, true)
    window.addEventListener("resize", place)
    window.addEventListener("scroll", place, true)
    return () => {
      window.removeEventListener("mousedown", close)
      window.removeEventListener("keydown", onKey, true)
      window.removeEventListener("resize", place)
      window.removeEventListener("scroll", place, true)
    }
  }, [open, place])
  return (
    <span data-slot="note-pin" className="inline-flex align-middle">
      <button
        ref={pin}
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setOpen((o) => !o)
        }}
        title={`${label} ${n}：${typeof title === "string" ? title : ""}`}
        aria-expanded={open}
        className="inline-flex h-5 min-w-5 animate-pp-pin cursor-pointer items-center justify-center rounded-full border-2 border-(--pp-neutral) bg-(--pp-warning) px-1 align-middle text-[11px] leading-none font-bold text-(--pp-neutral) shadow-(--pp-shadow-pixel-sm) motion-reduce:animate-none"
      >
        {n}
      </button>
      {open &&
        createPortal(
          <div
            ref={pop}
            role="dialog"
            aria-label={`${label} ${n}`}
            className="fixed z-(--pp-z-popover) w-80 animate-pp-pop-in overflow-y-auto rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-popover p-4 text-left text-sm leading-relaxed font-normal text-popover-foreground shadow-(--pp-shadow-pixel)"
            style={{ maxHeight: `calc(100vh - ${2 * POP_MARGIN}px)`, top: pos?.top ?? -9999, left: pos?.left ?? -9999, visibility: pos ? "visible" : "hidden" }}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-1 text-xs font-bold text-(--pp-warning-content)">
              <Badge variant="warning" className="mr-1 h-4 px-1.5 text-xs leading-4">
                {label} {n}
              </Badge>
              {where}
            </div>
            <div className="mb-2 font-bold">{title}</div>
            {quote && <div className="mb-2 rounded-(--pp-radius-lg) bg-muted p-2 text-xs leading-relaxed">{quote}</div>}
            {children && <div>{children}</div>}
            {meanwhile && <div className="mt-2 text-xs text-muted-foreground">{meanwhile}</div>}
          </div>,
          document.body
        )}
    </span>
  )
}
