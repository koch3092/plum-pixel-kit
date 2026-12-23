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
import { PixelIcon } from "@/components/plum/pixel-icon"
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
          <Badge variant="default">免费开源 · 代码归你</Badge>
          <Badge variant="pink">支持 Base UI 与 Radix</Badge>
          <Badge variant="accent">附带 Ant Design 6 适配</Badge>
          <Badge variant="secondary">React 19 · Tailwind v4</Badge>
        </div>

        <h1 className="mt-4 text-3xl lg:text-4xl font-black tracking-tight text-foreground">
          Plum Pixel
          <span className="mt-1.5 block text-lg lg:text-xl font-bold text-(--pp-ink-muted)">
            基于 shadcn/ui 的轻像素风 React 组件库
          </span>
        </h1>

        <p className="mt-3 max-w-3xl text-sm lg:text-base leading-relaxed text-(--pp-ink-muted)">
          保留了现代界面的清爽好读，又比千篇一律的黑白极简风多一点温度和辨识度。内置 <b>{CATALOG.length} 个常用组件与现成前后台页面</b>，一条命令把源码装进你的项目目录，随拿随改。
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button size="lg" className="shadow-pixel" onClick={() => navigate("/components")}>
            浏览全部组件 ({CATALOG.length})
            <ArrowRightIcon />
          </Button>
          <Button variant="cream" onClick={() => navigate("/blocks")}>
            <LayersIcon />
            看 6 套现成页面
          </Button>
          <Button variant="secondary" onClick={() => navigate("/getting-started")}>
            快速接入
          </Button>
          <Button variant="outline" onClick={() => navigate("/foundations/colors")}>
            <PaletteIcon />
            配色与图标 ({TOKENS.color.tokens.length})
          </Button>
        </div>
      </section>

      {/* Live Interactive Showcase */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="pp-page-title">在线试试手感</h2>
            <p className="text-sm text-(--pp-ink-muted)">
              左边是电脑端，右边是手机竖屏——同一套组件会自动切换尺寸和排布，点一下卡片、开关和按钮试试：
            </p>
          </div>
          <LiveChip>专注进行中 · 剩 12:34</LiveChip>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
          {/* Desktop Scope */}
          <LayoutScope layout="desktop" className="space-y-4">
            <Panel
              title="选择专注模式"
              extra={<Badge variant="info">电脑端</Badge>}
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
                <Input placeholder="写下这轮专注要做的事…" defaultValue="把后台成员管理页接上接口" />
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

          {/* Mobile Portrait Scope */}
          <LayoutScope
            layout="mobile"
            className="rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-(--pp-base-200) p-3.5 shadow-(--pp-shadow-pixel)"
          >
            <div className="mb-3 flex items-center justify-between border-b-2 border-(--pp-line) pb-2.5">
              <span className="flex items-center gap-1.5 text-sm font-black">
                <SmartphoneIcon className="size-4" />
                手机竖屏效果
              </span>
              <Badge variant="pink">自动适配触控</Badge>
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
            快速开始 · 当前选择：{base === "base" ? "Base UI" : "Radix UI"}
          </div>
          <h2 className="text-xl font-black">三条命令跑起新项目</h2>
          <p className="text-sm leading-relaxed text-(--pp-ink-muted)">
            用官方 <code>shadcn</code> 命令行就能直接拉取：第一条初始化工程并配好主题，再装一个 <code>@plum/starter</code>，常用组件就全部进到你的 <code>src/components</code> 目录了。
          </p>
        </div>
        <CodeBlock code={quickCmd} title={`终端 (${pm})`} />
      </section>

      {/* Why Plum Pixel (Value-oriented, zero CSS pixel jargon) */}
      <section className="space-y-3">
        <h2 className="pp-page-title">为什么做这套组件</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "有辨识度，但不耽误干活",
              body: "默认极简黑白风看多了容易审美疲劳，而纯 8-bit 像素字体拿来做表单和表格又太累眼。Plum 用暖纸色调、清晰描边和少量像素图标做点缀，既有个性，做复杂业务也一样清楚好读。",
            },
            {
              title: "前后台和整页模板都配齐了",
              body: "不只给零散的按钮和输入框，还直接配好了登录注册、个人设置、运营成员审核后台、404 异常页、轻量图表和 60 个常用像素图标，省掉从零拼页面的时间。",
            },
            {
              title: "电脑和手机不用写两套代码",
              body: "同一套组件在电脑上紧凑顺手，到了手机竖屏会自动放大点按区域、把左侧导航收成底部标签栏或侧滑抽屉，弹窗也会自动改成从底部滑出。",
            },
            {
              title: "源码直接进仓库，没有黑盒依赖",
              body: "不发锁死的 npm 组件包。所有组件安装后都是你仓库里干净的 React + Tailwind 源码，业务上有特殊需求直接打开文件改就行。",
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
          <h2 className="pp-page-title">按分类找组件 ({CATALOG.length})</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/components")}>
            看完整列表 <ArrowRightIcon />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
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
