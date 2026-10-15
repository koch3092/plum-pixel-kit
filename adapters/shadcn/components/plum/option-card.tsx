"use client"

// Plum Pixel — OptionCard: one choice in a grid of choices (modes, plans, companions).
// Unpicked: a faint base-300 rim. Picked: ink rim, primary-soft fill, the small hard shadow.
// For a form field with a radio inside, shadcn's Field + RadioGroup choice card gets the same look.
import * as React from "react"

import { cn } from "@/lib/utils"

export function OptionCard({
  title,
  description,
  extra,
  media,
  selected,
  disabled,
  corner,
  onSelect,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "onSelect"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** Right end of the title row: a small icon button (说明书). */
  extra?: React.ReactNode
  /** A picture on the left (a PixelAvatar): the card lays out in a row. */
  media?: React.ReactNode
  selected?: boolean
  /** Shown but not pickable (60%); say why with `corner`. */
  disabled?: boolean
  /** A small badge on the top edge (规则待定). */
  corner?: React.ReactNode
  onSelect?: () => void
}) {
  const text = (
    <>
      <span className="flex items-center justify-between gap-1">
        <span className="truncate font-bold">{title}</span>
        {extra}
      </span>
      {description && <span className="mt-1 block text-xs text-muted-foreground">{description}</span>}
      {children}
    </>
  )
  return (
    <div
      role="button"
      data-slot="option-card"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={!!selected}
      aria-disabled={disabled || undefined}
      className={cn(
        "relative block w-full cursor-pointer rounded-(--pp-radius-xl) border-2 border-(--pp-base-300) bg-card p-3 text-left transition-[border-color,background-color,box-shadow] duration-(--pp-duration-hover) hover:border-(--pp-neutral)/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pp-neutral-focus) aria-pressed:border-(--pp-neutral) aria-pressed:bg-(--pp-primary-soft) aria-pressed:shadow-(--pp-shadow-pixel-sm) aria-disabled:cursor-not-allowed aria-disabled:opacity-60 aria-disabled:hover:border-(--pp-base-300)",
        className
      )}
      onClick={() => !disabled && onSelect?.()}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !disabled) {
          e.preventDefault()
          onSelect?.()
        }
      }}
      {...props}
    >
      {media ? (
        <span className="flex items-center gap-3">
          {media}
          <span className="min-w-0 flex-1">{text}</span>
        </span>
      ) : (
        text
      )}
      {corner && <span className="absolute -top-2 right-2">{corner}</span>}
    </div>
  )
}

/** A labelled grid of OptionCards: `columns` on a computer (4), always 2 on a phone. */
export function OptionGroup({
  label,
  columns = 4,
  className,
  children,
}: {
  label?: React.ReactNode
  columns?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <div data-slot="option-group" className={cn("not-first:mt-4", className)}>
      {label && <div className="mb-2 text-sm font-bold text-muted-foreground">{label}</div>}
      <div
        className="grid grid-cols-[repeat(var(--pp-cols),minmax(0,1fr))] gap-3 mobile:grid-cols-2 mobile:gap-2"
        style={{ "--pp-cols": columns } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  )
}
