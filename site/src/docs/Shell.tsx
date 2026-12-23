import * as React from "react"
import { Columns2Icon, ExternalLinkIcon, MenuIcon, MonitorIcon, SearchIcon, SmartphoneIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { PixelArt, PixelIcon } from "@/components/plum/pixel-icon"
import { TOKENS } from "@/generated/catalog-data"
import { CATALOG, CATEGORIES } from "./catalog"
import { useRouter } from "./router"
import { type PreviewViewport, useSettings } from "./settings"

const FOUNDATION_LINKS = [
  { slug: "principles", label: "基本规矩与文案习惯" },
  { slug: "colors", label: `颜色表 (${TOKENS.color.tokens.length})` },
  { slug: "typography", label: "字体与字号" },
  { slug: "sizing", label: "尺寸 · 圆角 · 阴影" },
  { slug: "icons", label: "像素图标与头像" },
  { slug: "layout", label: "电脑与手机双端布局" },
]

function NavTree({ onPick }: { onPick?: () => void }) {
  const { path, navigate } = useRouter()
  const go = (to: string) => {
    navigate(to)
    onPick?.()
  }

  const itemCls = (active: boolean) =>
    `flex w-full cursor-pointer items-center justify-between gap-2 rounded-(--pp-radius-xl) px-3 py-2 text-left text-sm transition-colors ${
      active
        ? "bg-(--pp-primary) font-bold text-(--pp-primary-content) shadow-(--pp-shadow-pixel-sm)"
        : "text-(--pp-neutral-content)/88 hover:bg-(--pp-neutral-focus) hover:text-white"
    }`

  return (
    <div className="space-y-5 pb-8">
      <div>
        <div className="mb-1.5 px-3 text-xs font-bold tracking-wider text-(--pp-neutral-content)/55 uppercase">
          开始使用
        </div>
        <div className="space-y-1">
          <button type="button" onClick={() => go("/")} className={itemCls(path === "/")}>
            <span className="flex items-center gap-2.5">
              <PixelIcon name="target" />
              首页总览
            </span>
          </button>
          <button type="button" onClick={() => go("/getting-started")} className={itemCls(path === "/getting-started")}>
            <span className="flex items-center gap-2.5">
              <PixelIcon name="login" />
              怎么接入项目
            </span>
          </button>
          <button type="button" onClick={() => go("/blocks")} className={itemCls(path === "/blocks" || path.startsWith("/blocks/"))}>
            <span className="flex items-center gap-2.5">
              <PixelIcon name="compass" />
              现成页面模板
            </span>
            <span className="rounded-full bg-white/15 px-1.5 py-0.2 font-mono text-[10px] font-bold">
              {CATALOG.filter((c) => c.layer === "recipe").length}
            </span>
          </button>
        </div>
      </div>

      <div>
        <div className="mb-1.5 px-3 text-xs font-bold tracking-wider text-(--pp-neutral-content)/55 uppercase">
          配色与尺寸规范
        </div>
        <div className="space-y-0.5">
          {FOUNDATION_LINKS.map((f) => {
            const to = `/foundations/${f.slug}`
            const active = path === to || (path === "/foundations" && f.slug === "principles")
            return (
              <button key={f.slug} type="button" onClick={() => go(to)} className={itemCls(active)}>
                <span className="truncate">{f.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between px-3">
          <span className="text-xs font-bold tracking-wider text-(--pp-neutral-content)/55 uppercase">
            组件目录
          </span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-(--pp-neutral-content)">
            {CATALOG.length}
          </span>
        </div>
        <div className="mb-2">
          <button type="button" onClick={() => go("/components")} className={itemCls(path === "/components")}>
            <span className="flex items-center gap-2.5">
              <PixelIcon name="grid" />
              全部组件列表
            </span>
          </button>
        </div>

        <div className="space-y-3.5">
          {CATEGORIES.map((cat) => {
            const items = CATALOG.filter((c) => c.category === cat.id)
            return (
              <div key={cat.id}>
                <div className="mb-1 flex items-center gap-1.5 px-3 text-xs font-bold text-(--pp-secondary)">
                  <PixelIcon name={cat.icon} size={12} />
                  <span>{cat.label}</span>
                  <span className="ml-auto font-mono text-[11px] opacity-70">{items.length}</span>
                </div>
                <div className="space-y-0.5">
                  {items.map((comp) => {
                    const to = `/components/${comp.slug}`
                    const active = path === to
                    return (
                      <button
                        key={comp.slug}
                        type="button"
                        onClick={() => go(to)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-(--pp-radius-lg) px-3 py-1.5 text-left text-xs transition-colors ${
                          active
                            ? "bg-(--pp-primary) font-bold text-(--pp-primary-content)"
                            : "text-(--pp-neutral-content)/80 hover:bg-(--pp-neutral-focus) hover:text-white"
                        }`}
                      >
                        <span className="truncate">
                          {comp.title.split(" · ")[0]}
                          <span className={`ml-1.5 ${active ? "opacity-80" : "opacity-55"}`}>{comp.zhTitle}</span>
                        </span>
                        {comp.layer !== "ui" && (
                          <span
                            className={`shrink-0 rounded px-1 py-0.2 text-[10px] font-bold ${
                              active ? "bg-black/15 text-(--pp-primary-content)" : "bg-white/12 text-(--pp-cream)"
                            }`}
                          >
                            {comp.layer === "plum" ? "扩展" : "模板"}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function DocsShell({ children }: { children: React.ReactNode }) {
  const { path, navigate } = useRouter()
  const { base, setBase, viewport, setViewport } = useSettings()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const searchResults = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const compMatches = CATALOG.filter(
      (c) =>
        !q ||
        c.slug.includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.zhTitle.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q)
    ).slice(0, 12)

    const tokenMatches = q
      ? TOKENS.color.tokens
          .filter((t) => t.name.toLowerCase().includes(q) || t.value.toLowerCase().includes(q) || t.usage.toLowerCase().includes(q))
          .slice(0, 5)
      : []

    return { compMatches, tokenMatches }
  }, [query])

  const vpOptions: { id: PreviewViewport; label: string; icon: React.ReactNode }[] = [
    { id: "desktop", label: "电脑端 40px", icon: <MonitorIcon className="size-3.5" /> },
    { id: "mobile", label: "手机端 48px", icon: <SmartphoneIcon className="size-3.5" /> },
    { id: "split", label: "双端对照", icon: <Columns2Icon className="size-3.5" /> },
  ]

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Deep Plum Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-none lg:flex-col border-r-2 border-(--pp-neutral) bg-(--pp-neutral) text-(--pp-neutral-content)">
        <div className="sticky top-0 flex h-screen flex-col">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex cursor-pointer items-center gap-2.5 text-left"
            >
              <span className="flex size-9 items-center justify-center rounded-(--pp-radius-xl) border-2 border-(--pp-primary) bg-(--pp-neutral-focus)">
                <PixelArt art="planet" size={26} />
              </span>
              <span>
                <span className="block text-base font-black text-white leading-tight">Plum Pixel</span>
                <span className="block font-mono text-[11px] text-(--pp-neutral-content)/65">
                  共 {CATALOG.length} 个组件与页面
                </span>
              </span>
            </button>
          </div>

          <div className="px-3 pt-3 pb-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex w-full cursor-pointer items-center justify-between rounded-(--pp-radius-btn) border border-white/20 bg-black/25 px-3.5 py-2 text-xs text-(--pp-neutral-content)/80 hover:border-white/40 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <SearchIcon className="size-3.5" />
                搜索组件 / Token…
              </span>
              <span className="font-mono text-[11px] opacity-75">⌘K</span>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-2.5 pt-2">
            <NavTree />
          </nav>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent side="left" className="w-72 border-r-2 border-(--pp-neutral) bg-(--pp-neutral) p-0 text-(--pp-neutral-content)">
          <SheetHeader className="border-b border-white/10 p-4">
            <SheetTitle className="flex items-center gap-2.5 text-white">
              <PixelArt art="planet" size={24} />
              Plum Pixel 文档导航
            </SheetTitle>
          </SheetHeader>
          <div className="h-[calc(100dvh-65px)] overflow-y-auto p-3">
            <NavTree onPick={() => setMobileNavOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b-2 border-(--pp-line) bg-(--pp-base-100) px-4 lg:px-8">
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="icon-sm"
              className="lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              aria-label="打开导航菜单"
            >
              <MenuIcon />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSearchOpen(true)}
              className="gap-2"
            >
              <SearchIcon className="size-3.5" />
              <span>搜索组件…</span>
              <Kbd className="hidden sm:inline-flex">⌘K</Kbd>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {/* Viewport Switcher */}
            <div className="hidden md:inline-flex items-center rounded-(--pp-radius-btn) border border-(--pp-neutral)/25 bg-(--pp-base-200) p-0.5">
              {vpOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setViewport(opt.id)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-(--pp-radius-btn) px-2.5 py-1 text-xs font-bold transition-colors ${
                    viewport === opt.id
                      ? "border border-(--pp-neutral) bg-(--pp-primary) text-(--pp-primary-content)"
                      : "text-(--pp-ink-muted) hover:text-foreground"
                  }`}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Base UI / Radix Switcher */}
            <div className="inline-flex items-center rounded-(--pp-radius-btn) border border-(--pp-neutral)/25 bg-(--pp-base-200) p-0.5">
              {(["base", "radix"] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBase(b)}
                  className={`cursor-pointer rounded-(--pp-radius-btn) px-2.5 py-1 text-xs font-bold transition-colors ${
                    base === b
                      ? "border border-(--pp-neutral) bg-(--pp-neutral) text-(--pp-neutral-content)"
                      : "text-(--pp-ink-muted) hover:text-foreground"
                  }`}
                >
                  {b === "base" ? "Base UI" : "Radix"}
                </button>
              ))}
            </div>

            <Button asChild variant="secondary" size="sm" className="hidden sm:inline-flex">
              <a href="https://github.com/koch3092/plum-pixel-kit" target="_blank" rel="noreferrer">
                GitHub
                <ExternalLinkIcon className="size-3.5" />
              </a>
            </Button>
          </div>
        </header>

        <main
          className={`mx-auto w-full flex-1 px-4 py-8 lg:px-8 ${
            path.startsWith("/blocks") || path.startsWith("/components/admin-") ? "max-w-7xl" : "max-w-6xl"
          }`}
        >
          {children}
        </main>

        <footer className="border-t-2 border-(--pp-line) bg-(--pp-base-100) px-4 py-5 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-(--pp-ink-muted)">
            <div className="flex items-center gap-2">
              <PixelArt art="planet" size={18} />
              <span className="font-bold text-foreground">Plum Pixel</span>
              <span>· 基于 shadcn/ui 的轻像素风 React 组件库</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span>代码直接装进项目（支持 Base UI 与 Radix，另附 Ant Design 6 适配器）</span>
              <a
                href="./llms.txt"
                target="_blank"
                rel="noreferrer"
                className="font-mono font-bold text-foreground underline underline-offset-4 hover:text-primary"
              >
                llms.txt
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Command Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>快速查找组件与设计 Token</DialogTitle>
          </DialogHeader>
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入组件名（如 Button、按钮、SwipeSheet、Switch）或颜色 Token…"
          />
          <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
            <div>
              <div className="mb-1.5 text-xs font-bold text-(--pp-ink-muted)">
                组件 ({searchResults.compMatches.length})
              </div>
              <div className="space-y-1">
                {searchResults.compMatches.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => {
                      navigate(`/components/${c.slug}`)
                      setSearchOpen(false)
                      setQuery("")
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-(--pp-radius-xl) border border-transparent bg-(--pp-base-200)/60 px-3 py-2 text-left hover:border-(--pp-neutral) hover:bg-(--pp-primary-soft)"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold">
                        {c.title} <span className="font-normal text-(--pp-ink-muted)">· {c.zhTitle}</span>
                      </div>
                      <div className="truncate text-xs text-(--pp-ink-subtle)">{c.summary}</div>
                    </div>
                    <Badge variant={c.layer === "plum" ? "pink" : c.layer === "recipe" ? "accent" : "secondary"}>
                      {c.layer === "plum" ? "扩展组件" : c.layer === "recipe" ? "整页模板" : "基础组件"}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            {searchResults.tokenMatches.length > 0 && (
              <div>
                <div className="mb-1.5 text-xs font-bold text-(--pp-ink-muted)">颜色 Token</div>
                <div className="space-y-1">
                  {searchResults.tokenMatches.map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => {
                        navigate("/foundations/colors")
                        setSearchOpen(false)
                        setQuery("")
                      }}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-(--pp-radius-xl) bg-(--pp-base-200)/60 px-3 py-2 text-left hover:bg-(--pp-primary-soft)"
                    >
                      <span
                        className="size-5 shrink-0 rounded border border-(--pp-neutral)"
                        style={{ background: t.value }}
                      />
                      <span className="font-mono text-xs font-bold">--{t.name}</span>
                      <span className="truncate text-xs text-(--pp-ink-subtle)">{t.usage}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
