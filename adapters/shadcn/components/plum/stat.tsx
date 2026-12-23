// Plum Pixel — numbers: flat stat tiles inside a panel, and KPI cards for dashboards.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

/** A flat number tile (base-200, centred). Put three in StatTiles. Scales fluidly with tile width so units never wrap onto two jagged lines. */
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
    <div
      data-slot="stat-tile"
      className={cn(
        "@container flex min-w-0 flex-col items-center justify-center gap-1 rounded-(--pp-radius-2xl) bg-muted px-3 py-4 text-center mobile:rounded-(--pp-radius-xl) mobile:px-1.5 mobile:py-2.5",
        className
      )}
    >
      <div className="w-full truncate text-xs text-(--pp-ink-subtle)">{label}</div>
      <div className="max-w-full truncate text-[clamp(1.05rem,11cqi,1.875rem)] leading-tight font-black whitespace-nowrap tabular-nums">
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
  return <div className={cn("grid grid-cols-3 items-stretch gap-4 mobile:gap-2", className)} {...props} />
}

/** A KPI card: label (with an optional badge), fluid up-to-30px 900 number, one line of context. */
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
    <Card data-slot="stat-card" className={cn("@container min-w-0 justify-center gap-1 px-5 shadow-(--pp-shadow-pixel-sm) mobile:px-3.5", className)}>
      <p className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <span className="truncate">{label}</span>
        {tag}
      </p>
      <p className="max-w-full truncate text-[clamp(1.25rem,10cqi,1.875rem)] leading-tight font-black whitespace-nowrap tabular-nums">
        {value}
      </p>
      {note && <p className="truncate text-xs text-(--pp-ink-subtle)">{note}</p>}
    </Card>
  )
}
