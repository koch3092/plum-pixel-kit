import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon, Columns2Icon, MonitorIcon, SmartphoneIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Panel } from "@/components/plum/panel"
import { LayoutScope } from "@/components/plum/use-mobile-layout"
import { CodeBlock, InstallBox } from "../CodeBox"
import {
  CATALOG,
  CATALOG_BY_SLUG,
  CATEGORIES,
  getComponentMarkdown,
  getRegistryItem,
} from "../catalog"
import { DocMarkdown } from "../DocMarkdown"
import { EXAMPLES } from "../examples"
import { useRouter } from "../router"
import { type BaseKind, type PreviewViewport, useSettings } from "../settings"

const WIDE_PREVIEW_SLUGS = new Set([
  "table",
  "charts",
  "notices",
  "list-row",
  "fact-sheet",
  "stat",
  "use-mobile-layout",
  "carousel",
])

function shortTitle(title: string) {
  return title.split(" · ")[0]
}

export function ComponentDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter()
  const { base, viewport, setViewport } = useSettings()
  const [srcBase, setSrcBase] = React.useState<BaseKind>(base)

  React.useEffect(() => {
    setSrcBase(base)
  }, [base])

  const entry = CATALOG_BY_SLUG.get(slug)
  if (!entry) {
    return (
      <Panel title="未找到该组件">
        <p className="text-sm text-(--pp-ink-muted)">没有找到名为 <code>{slug}</code> 的组件。</p>
        <Button className="mt-4" onClick={() => navigate("/components")}>返回组件总览</Button>
      </Panel>
    )
  }

  const idx = CATALOG.findIndex((c) => c.slug === entry.slug)
  const prev = idx > 0 ? CATALOG[idx - 1] : null
  const next = idx >= 0 && idx < CATALOG.length - 1 ? CATALOG[idx + 1] : null
  const cat = CATEGORIES.find((c) => c.id === entry.category)
  const regItem = getRegistryItem(entry.slug)
  const md = getComponentMarkdown(entry)
  const ex = EXAMPLES[entry.slug]

  const sourceFiles =
    srcBase === "base"
      ? regItem?.baseFiles?.length
        ? regItem.baseFiles
        : regItem?.radixFiles ?? []
      : regItem?.radixFiles?.length
        ? regItem.radixFiles
        : regItem?.baseFiles ?? []

  const vpChoices: { id: PreviewViewport; label: string; icon: React.ReactNode }[] = [
    { id: "desktop", label: "电脑端 (40px)", icon: <MonitorIcon className="size-3.5" /> },
    { id: "mobile", label: "手机端 390px (48px)", icon: <SmartphoneIcon className="size-3.5" /> },
    { id: "split", label: "双端对照", icon: <Columns2Icon className="size-3.5" /> },
  ]
  const stackSplit = entry.layer === "recipe" || WIDE_PREVIEW_SLUGS.has(entry.slug)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => navigate("/components")}
            className="cursor-pointer font-bold text-(--pp-ink-muted) hover:text-foreground"
          >
            全部组件
          </button>
          <span className="text-(--pp-ink-subtle)">/</span>
          {cat && (
            <>
              <button
                type="button"
                onClick={() => navigate(`/components?cat=${cat.id}`)}
                className="cursor-pointer font-bold text-(--pp-ink-muted) hover:text-foreground"
              >
                {cat.label}
              </button>
              <span className="text-(--pp-ink-subtle)">/</span>
            </>
          )}
          <Badge variant={entry.layer === "plum" ? "pink" : entry.layer === "recipe" ? "accent" : "secondary"}>
            {entry.layer === "plum" ? "Plum 组合组件" : entry.layer === "recipe" ? "页面模板配方 (Block)" : "shadcn UI"}
          </Badge>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="text-3xl font-black">
            {entry.title}
            <span className="ml-2.5 text-xl font-bold text-(--pp-ink-muted)">{entry.zhTitle}</span>
          </h1>
          <div className="flex items-center gap-2">
            {prev && (
              <Button size="xs" variant="secondary" onClick={() => navigate(`/components/${prev.slug}`)}>
                <ArrowLeftIcon /> {prev.zhTitle}
              </Button>
            )}
            {next && (
              <Button size="xs" variant="secondary" onClick={() => navigate(`/components/${next.slug}`)}>
                {next.zhTitle} <ArrowRightIcon />
              </Button>
            )}
          </div>
        </div>

        <p className="max-w-3xl text-sm leading-relaxed text-(--pp-ink-muted)">{entry.summary}</p>

        <div className="pt-1">
          <InstallBox items={[entry.slug]} />
        </div>

        {regItem && (regItem.dependencies.length > 0 || regItem.registryDependencies.length > 0) && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
            <span className="font-bold text-(--pp-ink-subtle)">依赖自动安装：</span>
            {regItem.dependencies.map((d) => (
              <Badge key={d} variant="ghost">{d}</Badge>
            ))}
            {regItem.registryDependencies.map((d) => (
              <Badge key={d} variant="outline">{d}</Badge>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Stage */}
      <div className="overflow-hidden rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card shadow-(--pp-shadow-pixel)">
        <Tabs defaultValue="preview" className="gap-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-(--pp-line) bg-(--pp-base-100) px-4 py-2.5">
            <TabsList>
              <TabsTrigger value="preview">实时交互预览</TabsTrigger>
              <TabsTrigger value="usage">调用示例 JSX</TabsTrigger>
              <TabsTrigger value="source">
                编译后源码 ({sourceFiles.length})
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-1 rounded-(--pp-radius-btn) border border-(--pp-neutral)/20 bg-(--pp-base-200) p-0.5">
              {vpChoices.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setViewport(v.id)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-(--pp-radius-btn) px-2.5 py-1 text-xs font-bold transition-colors ${
                    viewport === v.id
                      ? "border border-(--pp-neutral) bg-(--pp-primary) text-(--pp-primary-content)"
                      : "text-(--pp-ink-muted) hover:text-foreground"
                  }`}
                >
                  {v.icon}
                  <span className="hidden sm:inline">{v.label}</span>
                </button>
              ))}
            </div>
          </div>

          <TabsContent value="preview" className="bg-(--pp-base-200)/60 p-4 lg:p-7">
            {ex ? (
              viewport === "desktop" ? (
                <LayoutScope layout="desktop" className="min-w-0">{ex.render()}</LayoutScope>
              ) : viewport === "mobile" ? (
                <LayoutScope
                  layout="mobile"
                  className="mx-auto w-full max-w-[390px] min-w-0 rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-background p-4 shadow-(--pp-shadow-pixel)"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-(--pp-base-300) pb-2 text-xs font-bold text-(--pp-ink-muted)">
                    <span>手机端预览 (390px · 触控 48px)</span>
                    <Badge variant="pink">.pp-mobile</Badge>
                  </div>
                  {ex.render()}
                </LayoutScope>
              ) : (
                <div className={stackSplit ? "space-y-6" : "grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_390px] gap-6 items-start"}>
                  <LayoutScope
                    layout="desktop"
                    className="min-w-0 rounded-(--pp-radius-2xl) border-2 border-dashed border-(--pp-neutral)/25 bg-background p-4"
                  >
                    <div className="mb-3 flex items-center justify-between text-xs font-bold text-(--pp-ink-muted)">
                      <span>电脑端预览 (默认控件 40px)</span>
                      <Badge variant="info">.pp-desktop</Badge>
                    </div>
                    {ex.render()}
                  </LayoutScope>
                  <LayoutScope
                    layout="mobile"
                    className="mx-auto w-full max-w-[390px] min-w-0 rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-background p-4 shadow-(--pp-shadow-pixel)"
                  >
                    <div className="mb-3 flex items-center justify-between text-xs font-bold text-(--pp-ink-muted)">
                      <span>手机端预览 (390px · 触控 48px)</span>
                      <Badge variant="pink">.pp-mobile</Badge>
                    </div>
                    {ex.render()}
                  </LayoutScope>
                </div>
              )
            ) : (
              <p className="text-sm text-(--pp-ink-muted)">请切换到「编译后源码」页签查看该组件的完整实现。</p>
            )}
          </TabsContent>

          <TabsContent value="usage" className="p-4">
            <CodeBlock code={ex?.usage ?? `npx shadcn@latest add @plum/${entry.slug}`} title={`${entry.title} 使用示例`} />
          </TabsContent>

          <TabsContent value="source" className="space-y-4 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-(--pp-ink-muted)">
                以下源码直接读取自当前仓库 <code>registry/r/{srcBase === "base" ? "base-nova" : "radix-nova"}/{entry.slug}.json</code>：
              </span>
              <div className="flex gap-1.5">
                <Button
                  size="xs"
                  variant={srcBase === "base" ? "ink" : "secondary"}
                  onClick={() => setSrcBase("base")}
                  disabled={!regItem?.baseFiles?.length}
                >
                  Base UI 版 ({regItem?.baseFiles?.length ?? 0})
                </Button>
                <Button
                  size="xs"
                  variant={srcBase === "radix" ? "ink" : "secondary"}
                  onClick={() => setSrcBase("radix")}
                  disabled={!regItem?.radixFiles?.length}
                >
                  Radix 版 ({regItem?.radixFiles?.length ?? 0})
                </Button>
              </div>
            </div>
            {sourceFiles.map((f) => (
              <CodeBlock key={f.path} code={f.content} title={`${srcBase}-nova · ${f.path}`} maxHeight={520} />
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Design Guidelines Markdown */}
      {md && (
        <Panel title="设计规则与用法指南">
          <DocMarkdown markdown={md} />
        </Panel>
      )}

      {/* Related Components */}
      {entry.related.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-(--pp-ink-muted)">关联组件</h3>
          <div className="flex flex-wrap gap-2">
            {entry.related.map((relSlug) => {
              const rel = CATALOG_BY_SLUG.get(relSlug)
              if (!rel) return null
              return (
                <Button
                  key={rel.slug}
                  variant="outline"
                  size="sm"
                  className="max-w-full"
                  onClick={() => navigate(`/components/${rel.slug}`)}
                >
                  <span className="truncate">{shortTitle(rel.title)} · {rel.zhTitle}</span>
                </Button>
              )
            })}
          </div>
        </div>
      )}

      {/* Prev / Next Footer Pager */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-(--pp-line) pt-6">
        {prev ? (
          <Button variant="secondary" className="max-w-full" onClick={() => navigate(`/components/${prev.slug}`)}>
            <ArrowLeftIcon />
            <span className="truncate">{shortTitle(prev.title)} · {prev.zhTitle}</span>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button variant="secondary" className="max-w-full" onClick={() => navigate(`/components/${next.slug}`)}>
            <span className="truncate">{shortTitle(next.title)} · {next.zhTitle}</span>
            <ArrowRightIcon />
          </Button>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}
