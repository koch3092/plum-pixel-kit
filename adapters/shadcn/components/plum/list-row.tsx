// Plum Pixel — ListRow: one person or thing in a list (friends, requests, search results), over shadcn's Item.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"

/** Rows divided by base-200 hairlines. */
export function List({ className, ...props }: React.ComponentProps<typeof ItemGroup>) {
  return <ItemGroup className={cn("gap-0 *:not-first:border-t *:not-first:border-t-(--pp-base-200)", className)} {...props} />
}

export function ListRow({
  media,
  title,
  titleExtra,
  sub,
  meta,
  actions,
  className,
}: {
  media?: React.ReactNode
  title: React.ReactNode
  /** After the title on the same line: a StatusDot. */
  titleExtra?: React.ReactNode
  /** Mono line under the title (个人ID 23571113). */
  sub?: React.ReactNode
  /** Another line: level badges, a time. */
  meta?: React.ReactNode
  /** Buttons on the right (sm). */
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <Item className={cn("rounded-none border-0 px-0 py-3 mobile:gap-2 mobile:py-2.5", className)}>
      {media && <ItemMedia>{media}</ItemMedia>}
      <ItemContent className="min-w-0">
        <ItemTitle className="w-full text-base">
          <span className="truncate">{title}</span>
          {titleExtra}
        </ItemTitle>
        {sub && <ItemDescription className="font-mono text-xs text-(--pp-ink-subtle)">{sub}</ItemDescription>}
        {meta && <div className="mt-0.5">{meta}</div>}
      </ItemContent>
      {actions && <ItemActions>{actions}</ItemActions>}
    </Item>
  )
}
