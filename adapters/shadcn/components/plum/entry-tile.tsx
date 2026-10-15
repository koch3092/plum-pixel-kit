// Plum Pixel — EntryTile: a big tappable card that opens a place (the home page's grid of entries).
import * as React from "react"

import { cn } from "@/lib/utils"

export function EntryTile({
  title,
  description,
  art,
  corner,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** Picture area (112px tall; 64px on a phone): pixel art, an image, an AvatarStack. */
  art?: React.ReactNode
  /** Pinned to the top-right corner, outside the button: a NotePin or a count badge. */
  corner?: React.ReactNode
}) {
  return (
    <div data-slot="entry-tile" className="relative h-full">
      <button
        type="button"
        className={cn(
          "flex size-full cursor-pointer flex-col justify-between rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-5 text-left shadow-(--pp-shadow-pixel) transition-[transform,background-color] duration-(--pp-duration-hover) hover:-translate-y-0.5 hover:bg-(--pp-paper-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pp-neutral-focus) mobile:rounded-(--pp-radius-xl) mobile:p-3",
          className
        )}
        {...props}
      >
        <div className="flex h-28 w-full items-center justify-center mobile:h-16">{art}</div>
        <div className="mt-3 mobile:mt-2">
          <div className="pp-tile-title">{title}</div>
          {description && <div className="mt-1 text-sm text-muted-foreground mobile:text-xs">{description}</div>}
        </div>
      </button>
      {corner && <div className="absolute top-3 right-3">{corner}</div>}
    </div>
  )
}
