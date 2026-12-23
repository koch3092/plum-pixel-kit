import * as React from "react"
import { ArrowRightIcon, Columns2Icon, MonitorIcon, SmartphoneIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PixelIcon } from "@/components/plum/pixel-icon"
import { LayoutScope } from "@/components/plum/use-mobile-layout"
import { InstallBox } from "../CodeBox"
import { CATALOG } from "../catalog"
import { EXAMPLES } from "../examples"
import { useRouter } from "../router"
import { type PreviewViewport, useSettings } from "../settings"

const BLOCK_ORDER = [
  "auth-card",
  "settings-page",
  "admin-crud-page",
  "status-page",
  "app-shell",
  "admin-shell",
] as const

const BLOCK_ICONS: Record<string, string> = {
  "auth-card": "login",
  "settings-page": "gear",
  "admin-crud-page": "list",
  "status-page": "compass",
  "app-shell": "home",
  "admin-shell": "dashboard",
}

export function BlocksPage({ activeSlug }: { activeSlug?: string }) {
  const { navigate } = useRouter()
  const { viewport, setViewport } = useSettings()

  const blocks = React.useMemo(
    () =>
      BLOCK_ORDER.map((slug) => CATALOG.find((c) => c.slug === slug)).filter(
        (x): x is NonNullable<typeof x> => Boolean(x)
      ),
    []
  )

  const current = blocks.find((b) => b.slug === activeSlug) ?? blocks[0]
  const ex = current ? EXAMPLES[current.slug] : undefined

  const vpChoices: { id: PreviewViewport; label: string; icon: React.ReactNode }[] = [
    { id: "desktop", label: "电脑桌面 (40px)", icon: <MonitorIcon className="size-3.5" /> },
    { id: "mobile", label: "手机竖屏 390px (48px)", icon: <SmartphoneIcon className="size-3.5" /> },
    { id: "split", label: "双端并排对照", icon: <Columns2Icon className="size-3.5" /> },
  ]

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">Page Blocks · 页面模板配方</Badge>
          <Badge variant="accent">共 {blocks.length} 套整页模板</Badge>
        </div>
        <h1 className="text-3xl font-black">开箱即用的页面级模板 (Blocks)</h1>
        <p className="max-w-3xl text-sm leading-relaxed text-(--pp-ink-muted)">
          不用从零拼表单和后台布局：一条命令把整页源码装进 <code>components/recipes/</code>，传入你的后端接口回调即可上线，所有控件已自动适配电脑 40px 与手机竖屏 48px。
        </p>
      </div>

      {/* Block Picker Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {blocks.map((b) => {
          const selected = b.slug === current?.slug
          return (
            <button
              key={b.slug}
              type="button"
              onClick={() => navigate(`/blocks/${b.slug}`)}
              className={`flex cursor-pointer items-start gap-3 rounded-(--pp-radius-2xl) border-2 p-3.5 text-left transition-all ${
                selected
                  ? "border-(--pp-neutral) bg-(--pp-primary-soft) shadow-(--pp-shadow-pixel-sm)"
                  : "border-(--pp-base-300) bg-card hover:border-(--pp-neutral)/50"
              }`}
            >
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-cream)">
                <PixelIcon name={BLOCK_ICONS[b.slug] ?? "grid"} size={16} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-black">{b.title}</span>
                  <code className="font-mono text-[10px] text-(--pp-ink-subtle)">@{b.slug}</code>
                </div>
                <div className="text-xs font-bold text-(--pp-ink-muted)">{b.zhTitle}</div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-(--pp-ink-subtle)">{b.summary}</p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Block Live Stage */}
      {current && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4 shadow-(--pp-shadow-pixel-sm)">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-lg font-black">{current.title}</span>
                  <span className="ml-2 text-sm font-bold text-(--pp-ink-muted)">· {current.zhTitle}</span>
                </div>
                <Button size="xs" variant="outline" onClick={() => navigate(`/components/${current.slug}`)}>
                  查看完整源码与参数文档 <ArrowRightIcon className="size-3.5" />
                </Button>
              </div>
              <InstallBox items={[current.slug]} />
            </div>
          </div>

          <div className="overflow-hidden rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card shadow-(--pp-shadow-pixel)">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-(--pp-line) bg-(--pp-base-100) px-4 py-2.5">
              <span className="text-xs font-bold text-(--pp-ink-muted)">
                实时可交互整页预览（可直接输入、筛选、勾选、切换页签）
              </span>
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

            <div className="bg-(--pp-base-200)/65 p-4 lg:p-7">
              {ex ? (
                viewport === "desktop" ? (
                  <LayoutScope layout="desktop">{ex.render()}</LayoutScope>
                ) : viewport === "mobile" ? (
                  <LayoutScope
                    layout="mobile"
                    className="mx-auto w-full max-w-[390px] rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-background p-4 shadow-(--pp-shadow-pixel)"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-(--pp-base-300) pb-2 text-xs font-bold text-(--pp-ink-muted)">
                      <span>手机竖屏视口 (390px · 控件 48px)</span>
                      <Badge variant="pink">.pp-mobile</Badge>
                    </div>
                    {ex.render()}
                  </LayoutScope>
                ) : (
                  <div className="grid grid-cols-1 xl:grid-cols-[1fr_390px] gap-6 items-start">
                    <LayoutScope
                      layout="desktop"
                      className="min-w-0 rounded-(--pp-radius-2xl) border-2 border-dashed border-(--pp-neutral)/25 bg-background p-4"
                    >
                      <div className="mb-3 flex items-center justify-between text-xs font-bold text-(--pp-ink-muted)">
                        <span>电脑桌面视口 (md = 40px)</span>
                        <Badge variant="info">.pp-desktop</Badge>
                      </div>
                      {ex.render()}
                    </LayoutScope>
                    <LayoutScope
                      layout="mobile"
                      className="mx-auto w-full max-w-[390px] rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-background p-4 shadow-(--pp-shadow-pixel)"
                    >
                      <div className="mb-3 flex items-center justify-between text-xs font-bold text-(--pp-ink-muted)">
                        <span>手机竖屏视口 (390px · md = 48px)</span>
                        <Badge variant="pink">.pp-mobile</Badge>
                      </div>
                      {ex.render()}
                    </LayoutScope>
                  </div>
                )
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
