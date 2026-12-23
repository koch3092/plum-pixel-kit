"use client"

// Plum Pixel recipe — AppShell: the player-side frame, one page in two shells.
// Computer: the dark plum sidebar (shadcn Sidebar) + a 64px top bar + scrolling content.
// Phone held upright: a 48px sticky header + content (max 672px) + a sticky bottom tab bar.
// Fills the viewport by default; pass a height via className (e.g. "h-[540px]") to embed inside a preview or container without escaping it.
import * as React from "react"
import { ChevronLeftIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { PixelIcon } from "@/components/plum/pixel-icon"
import { LayoutScope, useMobileLayout } from "@/components/plum/use-mobile-layout"

export type NavItem = {
  key: string
  label: React.ReactNode
  /** A PixelIcon name, or your own node. */
  icon?: string | React.ReactNode
  /** Places under this one; listed under it while it is the current place. */
  menu?: { key: string; label: React.ReactNode }[]
}

const icon = (i: NavItem["icon"]) => (typeof i === "string" ? <PixelIcon name={i} /> : i)

export function AppShell({
  title,
  nav,
  tabs,
  active,
  activeSub,
  onNavigate,
  brand,
  me,
  right,
  mobileRight,
  onBack,
  withActionBar,
  layout = "auto",
  className,
  children,
}: {
  title: React.ReactNode
  /** Sidebar places (computer). */
  nav: NavItem[]
  /** Tab bar places (phone), 3–5. Defaults to the first five of `nav`. */
  tabs?: NavItem[]
  /** Key of the current place (in nav and tabs). */
  active: string
  activeSub?: string
  onNavigate: (key: string, sub?: string) => void
  brand?: { mark?: React.ReactNode; name: React.ReactNode; sub?: React.ReactNode; onClick?: () => void }
  /** The account at the bottom of the sidebar. */
  me?: { avatar: React.ReactNode; title: React.ReactNode; sub?: React.ReactNode; active?: boolean; onClick?: () => void }
  /** Right end of the computer top bar (LiveChip, ID, account). */
  right?: React.ReactNode
  /** Right end of the phone header: at most three small controls. */
  mobileRight?: React.ReactNode
  /** Phone: a ‹ before the title (a page one level under a tab). */
  onBack?: () => void
  /** Phone: leave room for an ActionBar above the tab bar. */
  withActionBar?: boolean
  /** auto follows the window; desktop / mobile force one (previews). */
  layout?: "auto" | "desktop" | "mobile"
  /** Height override when embedding inside a bounded frame (e.g. "h-[540px]"). Defaults to full viewport. */
  className?: string
  children: React.ReactNode
}) {
  const auto = useMobileLayout()
  const mobile = layout === "mobile" || (layout !== "desktop" && auto)

  if (mobile) {
    const shell = (
      <div
        data-slot="mobile-shell"
        className={cn(
          "flex min-h-dvh flex-col bg-background",
          className && "min-h-0 overflow-y-auto",
          className
        )}
      >
        <header className="sticky top-0 z-(--pp-z-bar) flex h-(--pp-mobile-header-height) flex-none items-center justify-between gap-2 border-b-2 border-(--pp-line) bg-card px-3">
          <div className="flex min-w-0 items-center">
            {onBack && (
              <Button variant="ghost" size="icon-sm" className="-ml-2" onClick={onBack} aria-label="返回">
                <ChevronLeftIcon className="size-5" />
              </Button>
            )}
            <h1 className="pp-page-title-mobile truncate">{title}</h1>
          </div>
          {mobileRight && <div className="flex flex-none items-center gap-1.5">{mobileRight}</div>}
        </header>
        <main className={cn("flex-1 px-3 pt-3 pb-6", withActionBar && "pb-20")}>
          <div className="mx-auto w-full max-w-(--pp-mobile-content-max)">{children}</div>
        </main>
        <TabBar items={tabs ?? nav.slice(0, 5)} active={active} onNavigate={(k) => onNavigate(k)} />
      </div>
    )
    return layout === "mobile" ? <LayoutScope layout="mobile">{shell}</LayoutScope> : shell
  }

  return (
    <SidebarProvider
      className={cn("h-dvh min-h-0 overflow-hidden", className)}
      style={{ "--sidebar-width": "var(--pp-sidebar-width)" } as React.CSSProperties}
    >
      <Sidebar collapsible="none" className="h-full flex-none overflow-y-auto px-3 py-4">
        {brand && (
          <SidebarHeader className="mb-4 p-0">
            <button type="button" onClick={brand.onClick} className="flex cursor-pointer items-center gap-2 px-2 text-left">
              {brand.mark && <span className="flex rounded-(--pp-radius-lg) bg-card p-1">{brand.mark}</span>}
              <span>
                <span className="block text-lg leading-7 font-black tracking-wider">{brand.name}</span>
                {brand.sub && <span className="block text-[11px] opacity-60">{brand.sub}</span>}
              </span>
            </button>
          </SidebarHeader>
        )}
        <SidebarContent>
          <SidebarGroup className="p-0">
            <SidebarMenu>
              {nav.map((n) => (
                <SidebarMenuItem key={n.key}>
                  <SidebarMenuButton isActive={n.key === active} onClick={() => onNavigate(n.key)}>
                    {icon(n.icon)}
                    <span className="flex-1">{n.label}</span>
                  </SidebarMenuButton>
                  {n.menu && n.key === active && (
                    <SidebarMenuSub className="mt-1">
                      {n.menu.map((m) => (
                        <SidebarMenuSubItem key={m.key}>
                          <SidebarMenuSubButton
                            isActive={m.key === activeSub}
                            onClick={() => onNavigate(n.key, m.key)}
                            className="cursor-pointer"
                          >
                            {m.label}
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        {me && (
          <SidebarFooter className="p-0">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" isActive={me.active} onClick={me.onClick}>
                  {me.avatar}
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{me.title}</span>
                    {me.sub && <span className="block truncate text-xs opacity-70">{me.sub}</span>}
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        )}
      </Sidebar>
      <SidebarInset className="min-h-0 min-w-0 overflow-hidden">
        <header className="flex h-(--pp-topbar-height) flex-none items-center justify-between gap-3 border-b-2 border-(--pp-line) bg-card px-6">
          <h1 className="pp-page-title min-w-0 truncate whitespace-nowrap">{title}</h1>
          {right && <div className="flex shrink-0 items-center gap-2.5">{right}</div>}
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-6 pb-16">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}

/** The phone's bottom tab bar (3–5 places): pixel icon in a pill, the current one in primary. */
export function TabBar({
  items,
  active,
  onNavigate,
  className,
}: {
  items: NavItem[]
  active: string
  onNavigate: (key: string) => void
  className?: string
}) {
  return (
    <nav
      data-slot="tab-bar"
      className={cn(
        "sticky inset-x-0 bottom-0 z-(--pp-z-bar) grid h-(--pp-tabbar-height) flex-none grid-cols-[repeat(var(--pp-tabs),minmax(0,1fr))] border-t-2 border-(--pp-line) bg-card",
        className
      )}
      style={{ "--pp-tabs": items.length } as React.CSSProperties}
    >
      {items.map((t) => (
        <button
          key={t.key}
          type="button"
          aria-current={t.key === active ? "page" : undefined}
          onClick={() => onNavigate(t.key)}
          className="group flex cursor-pointer flex-col items-center justify-center gap-0.5 text-xs opacity-70 aria-[current=page]:font-bold aria-[current=page]:opacity-100"
        >
          <span className="flex h-6 w-12 items-center justify-center rounded-full group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground">
            {icon(t.icon)}
          </span>
          {t.label}
        </button>
      ))}
    </nav>
  )
}

/** The account in the top bar's right end: avatar, name over a level badge. */
export function UserChip({ avatar, name, badge, onClick }: { avatar: React.ReactNode; name: React.ReactNode; badge?: React.ReactNode; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex shrink-0 cursor-pointer items-center gap-2 rounded-(--pp-radius-xl) px-2 py-1 text-left whitespace-nowrap hover:bg-muted">
      {avatar}
      <span>
        <span className="block text-sm leading-tight font-bold">{name}</span>
        {badge}
      </span>
    </button>
  )
}
