import * as React from "react"
import { ArrowRightIcon, ShuffleIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PixelIcon } from "@/components/plum/pixel-icon"
import { CATALOG, CATEGORIES, type CategoryId, type ComponentLayer } from "../catalog"
import { useRouter } from "../router"

export function ComponentsIndexPage() {
  const { path, navigate } = useRouter()
  const urlCat = React.useMemo(() => {
    const qIdx = path.indexOf("?")
    if (qIdx < 0) return "all"
    const sp = new URLSearchParams(path.slice(qIdx + 1))
    return (sp.get("cat") as CategoryId | null) ?? "all"
  }, [path])

  const [query, setQuery] = React.useState("")
  const [catFilter, setCatFilter] = React.useState<CategoryId | "all">(urlCat)
  const [layerFilter, setLayerFilter] = React.useState<ComponentLayer | "all">("all")

  React.useEffect(() => {
    setCatFilter(urlCat)
  }, [urlCat])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return CATALOG.filter((c) => {
      if (catFilter !== "all" && c.category !== catFilter) return false
      if (layerFilter !== "all" && c.layer !== layerFilter) return false
      if (!q) return true
      return (
        c.slug.includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.zhTitle.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q)
      )
    })
  }, [query, catFilter, layerFilter])

  const surpriseMe = () => {
    const pick = CATALOG[Math.floor(Math.random() * CATALOG.length)]
    if (pick) navigate(`/components/${pick.slug}`)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="default">Components Catalog</Badge>
            <Badge variant="secondary">共 {CATALOG.length} 项</Badge>
          </div>
          <h1 className="mt-2 text-3xl font-black">全部组件画廊</h1>
          <p className="mt-1.5 text-sm text-(--pp-ink-muted)">
            涵盖 {CATALOG.filter((c) => c.layer === "ui").length} 个 Plum 风格化 shadcn 基础组件、
            {CATALOG.filter((c) => c.layer === "plum").length} 个 Plum 原创组合组件与{" "}
            {CATALOG.filter((c) => c.layer === "recipe").length} 套跨设备页面级模板配方 (Blocks)。
          </p>
        </div>

        <Button variant="cream" size="sm" onClick={surpriseMe}>
          <ShuffleIcon />
          随机逛一个组件
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="space-y-3 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4 shadow-(--pp-shadow-pixel-sm)">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索组件英文名、中文名或用途（如 Button、表格、SwipeSheet、图标）…"
            className="flex-1"
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: `全部 (${CATALOG.length})` },
                { id: "ui", label: `shadcn UI (${CATALOG.filter((c) => c.layer === "ui").length})` },
                { id: "plum", label: `Plum 组合 (${CATALOG.filter((c) => c.layer === "plum").length})` },
                { id: "recipe", label: `页面模板 (${CATALOG.filter((c) => c.layer === "recipe").length})` },
              ] as const
            ).map((lf) => (
              <Button
                key={lf.id}
                size="sm"
                variant={layerFilter === lf.id ? "ink" : "secondary"}
                onClick={() => setLayerFilter(lf.id)}
              >
                {lf.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <Button
            size="xs"
            variant={catFilter === "all" ? "default" : "outline"}
            onClick={() => setCatFilter("all")}
          >
            全部分类
          </Button>
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              size="xs"
              variant={catFilter === cat.id ? "default" : "outline"}
              onClick={() => setCatFilter(cat.id)}
            >
              <PixelIcon name={cat.icon} size={12} />
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Grouped Component Cards */}
      {CATEGORIES.map((cat) => {
        const items = filtered.filter((c) => c.category === cat.id)
        if (!items.length) return null
        return (
          <section key={cat.id} className="space-y-3">
            <div className="flex items-center gap-2 border-b-2 border-(--pp-line) pb-2">
              <PixelIcon name={cat.icon} size={20} />
              <h2 className="text-lg font-black">{cat.label}</h2>
              <Badge variant="secondary">{items.length}</Badge>
              <span className="text-xs text-(--pp-ink-muted)">{cat.description}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((comp) => (
                <button
                  key={comp.slug}
                  type="button"
                  onClick={() => navigate(`/components/${comp.slug}`)}
                  className="group flex cursor-pointer flex-col justify-between rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4 text-left shadow-(--pp-shadow-pixel-sm) transition-[transform,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-(--pp-paper-hover) hover:shadow-(--pp-shadow-pixel) active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-base font-black text-foreground">{comp.title}</div>
                        <div className="text-xs font-bold text-(--pp-ink-muted)">{comp.zhTitle}</div>
                      </div>
                      <Badge
                        variant={
                          comp.layer === "plum" ? "pink" : comp.layer === "recipe" ? "accent" : "secondary"
                        }
                      >
                        {comp.layer === "plum" ? "Plum 组合" : comp.layer === "recipe" ? "页面模板" : "shadcn UI"}
                      </Badge>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-(--pp-ink-muted)">{comp.summary}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-(--pp-base-200) pt-2.5 text-xs">
                    <code className="font-mono text-[11px] text-(--pp-ink-subtle)">@plum/{comp.slug}</code>
                    <span className="inline-flex items-center gap-1 font-bold text-foreground group-hover:translate-x-0.5 transition-transform">
                      实时预览 <ArrowRightIcon className="size-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
