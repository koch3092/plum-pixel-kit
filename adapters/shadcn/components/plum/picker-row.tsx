// Plum Pixel — PickerRow: on a phone, a grid of choices collapses to this one row; tap it to open a SwipeSheet.
import * as React from "react"

import { cn } from "@/lib/utils"

export function PickerRow({
  media,
  emptyIcon,
  title,
  sub,
  more = "更换 ›",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "title"> & {
  /** The current choice's picture; leave it out for "none" (a dashed square with `emptyIcon`). */
  media?: React.ReactNode
  emptyIcon?: React.ReactNode
  title: React.ReactNode
  sub?: React.ReactNode
  /** The trailing word. */
  more?: React.ReactNode
}) {
  return (
    <button
      type="button"
      data-slot="picker-row"
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-card p-2 text-left shadow-(--pp-shadow-pixel-sm) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pp-neutral-focus)",
        className
      )}
      {...props}
    >
      {media ?? (
        <span className="flex size-13 flex-none items-center justify-center rounded-(--pp-radius-xl) border-2 border-dashed border-(--pp-base-300)">
          {emptyIcon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate font-bold">{title}</span>
        {sub && <span className="block truncate text-sm">{sub}</span>}
      </span>
      <span className="flex-none text-sm text-(--pp-ink-subtle)">{more}</span>
    </button>
  )
}
