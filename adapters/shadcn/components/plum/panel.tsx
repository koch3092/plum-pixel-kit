// Plum Pixel — Panel: the card every page is built from, as a shortcut over shadcn's Card.
// <Panel title="今天" extra={<Button size="sm">…</Button>}>…</Panel>
import * as React from "react"

import { cn } from "@/lib/utils"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Panel({
  title,
  extra,
  size = "md",
  flush,
  shadow = "pixel",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** Section title (16px bold). */
  title?: React.ReactNode
  /** Right end of the title row: a toggle group, a link, a badge. */
  extra?: React.ReactNode
  /** md: 20px padding (player pages) · lg: 24px (admin forms and charts). */
  size?: "md" | "lg"
  /** No padding and clipped corners: a table fills the card (the title row keeps its padding). */
  flush?: boolean
  /** "pixel-sm" for a denser card (admin KPI rows). */
  shadow?: "pixel" | "pixel-sm"
}) {
  return (
    <Card
      className={cn(
        size === "lg" && "[--card-spacing:--spacing(6)] mobile:[--card-spacing:--spacing(3)]",
        shadow === "pixel-sm" && "shadow-(--pp-shadow-pixel-sm)",
        flush && "gap-0 pb-0",
        className
      )}
      {...props}
    >
      {(title || extra) && (
        <CardHeader className={cn(flush && "pb-(--card-spacing)")}>
          {title && <CardTitle>{title}</CardTitle>}
          {extra && <CardAction className="self-center">{extra}</CardAction>}
        </CardHeader>
      )}
      <CardContent className={cn(flush && "px-0")}>{children}</CardContent>
    </Card>
  )
}

/** A flat note inside a panel: base-200, 12px corners, 14px text. */
export function Inset({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-(--pp-radius-xl) bg-muted p-3 text-sm", className)} {...props} />
}
