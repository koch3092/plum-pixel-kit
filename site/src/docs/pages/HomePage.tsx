import * as React from "react"
import { ArrowRightIcon, LayersIcon, PaletteIcon, SmartphoneIcon, SparklesIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { EntryTile } from "@/components/plum/entry-tile"
import { LevelBadge, Stars } from "@/components/plum/marks"
import { LiveChip } from "@/components/plum/notices"
import { OptionCard, OptionGroup } from "@/components/plum/option-card"
import { Panel } from "@/components/plum/panel"
import { PickerRow } from "@/components/plum/picker-row"
import { PixelAvatar } from "@/components/plum/pixel-avatar"
import { PixelArt, PixelIcon } from "@/components/plum/pixel-icon"
import { StatTile, StatTiles } from "@/components/plum/stat"
import { LayoutScope } from "@/components/plum/use-mobile-layout"
import { PLUM_CONFIG, TOKENS } from "@/generated/catalog-data"
import { CodeBlock } from "../CodeBox"
import { CATALOG, CATEGORIES } from "../catalog"
import { useRouter } from "../router"
import { dlxPrefix, useSettings } from "../settings"

export function HomePage() {
  const { navigate } = useRouter()
  const { pm, base } = useSettings()
  const [mode, setMode] = React.useState("deep")
  const [sound, setSound] = React.useState(true)

  const styleDir = base === "base" ? "base-nova" : "radix-nova"
  const presetUrl = PLUM_CONFIG.registryUrl.replace("{style}", styleDir).replace("{name}", "init")
  const quickCmd = `${dlxPrefix(pm)} shadcn@latest create -n my-app -t vite -b ${base} \\\n  --preset ${presetUrl}\ncd my-app\n${dlxPrefix(pm)} shadcn@latest add @plum/starter --overwrite`

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-(--pp-base-100) p-6 lg:p-8 shadow-(--pp-shadow-pixel)">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">shadcn Registry 源码分发</Badge>
          <Badge variant="pink">Base UI + Radix 双底座</Badge>
          <Badge variant="accent">Ant Design 6 适配器</Badge>
          <Badge variant="secondary">React 19 · Tailwind v4</Badge>
        </div>

        <h1 className="mt-4 text-3xl lg:text-4xl font-black tracking-tight text-foreground">
          Plum Pixel
          <span className="mt-1 block text-lg lg:text-xl font-bold text-(--pp-ink-muted)">
            温暖、清楚、带一点像素游戏味的 React 界面组件仓库
          </span>
        </h1>

        <p className="mt-3 max-w-3xl text-sm lg:text-base leading-relaxed text-(--pp-ink-muted)">
          奶油色纸面、2px 李子紫墨线、右下不模糊的硬投影、8×8 像素图标。以 <b>shadcn 仓库</b>形式发布：一条命令新建的项目，从第一行代码起就是这个样子，组件源码装进你的仓库归你所有。
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button size="lg" className="shadow-pixel" onClick={() => navigate("/components")}>
            浏览 {CATALOG.length} 个组件
            <ArrowRightIcon />
          </Button>
          <Button variant="cream" onClick={() => navigate("/blocks")}>
            <LayersIcon />
            预览 6 套整页模板 (Blocks)
          </Button>
          <Button variant="secondary" onClick={() => navigate("/getting-started")}>
            三条命令上手
          </Button>
          <Button variant="outline" onClick={() => navigate("/foundations/colors")}>
            <PaletteIcon />
            查看 {TOKENS.color.tokens.length} 色 Token 色板
          </Button>
        </div>
      </section>

      {/* Live Interactive Showcase: Desktop 40px + Mobile 48px Side by Side */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="pp-page-title">实时交互预览：一套组件，电脑与手机双端自适应</h2>
            <p className="text-sm text-(--pp-ink-muted)">
              下列组件均为当前仓库真实构建产物——直接点按选项卡片、开关和按钮体验 2px 硬投影键程：
            </p>
          </div>
          <LiveChip>专注进行中 · 剩 12:34</LiveChip>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
          {/* Desktop Scope (40px controls) */}
          <LayoutScope layout="desktop" className="space-y-4">
            <Panel
              title="选择专注模式（电脑端 · 40px 控件）"
              extra={
                <Badge variant="info">桌面 40px</Badge>
              }
            >
              <OptionGroup columns={3}>
                <OptionCard
                  title="番茄钟"
                  description="25 分钟 · 休息 5 分钟"
                  selected={mode === "pomo"}
                  onSelect={() => setMode("pomo")}
                />
                <OptionCard
                  title="深度专注"
                  description="50 分钟 · 休息 10 分钟"
                  selected={mode === "deep"}
                  onSelect={() => setMode("deep")}
                />
                <OptionCard
                  title="自由计时"
                  description="不限时 · 规则待定"
                  disabled
                  corner={<Badge variant="warning">即将上线</Badge>}
                />
              </OptionGroup>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <Input placeholder="写下这轮专注的目标…" defaultValue="重构组件库交互文档站" />
                <div className="flex items-center justify-between rounded-(--pp-radius-xl) bg-muted px-3.5 py-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold">
                    <Switch checked={sound} onCheckedChange={setSound} />
                    <span>白噪音陪伴</span>
                  </label>
                  <LevelBadge level={2} size="md">熟练</LevelBadge>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
                <Button variant="ghost">稍后再说</Button>
                <Button variant="secondary">试听提示音</Button>
                <Button>开始专注</Button>
              </div>
            </Panel>

            <Panel title="本周完成统计">
              <StatTiles>
                <StatTile label="完成次数" value="55" />
                <StatTile label="目标达成率" value="83.6%" />
                <StatTile label="累计专注" value="18 小时 20 分" mobileValue="18h20m" />
              </StatTiles>
              <Progress value={84} className="mt-4" />
            </Panel>
          </LayoutScope>

          {/* Mobile Portrait Scope (48px touch controls) */}
          <LayoutScope
            layout="mobile"
            className="rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-(--pp-base-200) p-3.5 shadow-(--pp-shadow-pixel)"
          >
            <div className="mb-3 flex items-center justify-between border-b-2 border-(--pp-line) pb-2.5">
              <span className="flex items-center gap-1.5 text-sm font-black">
                <SmartphoneIcon className="size-4" />
                手机竖屏自动切换 (48px)
              </span>
              <Badge variant="pink">.pp-mobile</Badge>
            </div>
            <div className="space-y-3">
              <PickerRow
                media={<PixelAvatar art="rocket" size={48} />}
                title="小火箭陪伴"
                sub={
                  <>
                    <Stars n={4} /> · 均衡提醒
                  </>
                }
              />
              <Panel title="快捷开始">
                <Input defaultValue="早起冲刺 50 分钟" />
                <div className="mt-3 flex gap-2">
                  <Button variant="secondary" className="flex-1">
                    好友 <Badge variant="count">2</Badge>
                  </Button>
                  <Button className="flex-1">立即开始</Button>
                </div>
              </Panel>
            </div>
          </LayoutScope>
        </div>
      </section>

      {/* Three Commands Quick Start */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6 items-center rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-(--pp-cream) p-6 shadow-(--pp-shadow-pixel)">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase">
            <SparklesIcon className="size-4" />
            Quick Start · 当前底座：{base === "base" ? "Base UI" : "Radix UI"}
          </div>
          <h2 className="text-xl font-black">新项目只需三条命令</h2>
          <p className="text-sm leading-relaxed text-(--pp-ink-muted)">
            预设 <code>init.json</code> 会一次性写入全套 <code>--pp-*</code> 设计令牌、语义映射、<code>mobile:</code> 变体与字号工具类，再通过 <code>@plum/starter</code> 装入常用组件与全部 Plum 组合组件（可在右上角顶栏一键切换 Base UI / Radix）。
          </p>
        </div>
        <CodeBlock code={quickCmd} title={`终端 (${pm})`} />
      </section>

      {/* Four Design Principles */}
      <section className="space-y-3">
        <h2 className="pp-page-title">四条核心因果原则</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "1. 墨线定形，颜色表意",
              body: "粉彩主色与暖纸底色对比柔和，靠颜色分不出边界 → 由 2px 李子紫墨线画出一切可交互物体的轮廓，颜色纯粹负责表达主操作、状态与分类。",
            },
            {
              title: "2. 硬投影 = 浮起的一层",
              body: "右下不模糊硬投影不是光影，而是层级符号：4px 大投影给面板、弹窗、入口卡和英雄按钮；2px 小投影给常规带框按钮、选中卡片与 Toast；扁平内嵌块不加投影。",
            },
            {
              title: "3. 像素只做点缀",
              body: "满屏像素字体会难读 → 像素感只出现在 8×8 图标、16×16 头像、硬投影和后台标题方块上；正文与排版采用现代系统黑体、舒适圆角与留白。",
            },
            {
              title: "4. 两套布局，一套组件",
              body: "电脑鼠标点得准用 40px 控件 + 侧栏；手机竖屏拇指操作用 48px 控件 + 底栏与底部弹层。组件内部通过 mobile: 自动完成尺寸与形态切换。",
            },
          ].map((p) => (
            <Panel key={p.title} title={p.title}>
              <p className="text-sm leading-relaxed text-(--pp-ink-muted)">{p.body}</p>
            </Panel>
          ))}
        </div>
      </section>

      {/* Component Categories Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="pp-page-title">按分类探索组件 ({CATALOG.length})</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/components")}>
            查看全部列表 <ArrowRightIcon />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const count = CATALOG.filter((c) => c.category === cat.id).length
            return (
              <EntryTile
                key={cat.id}
                title={cat.label}
                description={cat.description}
                art={<PixelIcon name={cat.icon} size={32} />}
                corner={<Badge variant="secondary">{count}</Badge>}
                onClick={() => navigate(`/components?cat=${cat.id}`)}
              />
            )
          })}
        </div>
      </section>
    </div>
  )
}
