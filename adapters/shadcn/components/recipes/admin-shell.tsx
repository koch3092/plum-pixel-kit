// Plum Pixel recipe — AdminShell: the back-office frame. Dark plum header, a light square-cornered menu,
// content up to 1200px. Computers only (on a phone show a FullscreenNotice: "请使用电脑浏览器打开").
import * as React from "react"

import { cn } from "@/lib/utils"
import { LineIcon } from "@/components/plum/pixel-icon"

export type AdminNavItem = {
  key: string
  label: React.ReactNode
  /** A LineIcon name, or your own node (a lucide icon). */
  icon?: string | React.ReactNode
  href?: string
}

export function AdminShell({
  mark,
  title,
  badges,
  right,
  nav,
  active,
  onNavigate,
  navFooter,
  className,
  children,
}: {
  /** A small mark (28px) before the product name. */
  mark?: React.ReactNode
  title: React.ReactNode
  /** Badges after the title (演示数据). */
  badges?: React.ReactNode
  /** Header right: the identity switcher, the role badge. */
  right?: React.ReactNode
  nav: AdminNavItem[]
  active: string
  onNavigate?: (key: string) => void
  /** Small print at the bottom of the menu. */
  navFooter?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <div data-slot="admin-shell" className={cn("flex min-h-full flex-col bg-background", className)}>
      <header className="sticky top-0 z-(--pp-z-float) flex h-(--pp-admin-header-height) flex-none items-center gap-3 border-b-2 border-(--pp-neutral) bg-(--pp-neutral) px-6 text-(--pp-neutral-content)">
        {mark}
        <h1 className="text-lg leading-7 font-bold tracking-wide text-(--pp-base-100)">{title}</h1>
        {badges}
        {right && <div className="ml-auto flex items-center gap-2">{right}</div>}
      </header>
      <div className="flex flex-1">
        <nav
          data-slot="admin-nav"
          aria-label="后台导航"
          className="sticky top-(--pp-admin-header-height) h-[calc(100vh-var(--pp-admin-header-height))] w-(--pp-admin-nav-width) flex-none self-start border-r-2 border-(--pp-line) bg-card p-3"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {nav.map((n) => (
              <li key={n.key}>
                <a
                  href={n.href ?? `#${n.key}`}
                  aria-current={n.key === active ? "page" : undefined}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate(n.key)
                    }
                  }}
                  className="flex cursor-pointer items-center gap-3 px-4 py-3 text-current no-underline transition-colors hover:bg-foreground/10 aria-[current=page]:bg-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary-foreground"
                >
                  {typeof n.icon === "string" ? <LineIcon name={n.icon} /> : n.icon}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          {navFooter && <div className="absolute inset-x-4 bottom-4 text-xs leading-relaxed text-(--pp-ink-subtle)">{navFooter}</div>}
        </nav>
        <main className="min-w-0 flex-1 p-8">
          <div className="mx-auto max-w-(--pp-admin-content-max)">{children}</div>
        </main>
      </div>
    </div>
  )
}
