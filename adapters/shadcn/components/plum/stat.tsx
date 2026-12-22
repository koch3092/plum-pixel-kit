// Plum Pixel — numbers: flat stat tiles inside a panel, and KPI cards for dashboards.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

/** A flat number tile (base-200, centred). Put three in StatTiles. */
export function StatTile({
  label,
  value,
  mobileValue,
  className,
}: {
  label: React.ReactNode
  value: React.ReactNode
  /** On a phone the value can be written shorter ("24-28-3" for "24胜28负3和"). */
  mobileValue?: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="stat-tile" className={cn("rounded-(--pp-radius-2xl) bg-muted p-4 text-center mobile:rounded-(--pp-radius-xl) mobile:px-1 mobile:py-2", className)}>
      <div className="text-xs text-(--pp-ink-subtle)">{label}</div>
      <div className="pp-stat mobile:text-2xl mobile:leading-8">
        {mobileValue === undefined ? (
          value
        ) : (
          <>
            <span className="mobile:hidden">{value}</span>
            <span className="hidden mobile:inline">{mobileValue}</span>
          </>
        )}
      </div>
    </div>
  )
}

/** Three stat tiles in a row. */
export function StatTiles({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid grid-cols-3 gap-4 mobile:gap-2", className)} {...props} />
}

/** A KPI card: label (with an optional badge), a 30px 900 number (pp-stat, same as StatTile), one line of context. */
export function StatCard({
  label,
  value,
  note,
  tag,
  className,
}: {
  label: React.ReactNode
  value: React.ReactNode
  note?: React.ReactNode
  /** A badge after the label ("演示"). */
  tag?: React.ReactNode
  className?: string
}) {
  return (
    <Card data-slot="stat-card" className={cn("gap-1 px-5 shadow-(--pp-shadow-pixel-sm)", className)}>
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        {label}
        {tag}
      </p>
      <p className="pp-stat tabular-nums">{value}</p>
      {note && <p className="text-xs text-(--pp-ink-subtle)">{note}</p>}
    </Card>
  )
}
