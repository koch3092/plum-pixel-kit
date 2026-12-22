import * as React from "react"
import { CheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LINE_ICONS, PIXEL_AVATARS, PIXEL_ICONS } from "@/components/plum/pixel-data"
import { PixelAvatar, AvatarStack } from "@/components/plum/pixel-avatar"
import { LineIcon, PixelIcon } from "@/components/plum/pixel-icon"
import { Inset, Panel } from "@/components/plum/panel"
import { DeviceFrame, LayoutScope } from "@/components/plum/use-mobile-layout"
import { GUIDE_DOCS, TOKENS } from "@/generated/catalog-data"
import { DocMarkdown } from "../DocMarkdown"
import { useRouter } from "../router"

const TOPICS = [
  { id: "principles", label: "原则与语气" },
  { id: "colors", label: `颜色色板 (${TOKENS.color.tokens.length})` },
  { id: "typography", label: "字体排版" },
  { id: "sizing", label: "尺寸 · 圆角 · 投影" },
  { id: "icons", label: "像素图标与头像" },
  { id: "layout", label: "电脑与手机双布局" },
] as const

export function FoundationsPage({ topic = "principles" }: { topic?: string }) {
  const { navigate } = useRouter()
  const active = TOPICS.some((t) => t.id === topic) ? topic : "principles"
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)
  const [colorQuery, setColorQuery] = React.useState("")
  const [iconQuery, setIconQuery] = React.useState("")
  const [iconSize, setIconSize] = React.useState<16 | 24 | 32>(24)

  const copy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1500)
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="pink">Foundations · 设计基础</Badge>
        <h1 className="mt-2 text-3xl font-black">设计令牌与视觉规范</h1>
        <p className="mt-1.5 text-sm text-(--pp-ink-muted)">
          以下所有色值、字号、尺寸、圆角与说明均由单一来源 <code>tokens/tokens.json</code> 实时生成，点击任意胶囊即可复制变量名或工具类。
        </p>
      </div>

      {/* Topic Switcher */}
      <div className="flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <Button
            key={t.id}
            size="sm"
            variant={active === t.id ? "default" : "secondary"}
            onClick={() => navigate(`/foundations/${t.id}`)}
          >
            {t.label}
          </Button>
        ))}
      </div>

      {/* 1. Principles */}
      {active === "principles" && (
        <Panel title="设计原则、文字语气与规则清单">
          <DocMarkdown markdown={GUIDE_DOCS["README"] ?? ""} />
        </Panel>
      )}

      {/* 2. Colors */}
      {active === "colors" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Input
              value={colorQuery}
              onChange={(e) => setColorQuery(e.target.value)}
              placeholder="筛选颜色 Token（如 primary、neutral、error、cream、tag）…"
              className="max-w-md"
            />
            <span className="text-xs text-(--pp-ink-muted)">点击色卡一键复制 <code>var(--pp-*)</code></span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TOKENS.color.tokens
              .filter(
                (t) =>
                  !colorQuery.trim() ||
                  t.name.toLowerCase().includes(colorQuery.toLowerCase()) ||
                  t.value.toLowerCase().includes(colorQuery.toLowerCase()) ||
                  t.usage.toLowerCase().includes(colorQuery.toLowerCase())
              )
              .map((tok) => {
                const cssVar = `var(--${tok.name})`
                const isCopied = copiedKey === tok.name
                return (
                  <button
                    key={tok.name}
                    type="button"
                    onClick={() => copy(cssVar, tok.name)}
                    className="flex cursor-pointer items-start gap-3.5 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4 text-left shadow-(--pp-shadow-pixel-sm) transition-transform hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  >
                    <span
                      className="size-12 shrink-0 rounded-(--pp-radius-xl) border-2 border-(--pp-neutral)"
                      style={{ background: tok.value }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <code className="font-mono text-sm font-bold text-foreground">--{tok.name}</code>
                        <span className="font-mono text-xs text-(--pp-ink-subtle)">
                          {isCopied ? (
                            <span className="inline-flex items-center gap-1 font-bold text-[#007a7e]">
                              <CheckIcon className="size-3" /> 已复制
                            </span>
                          ) : (
                            tok.value
                          )}
                        </span>
                      </span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-(--pp-ink-muted)">
                        {tok.usage}
                      </span>
                    </span>
                  </button>
                )
              })}
          </div>
        </div>
      )}

      {/* 3. Typography */}
      {active === "typography" && (
        <div className="space-y-6">
          {TOKENS.type.groups.map((grp) => (
            <Panel key={grp.name} title={`${grp.name} 字体组（--font-${grp.family}）`}>
              <div className="divide-y divide-(--pp-base-200)">
                {grp.styles.map((st) => {
                  const isCopied = copiedKey === st.name
                  return (
                    <div key={st.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => copy(st.name, st.name)}
                            className="cursor-pointer rounded-md border border-(--pp-neutral) bg-(--pp-primary-soft) px-2 py-0.5 font-mono text-xs font-bold"
                          >
                            {isCopied ? "✓ 已复制类名" : `.${st.name}`}
                          </button>
                          <span className="font-mono text-xs text-(--pp-ink-subtle)">
                            {st.fontSize} / {st.lineHeight} · weight {st.fontWeight}
                          </span>
                        </div>
                        <p className="text-xs text-(--pp-ink-muted)">{st.usage}</p>
                      </div>
                      <div className={`${st.name} shrink-0 text-foreground`}>{st.sample}</div>
                    </div>
                  )
                })}
              </div>
            </Panel>
          ))}
        </div>
      )}

      {/* 4. Sizing, Radius, Shadow */}
      {active === "sizing" && (
        <div className="space-y-6">
          <Panel title="控件高度阶梯：电脑 40px vs 手机竖屏 48px">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <LayoutScope layout="desktop" className="rounded-(--pp-radius-xl) bg-muted p-4 space-y-3">
                <div className="text-xs font-bold">电脑桌面端（鼠标点按 · md = 40px）</div>
                <div className="flex flex-wrap items-end gap-2">
                  <Button size="xs">xs 24px</Button>
                  <Button size="sm">sm 32px</Button>
                  <Button>md 40px</Button>
                  <Button size="lg" className="shadow-pixel">lg 64px</Button>
                </div>
              </LayoutScope>
              <LayoutScope layout="mobile" className="rounded-(--pp-radius-xl) bg-muted p-4 space-y-3">
                <div className="text-xs font-bold">手机竖屏端（手指触控 · md = 48px）</div>
                <div className="flex flex-wrap items-end gap-2">
                  <Button size="xs">xs 24px</Button>
                  <Button size="sm">sm 32px</Button>
                  <Button>md 48px</Button>
                  <Button size="lg" className="shadow-pixel">lg 64px</Button>
                </div>
              </LayoutScope>
            </div>
          </Panel>

          <Panel title="圆角令牌 (Radius)">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TOKENS.radius.tokens.map((r) => (
                <div
                  key={r.name}
                  className="border-2 border-(--pp-neutral) bg-(--pp-base-100) p-3.5 shadow-(--pp-shadow-pixel-sm)"
                  style={{ borderRadius: r.value }}
                >
                  <div className="font-mono text-xs font-bold">--{r.name}</div>
                  <div className="font-mono text-xs text-(--pp-ink-subtle)">{r.value}</div>
                  <div className="mt-1.5 text-xs text-(--pp-ink-muted)">{r.usage}</div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="两档硬投影 vs 扁平内嵌块">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4 shadow-(--pp-shadow-pixel)">
                <div className="font-mono text-xs font-bold">shadow-pixel (4px)</div>
                <p className="mt-1 text-xs text-(--pp-ink-muted)">面板、弹窗、入口卡片、英雄按钮、浮动提醒条。</p>
              </div>
              <div className="rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4 shadow-(--pp-shadow-pixel-sm)">
                <div className="font-mono text-xs font-bold">shadow-pixel-sm (2px)</div>
                <p className="mt-1 text-xs text-(--pp-ink-muted)">常规带框按钮、选中的选项卡片、Toast、KPI 卡、手机选择行。</p>
              </div>
              <Inset className="p-4">
                <div className="font-mono text-xs font-bold">无投影扁平块 (Inset / base-200)</div>
                <p className="mt-1 text-xs text-(--pp-ink-muted)">卡片内部的统计块、表头、引言说明与 ghost 按钮，不加墨线与投影。</p>
              </Inset>
            </div>
          </Panel>

          <Panel title="4px 间距网格 (Spacing)">
            <div className="space-y-2.5">
              {TOKENS.spacing.tokens.map((sp) => (
                <div key={sp.name} className="grid grid-cols-[9rem_5rem_1fr] items-center gap-3 text-xs">
                  <code className="font-mono font-bold">--{sp.name}</code>
                  <span className="font-mono text-(--pp-ink-subtle)">{sp.value}</span>
                  <div className="flex items-center gap-3">
                    <span className="h-3 rounded-xs border border-(--pp-neutral) bg-(--pp-primary)" style={{ width: sp.value }} />
                    <span className="truncate text-(--pp-ink-muted)">{sp.usage}</span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}

      {/* 5. Icons & Avatars */}
      {active === "icons" && (
        <div className="space-y-6">
          <Panel
            title={`用户端 8×8 像素图标 (${Object.keys(PIXEL_ICONS).length})`}
            extra={
              <div className="flex gap-1">
                {([16, 24, 32] as const).map((sz) => (
                  <Button key={sz} size="xs" variant={iconSize === sz ? "default" : "secondary"} onClick={() => setIconSize(sz)}>
                    {sz}px
                  </Button>
                ))}
              </div>
            }
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <Input
                value={iconQuery}
                onChange={(e) => setIconQuery(e.target.value)}
                placeholder="搜索 60 个像素图标（如 search、plus、bell、trophy、flame、chat、lock）…"
                className="max-w-md"
              />
              <span className="text-xs text-(--pp-ink-muted)">按 8 的整数倍显示保持锐利，点击任意卡片复制 JSX</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 xl:grid-cols-10 gap-2.5">
              {Object.keys(PIXEL_ICONS)
                .filter((n) => !iconQuery.trim() || n.includes(iconQuery.trim().toLowerCase()))
                .map((name) => {
                  const jsx = `<PixelIcon name="${name}" size={${iconSize}} />`
                  return (
                    <button
                      key={name}
                      type="button"
                      title={jsx}
                      onClick={() => copy(jsx, `px-${name}`)}
                      className="flex cursor-pointer flex-col items-center gap-2 rounded-(--pp-radius-xl) border-2 border-(--pp-base-300) bg-card px-1.5 py-2.5 hover:border-(--pp-neutral) hover:shadow-(--pp-shadow-pixel-sm)"
                    >
                      <PixelIcon name={name} size={iconSize} />
                      <span className="w-full truncate text-center font-mono text-[11px] font-bold">
                        {copiedKey === `px-${name}` ? "✓ 已复制" : name}
                      </span>
                    </button>
                  )
                })}
            </div>
          </Panel>

          <Panel title={`后台 24×24 线性图标 (${Object.keys(LINE_ICONS).length})`}>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5">
              {Object.keys(LINE_ICONS).map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => copy(`<LineIcon name="${name}" />`, `ln-${name}`)}
                  className="flex cursor-pointer flex-col items-center gap-2 rounded-(--pp-radius-lg) border border-(--pp-base-300) bg-card p-2.5 hover:border-(--pp-neutral)"
                >
                  <LineIcon name={name} size={20} />
                  <span className="font-mono text-[11px]">{copiedKey === `ln-${name}` ? "✓ 已复制" : name}</span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="16×16 像素头像、叠放组与 AI 恐龙精灵待机帧">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                {PIXEL_AVATARS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => copy(`<PixelAvatar art="${av.id}" size={48} />`, `av-${av.id}`)}
                    className="flex cursor-pointer flex-col items-center gap-1"
                  >
                    <PixelAvatar art={av.id} size={48} />
                    <span className="font-mono text-[11px]">{copiedKey === `av-${av.id}` ? "✓" : av.id}</span>
                  </button>
                ))}
                <PixelAvatar name="Koko" tone="secondary" size={48} />
                <AvatarStack>
                  <PixelAvatar art="cat" size={40} />
                  <PixelAvatar art="rocket" size={40} />
                  <PixelAvatar art="planet" size={40} />
                </AvatarStack>
              </div>

              <Inset className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {(["doux", "mort", "targ", "vita"] as const).map((dino) => (
                    <PixelAvatar key={dino} sprite={`./assets/Characters/${dino}.png`} size={52} />
                  ))}
                </div>
                <p className="max-w-md text-xs text-(--pp-ink-muted)">
                  AI 角色使用 <code>--pp-avatar-ai-bg</code> 浅青底色与 4 帧待机精灵动画区分真人。恐龙素材来自 Arks 的 Dino Characters（使用时请随附 <code>assets/Characters/CREDITS.md</code> 署名）。
                </p>
              </Inset>
            </div>
          </Panel>
        </div>
      )}

      {/* 6. Dual Layout */}
      {active === "layout" && (
        <div className="space-y-6">
          <Panel title="电脑与手机竖屏双布局规范">
            <DocMarkdown markdown={GUIDE_DOCS["layout"] ?? ""} />
          </Panel>
          <Panel title="DeviceFrame 真机尺寸容器演示 (360×220 示例)">
            <div className="flex justify-center">
              <DeviceFrame width={360} height={220} className="p-4">
                <div className="space-y-3">
                  <div className="pp-page-title-mobile">手机视口内部 (.pp-mobile)</div>
                  <p className="text-xs text-(--pp-ink-muted)">即使当前在宽屏电脑上，框内控件也自动切换为 48px 手机触控高度：</p>
                  <Button className="w-full">48px 手机主操作按钮</Button>
                </div>
              </DeviceFrame>
            </div>
          </Panel>
        </div>
      )}
    </div>
  )
}
