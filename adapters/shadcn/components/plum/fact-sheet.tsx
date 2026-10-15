// Plum Pixel — FactSheet: the grey label/value grid at the top of a detail view; PageTitle for admin pages.
import * as React from "react"

import { cn } from "@/lib/utils"

export function FactSheet({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="fact-sheet"
      className={cn("grid grid-cols-2 gap-x-8 gap-y-4 rounded-(--pp-radius-2xl) bg-muted p-4", className)}
      {...props}
    />
  )
}

/** One label and value in a FactSheet; `wide` spans both columns. */
export function Fact({ label, wide, children }: { label: React.ReactNode; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn(wide && "col-span-2")}>
      <dt className="text-xs font-medium text-(--pp-ink-subtle)">{label}</dt>
      <dd className="mt-1 text-sm">{children}</dd>
    </div>
  )
}

/** An admin page's title: pink pixel bullet, 24px bold, access badges, one line of context. */
export function PageTitle({
  title,
  badges,
  description,
  meta,
  className,
}: {
  title: React.ReactNode
  /** Badges after the title: what this page lets the current role do (全量 · 可导出). */
  badges?: React.ReactNode
  /** One sentence: what the page is for. */
  description?: React.ReactNode
  /** A small line under it (the current identity and its access). */
  meta?: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="page-title" className={cn("mb-6", className)}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="pp-admin-title flex items-center gap-3">
          <span aria-hidden="true" className="inline-block size-3 border-2 border-(--pp-neutral) bg-(--pp-secondary)" />
          {title}
        </h2>
        {badges}
      </div>
      {description && <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>}
      {meta && <p className="mt-1 text-xs text-(--pp-ink-subtle)">{meta}</p>}
    </div>
  )
}
