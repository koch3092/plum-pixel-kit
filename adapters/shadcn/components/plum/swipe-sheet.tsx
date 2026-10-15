"use client"

// Plum Pixel — SwipeSheet: the phone's full-screen picker. One big card in the middle and the edges of
// its neighbours; swipe to look, tap to pick. Opened from a PickerRow.
import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export type SwipeItem = {
  id: string
  media?: React.ReactNode
  title: React.ReactNode
  sub?: React.ReactNode
  body?: React.ReactNode
  disabled?: boolean
  /** Shown in the corner when disabled (已在自习室). */
  disabledTag?: React.ReactNode
}

export function SwipeSheet({
  title,
  hint,
  items,
  value,
  onPick,
  onClose,
  pickedTag = "已选",
  className,
}: {
  title: React.ReactNode
  hint?: React.ReactNode
  items: SwipeItem[]
  value: string | null
  onPick: (id: string) => void
  onClose: () => void
  /** The badge on the picked card. */
  pickedTag?: React.ReactNode
  className?: string
}) {
  const row = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState(0)
  const onScroll = () => {
    const el = row.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const off = [...el.children].map((c) => {
      const b = c.getBoundingClientRect()
      return Math.abs(b.left + b.width / 2 - (r.left + r.width / 2))
    })
    setAt(off.indexOf(Math.min(...off)))
  }
  React.useLayoutEffect(() => {
    const el = row.current
    const card = el?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (el && card) el.scrollLeft = card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2
    onScroll()
  }, [])
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      data-slot="swipe-sheet"
      className={cn("fixed inset-0 z-50 flex animate-pp-pop-in flex-col bg-background", className)}
    >
      <div className="flex flex-none items-start justify-between gap-3 px-4 pt-4 pb-2">
        <div>
          <h3 className="pp-dialog-title">{title}</h3>
          {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="关闭">
          <XIcon />
        </Button>
      </div>
      <div
        ref={row}
        onScroll={onScroll}
        className="relative flex min-h-0 flex-1 snap-x snap-mandatory items-center gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain px-[max(14vw,calc(50%-150px))] py-2 [scrollbar-width:none]"
      >
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            aria-pressed={it.id === value}
            disabled={it.disabled}
            onClick={() => onPick(it.id)}
            className="relative flex h-full max-h-120 w-[72vw] max-w-75 flex-none cursor-pointer snap-center flex-col items-center justify-center gap-2 rounded-(--pp-radius-3xl) border-2 border-(--pp-base-300) bg-card p-5 text-center aria-pressed:border-(--pp-neutral) aria-pressed:bg-(--pp-primary-soft) aria-pressed:shadow-(--pp-shadow-pixel) disabled:cursor-not-allowed disabled:opacity-50"
          >
            {it.id === value && (
              <Badge variant="secondary" className="absolute top-3 right-3">
                {pickedTag}
              </Badge>
            )}
            {it.disabled && it.disabledTag && (
              <Badge variant="ghost" className="absolute top-3 right-3">
                {it.disabledTag}
              </Badge>
            )}
            {it.media}
            <span className="pp-tile-title text-xl">{it.title}</span>
            {it.sub && <span className="text-sm">{it.sub}</span>}
            {it.body && <span className="text-sm leading-relaxed text-foreground/80">{it.body}</span>}
          </button>
        ))}
      </div>
      <div className="flex flex-none justify-center gap-1.5 pt-2 pb-6" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className={cn("h-2 w-2 rounded-full bg-(--pp-neutral)/25 transition-all", i === at && "w-5 bg-(--pp-neutral)")} />
        ))}
      </div>
    </div>
  )
}
