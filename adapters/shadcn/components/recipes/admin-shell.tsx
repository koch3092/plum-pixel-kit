// Plum Pixel recipe — AdminShell: the back-office frame. Unified dark-plum L-frame (header + left navigation,
// matching the user-facing AppShell sidebar language) framing a warm cream-paper content canvas up to 1200px.
// Computers only (on a phone show a FullscreenNotice: "请使用电脑浏览器打开").
// The shell owns its scrolling: header and menu stay put, only the content scrolls. It fills the viewport by
// default (h-dvh); give it another height through className (h-full, h-[640px]) to put it inside a page or a preview.
// Nothing is sticky or fixed, so it never escapes the box it's in.
import * as React from "react"

import { cn } from "@/lib/utils"
import { LineIcon } from "@/components/plum/pixel-icon"

export type AdminNavItem = {
  key: string
  label: React.ReactNode
  /** A LineIcon name, or your own node (a lucide icon). */
  icon?: string | React.ReactNode
  /** Optional section heading above consecutive items in the same group (e.g. "日常业务" / "系统配置"). */
  group?: string
  /** Optional right-aligned count or status badge. */
  badge?: React.ReactNode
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
  /** Height lives here: h-dvh by default. */
  className?: string
  children: React.ReactNode
}) {
  const sections = React.useMemo(() => {
    const out: { group?: string; items: AdminNavItem[] }[] = []
    for (const item of nav) {
      const last = out[out.length - 1]
      if (last && last.group === item.group) {
        last.items.push(item)
      } else {
        out.push({ group: item.group, items: [item] })
      }
    }
    return out
  }, [nav])

  return (
    <div data-slot="admin-shell" className={cn("flex h-dvh flex-col overflow-hidden bg-background", className)}>
      <header className="flex h-(--pp-admin-header-height) flex-none items-center gap-3 border-b border-white/12 bg-(--pp-neutral) px-6 text-(--pp-neutral-content)">
        {mark}
        <h1 className="text-lg leading-7 font-bold tracking-wide text-(--pp-base-100)">{title}</h1>
        {badges}
        {right && <div className="ml-auto flex items-center gap-2">{right}</div>}
      </header>
      <div className="flex min-h-0 flex-1">
        <nav
          data-slot="admin-nav"
          aria-label="后台导航"
          className="flex w-(--pp-admin-nav-width) flex-none flex-col overflow-y-auto border-r-2 border-(--pp-neutral) bg-(--pp-neutral) p-3 text-(--pp-neutral-content)"
        >
          <div className="space-y-4">
            {sections.map((sec, idx) => (
              <div key={`${sec.group ?? "default"}-${idx}`}>
                {sec.group && (
                  <div className="px-3 pb-1.5 text-[11px] font-bold tracking-wider text-(--pp-neutral-content)/55 uppercase">
                    {sec.group}
                  </div>
                )}
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {sec.items.map((n) => (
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
                        className="flex cursor-pointer items-center gap-3 rounded-(--pp-radius-xl) border-2 border-transparent px-3.5 py-2.5 text-sm text-(--pp-neutral-content)/88 no-underline transition-[background-color,border-color,color,box-shadow] duration-150 hover:bg-(--pp-neutral-focus) hover:text-white aria-[current=page]:border-(--pp-neutral-focus) aria-[current=page]:bg-primary aria-[current=page]:font-bold aria-[current=page]:text-primary-foreground aria-[current=page]:shadow-[2px_2px_0_var(--pp-neutral-focus)]"
                      >
                        {typeof n.icon === "string" ? <LineIcon name={n.icon} size={18} /> : n.icon}
                        <span className="min-w-0 flex-1 truncate">{n.label}</span>
                        {n.badge && <span className="shrink-0">{n.badge}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {navFooter && (
            <div className="mt-auto border-t border-white/12 px-2 pt-3 text-xs leading-relaxed text-(--pp-neutral-content)/60">
              {navFooter}
            </div>
          )}
        </nav>
        <main data-slot="admin-content" className="min-w-0 flex-1 overflow-y-auto p-8">
          <div className="mx-auto max-w-(--pp-admin-content-max)">{children}</div>
        </main>
      </div>
    </div>
  )
}
