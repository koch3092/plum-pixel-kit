import * as React from "react"
import {
  AlertCircleIcon,
  BoldIcon,
  CalendarIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FilterIcon,
  InboxIcon,
  InfoIcon,
  ItalicIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  Trash2Icon,
  UserIcon,
  XIcon,
} from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldLabel, FieldTitle } from "@/components/ui/field"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { BarList, ColumnChart, RadarChart } from "@/components/plum/charts"
import { Dropzone } from "@/components/plum/dropzone"
import { EntryTile } from "@/components/plum/entry-tile"
import { Fact, FactSheet, PageTitle } from "@/components/plum/fact-sheet"
import { List, ListRow } from "@/components/plum/list-row"
import { CellStack, ColorSquares, Highlight, LevelBadge, Stars, StatusDot } from "@/components/plum/marks"
import { NotePin } from "@/components/plum/note-pin"
import { ActionBar, FloatingNotice, FullscreenNotice, LiveChip, PopupCard } from "@/components/plum/notices"
import { NumberStepper } from "@/components/plum/number-stepper"
import { OptionCard, OptionGroup } from "@/components/plum/option-card"
import { Inset, Panel } from "@/components/plum/panel"
import { PickerRow } from "@/components/plum/picker-row"
import { AvatarStack, PixelAvatar } from "@/components/plum/pixel-avatar"
import { LineIcon, PixelArt, PixelIcon } from "@/components/plum/pixel-icon"
import { Rating } from "@/components/plum/rating"
import { StatCard, StatTile, StatTiles } from "@/components/plum/stat"
import { SwipeSheet } from "@/components/plum/swipe-sheet"
import { TagInput } from "@/components/plum/tag-input"
import { DeviceFrame, LayoutScope, useMobileLayout } from "@/components/plum/use-mobile-layout"
import { AdminCrudBlock } from "@/components/recipes/admin-crud-page"
import { AdminShell } from "@/components/recipes/admin-shell"
import { AppShell, UserChip } from "@/components/recipes/app-shell"
import { AuthBlock } from "@/components/recipes/auth-card"
import { SettingsBlock } from "@/components/recipes/settings-page"
import { StatusBlock, type StatusKind } from "@/components/recipes/status-page"

export interface ExampleSpec {
  usage: string
  render: () => React.ReactNode
}

function AuthBlockDemo() {
  const [withShowcase, setWithShowcase] = React.useState(true)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-(--pp-ink-muted)">切换版式查看双栏品牌页与单卡片居中登录页：</span>
        <div className="flex gap-1.5">
          <Button size="xs" variant={withShowcase ? "default" : "secondary"} onClick={() => setWithShowcase(true)}>
            双栏品牌模式
          </Button>
          <Button size="xs" variant={!withShowcase ? "default" : "secondary"} onClick={() => setWithShowcase(false)}>
            单卡片居中模式
          </Button>
        </div>
      </div>
      <AuthBlock withShowcase={withShowcase} />
    </div>
  )
}

function AdminConsoleDemo() {
  const [active, setActive] = React.useState("members")
  const [pendingCount, setPendingCount] = React.useState(3)
  return (
    <div className="overflow-hidden rounded-(--pp-radius-xl) border-2 border-(--pp-neutral)">
      <div>
        <AdminShell
          className="h-[720px] mobile:h-[620px]"
          mark={
            <span className="flex size-7 items-center justify-center border-2 border-(--pp-base-100) bg-(--pp-primary) text-sm font-black text-(--pp-primary-content)">
              P
            </span>
          }
          title="Plum 运营后台"
          badges={<Badge variant="accent">演示数据</Badge>}
          right={
            <>
              <Badge variant="pink">超级管理员</Badge>
              <span className="text-sm text-(--pp-neutral-content)">林小梅</span>
            </>
          }
          active={active}
          onNavigate={setActive}
          nav={[
            {
              key: "members",
              group: "日常业务",
              icon: "users",
              label: "成员管理",
              badge:
                pendingCount > 0 ? (
                  <Badge variant="count" aria-label={`${pendingCount} 条待审核`}>
                    {pendingCount}
                  </Badge>
                ) : undefined,
            },
            { key: "audit", group: "日常业务", icon: "history", label: "操作日志" },
            { key: "roles", group: "系统配置", icon: "key", label: "角色与权限" },
            { key: "security", group: "系统配置", icon: "shield", label: "安全策略" },
          ]}
          navFooter="数据每 5 分钟同步 · v1.4"
        >
          {active === "members" ? (
            <AdminCrudBlock onCountsChange={(c) => setPendingCount(c.pending)} />
          ) : (
            <StatusBlock
              kind="empty"
              title="这个页面不在演示范围内"
              description="演示只包含「成员管理」。你的后台可以用同样的 PageTitle + Panel + Table 组合其他页面。"
              primaryAction={{ label: "回到成员管理", onClick: () => setActive("members") }}
              secondaryAction={{ label: "查看 AdminShell 文档" }}
            />
          )}
        </AdminShell>
      </div>
    </div>
  )
}

function ResizableDemo() {
  const [leftPct, setLeftPct] = React.useState(40)
  const boxRef = React.useRef<HTMLDivElement>(null)
  const draggingRef = React.useRef(false)

  const updateFromClientX = (clientX: number) => {
    const el = boxRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    const pct = Math.round(((clientX - rect.left) / rect.width) * 100)
    setLeftPct(Math.min(78, Math.max(22, pct)))
  }

  return (
    <div className="max-w-xl space-y-2">
      <div
        ref={boxRef}
        className="flex h-36 w-full overflow-hidden rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card select-none"
      >
        <div
          style={{ width: `${leftPct}%` }}
          className="flex min-w-0 flex-col items-center justify-center p-3 text-center"
        >
          <span className="truncate text-xs font-bold">左栏导航</span>
          <span className="font-mono text-xs text-(--pp-ink-subtle)">{leftPct}%</span>
        </div>

        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-valuenow={leftPct}
          aria-valuemin={22}
          aria-valuemax={78}
          aria-label="左右拖拽调节分栏比例"
          onPointerDown={(e) => {
            draggingRef.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX)
          }}
          onPointerUp={(e) => {
            draggingRef.current = false
            e.currentTarget.releasePointerCapture(e.pointerId)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault()
              setLeftPct((p) => Math.max(22, p - 4))
            } else if (e.key === "ArrowRight") {
              e.preventDefault()
              setLeftPct((p) => Math.min(78, p + 4))
            }
          }}
          className="group relative flex w-3 shrink-0 cursor-col-resize touch-none items-center justify-center border-x border-(--pp-base-300) bg-(--pp-base-200) transition-colors hover:bg-(--pp-primary-soft) focus-visible:bg-(--pp-primary-soft) focus-visible:outline-none"
        >
          <span className="h-8 w-1 rounded-full bg-(--pp-neutral)/50 group-hover:bg-(--pp-neutral)" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center bg-muted/45 p-3 text-center">
          <span className="truncate text-xs font-bold">右栏详情面板</span>
          <span className="font-mono text-xs text-(--pp-ink-subtle)">{100 - leftPct}%</span>
        </div>
      </div>
      <p className="text-xs text-(--pp-ink-muted)">按住中间分隔条左右拖动（或聚焦后按左右方向键）实时调整宽度比例。</p>
    </div>
  )
}

function CarouselDemo() {
  const mobile = useMobileLayout()
  const slides = [
    { title: "番茄钟 · 25 分钟", desc: "轻快冲刺，休息 5 分钟", art: "cat" },
    { title: "深度专注 · 50 分钟", desc: "长周期攻坚，免打扰计时", art: "rocket" },
    { title: "同伴自习 · 60 分钟", desc: "与在线好友同步开始结算", art: "planet" },
    { title: "晚间阅读 · 40 分钟", desc: "柔和提示音，记录笔记", art: "book" },
  ]
  const perView = mobile ? 1 : 2
  const maxIndex = Math.max(0, slides.length - perView)
  const [index, setIndex] = React.useState(0)
  const safeIndex = Math.min(index, maxIndex)

  return (
    <div className="w-full max-w-xl min-w-0 space-y-3">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          variant="secondary"
          size="icon-sm"
          disabled={safeIndex <= 0}
          onClick={() => setIndex(Math.max(0, safeIndex - 1))}
          aria-label="上一张"
          className="shrink-0"
        >
          <ChevronLeftIcon />
        </Button>

        <div className="min-w-0 flex-1 overflow-hidden py-1">
          <div
            className="flex transition-transform duration-200 ease-out"
            style={{ transform: `translateX(-${safeIndex * (100 / perView)}%)` }}
          >
            {slides.map((s) => (
              <div
                key={s.title}
                style={{ width: `${100 / perView}%` }}
                className="shrink-0 px-1.5"
              >
                <div className="flex items-center gap-3 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-3.5 shadow-(--pp-shadow-pixel-sm)">
                  <PixelAvatar art={s.art} size={40} />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold">{s.title}</div>
                    <div className="truncate text-xs text-(--pp-ink-muted)">{s.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Button
          variant="secondary"
          size="icon-sm"
          disabled={safeIndex >= maxIndex}
          onClick={() => setIndex(Math.min(maxIndex, safeIndex + 1))}
          aria-label="下一张"
          className="shrink-0"
        >
          <ChevronRightIcon />
        </Button>
      </div>

      <div className="flex items-center justify-center gap-1.5">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`跳到第 ${i + 1} 组`}
            className={`h-2 cursor-pointer rounded-full border border-(--pp-neutral) transition-all ${
              i === safeIndex ? "w-6 bg-primary" : "w-2 bg-(--pp-base-300)"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

function DrawerDemo() {
  const [open, setOpen] = React.useState(false)
  const [dragY, setDragY] = React.useState(0)
  const startYRef = React.useRef<number | null>(null)

  const resetAndClose = () => {
    setDragY(0)
    startYRef.current = null
    setOpen(false)
  }

  return (
    <div className="space-y-2">
      <Button variant="secondary" onClick={() => { setDragY(0); setOpen(true) }}>
        打开底部手势抽屉 (Drawer)
      </Button>
      <p className="text-xs text-(--pp-ink-muted)">
        点击打开底部弹层：可按住顶部灰色横条向下拖动超过 70px 松手收起，或点按钮确认。
      </p>

      <Sheet
        open={open}
        onOpenChange={(next) => {
          setDragY(0)
          setOpen(next)
        }}
      >
        <SheetContent
          side="bottom"
          showCloseButton={false}
          style={dragY > 0 ? { transform: `translateY(${dragY}px)`, transition: "none" } : undefined}
          className="mx-auto max-w-lg rounded-t-(--pp-radius-2xl) border-2 border-b-0 border-(--pp-neutral) p-0"
        >
          <div
            onPointerDown={(e) => {
              startYRef.current = e.clientY
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={(e) => {
              if (startYRef.current !== null) {
                setDragY(Math.max(0, e.clientY - startYRef.current))
              }
            }}
            onPointerUp={(e) => {
              e.currentTarget.releasePointerCapture(e.pointerId)
              if (dragY > 70) {
                resetAndClose()
              } else {
                setDragY(0)
                startYRef.current = null
              }
            }}
            className="flex cursor-grab touch-none flex-col items-center pt-3 pb-2 active:cursor-grabbing"
          >
            <div className="h-1.5 w-12 rounded-full bg-(--pp-neutral)/30" />
            <span className="mt-1 text-[11px] text-(--pp-ink-subtle)">向下拖动横条可收起</span>
          </div>

          <div className="space-y-4 px-5 pt-1 pb-6">
            <SheetHeader className="p-0">
              <SheetTitle>快速设置本轮目标</SheetTitle>
              <SheetDescription>手机单手操作时从屏幕底部滑出，拇指不用够到屏幕顶端。</SheetDescription>
            </SheetHeader>
            <Input defaultValue="阅读论文第 4 章并整理笔记" />
            <div className="flex gap-2.5">
              <Button variant="ghost" className="flex-1" onClick={resetAndClose}>
                取消
              </Button>
              <Button className="flex-1" onClick={resetAndClose}>
                保存目标
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

function StatusBlockDemo() {
  const [kind, setKind] = React.useState<StatusKind>("404")
  const kinds: { id: StatusKind; label: string }[] = [
    { id: "404", label: "404 未找到" },
    { id: "403", label: "403 无权限" },
    { id: "500", label: "500 服务异常" },
    { id: "maintenance", label: "计划内维护" },
    { id: "empty", label: "全新空工作区" },
  ]
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {kinds.map((k) => (
          <Button
            key={k.id}
            size="xs"
            variant={kind === k.id ? "default" : "secondary"}
            onClick={() => setKind(k.id)}
          >
            {k.label}
          </Button>
        ))}
      </div>
      <StatusBlock
        kind={kind}
        pathLabel={kind === "empty" ? undefined : "/api/v1/workspaces/plum"}
        traceId={kind === "empty" ? undefined : "req_9f3a2c81"}
      />
    </div>
  )
}

function AppShellRealDemo() {
  const [active, setActive] = React.useState("focus")
  const titles: Record<string, string> = {
    focus: "开始专注",
    challenge: "好友挑战",
    review: "本周回顾",
    settings: "偏好设置",
  }
  return (
    <div className="overflow-hidden rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-background">
      <AppShell
        className="h-[520px]"
        title={titles[active] ?? "开始专注"}
        active={active}
        onNavigate={(k) => setActive(k)}
        brand={{
          mark: <PixelArt art="planet" size={24} />,
          name: "小行星",
          sub: "Plum Pixel",
        }}
        nav={[
          { key: "focus", label: "专注", icon: "target" },
          { key: "challenge", label: "挑战", icon: "trophy" },
          { key: "review", label: "回顾", icon: "chart" },
          { key: "settings", label: "设置", icon: "gear" },
        ]}
        right={
          <>
            <LiveChip>专注中 · 12:34</LiveChip>
            <UserChip
              avatar={<PixelAvatar art="cat" size={32} />}
              name="早睡早起"
              badge={<LevelBadge level={2}>熟练</LevelBadge>}
            />
          </>
        }
        mobileRight={<Badge variant="count">2</Badge>}
        me={{
          avatar: <PixelAvatar art="cat" size={36} />,
          title: "早睡早起",
          sub: "ID 10492 · 在线",
        }}
      >
        <div className="space-y-4">
          <Panel title={`${titles[active] ?? "开始专注"} · 真实 AppShell 外壳`}>
            <p className="text-sm leading-relaxed text-(--pp-ink-muted)">
              电脑端固定深紫侧栏 + 64px 顶栏，手机竖屏自动切换为 48px 吸顶标题栏 + 56px 底部标签栏。传入{" "}
              <code>className=&quot;h-[520px]&quot;</code> 嵌入预览框时自管滚动，不会溢出遮挡外层顶栏。
            </p>
          </Panel>
          <Panel title="本周完成概览">
            <StatTiles>
              <StatTile label="完成轮次" value="28" />
              <StatTile label="达成率" value="87.5%" />
              <StatTile label="连胜天数" value="9 天" mobileValue="9d" />
            </StatTiles>
          </Panel>
        </div>
      </AppShell>
    </div>
  )
}

function SwipeSheetDemo() {
  const [open, setOpen] = React.useState(false)
  const [picked, setPicked] = React.useState("rocket")
  const items = [
    { id: "cat", title: "小橘猫", sub: "★★★☆☆ · 温和陪伴", body: "每隔 25 分钟轻声提醒休息。", media: <PixelAvatar art="cat" size={64} /> },
    { id: "rocket", title: "小火箭", sub: "★★★★☆ · 冲刺模式", body: "全程不打扰，适合攻克难题。", media: <PixelAvatar art="rocket" size={64} /> },
    { id: "planet", title: "小行星", sub: "★★★★★ · 严格监督", body: "切出页面超过 30 秒记为中断。", media: <PixelAvatar art="planet" size={64} /> },
  ]
  const cur = items.find((x) => x.id === picked) ?? items[0]
  return (
    <div className="max-w-md space-y-3">
      <PickerRow
        media={cur.media}
        title={cur.title}
        sub={cur.sub}
        onClick={() => setOpen(true)}
      />
      <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>
        打开全屏 SwipeSheet 滑选器
      </Button>
      {open && (
        <SwipeSheet
          title="选择陪伴角色"
          hint="左右滑动浏览，点选后确认"
          items={items}
          value={picked}
          onPick={(id) => {
            setPicked(id)
            setOpen(false)
          }}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  )
}

function OptionCardDemo() {
  const [sel, setSel] = React.useState("deep")
  return (
    <OptionGroup label="选择专注模式" columns={3}>
      <OptionCard title="番茄钟" description="25 分钟 · 休息 5 分钟" selected={sel === "pomo"} onSelect={() => setSel("pomo")} />
      <OptionCard title="深度专注" description="50 分钟 · 休息 10 分钟" selected={sel === "deep"} onSelect={() => setSel("deep")} />
      <OptionCard title="自由计时" description="规则待定" disabled corner={<Badge variant="warning">待定</Badge>} />
    </OptionGroup>
  )
}

function SwitchChoicesDemo() {
  const [on1, setOn1] = React.useState(true)
  const [on2, setOn2] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Label className="cursor-pointer">
        <Switch checked={on1} onCheckedChange={setOn1} />
        允许好友旁听（开启）
      </Label>
      <Label className="cursor-pointer">
        <Switch checked={on2} onCheckedChange={setOn2} />
        结束提示音（关闭）
      </Label>
      <Label className="cursor-pointer">
        <Switch size="sm" checked={on1} onCheckedChange={setOn1} />
        小号 sm
      </Label>
    </div>
  )
}

export const EXAMPLES: Record<string, ExampleSpec> = {
  button: {
    usage: `import { Button } from "@/components/ui/button"

<div className="flex flex-wrap gap-2.5">
  <Button>开始专注</Button>
  <Button variant="secondary">查看</Button>
  <Button variant="ink">深紫强调</Button>
  <Button variant="cream">回到专注</Button>
  <Button variant="outline">邀请好友</Button>
  <Button variant="destructive">清除</Button>
  <Button variant="ghost">取消</Button>
  <Button size="lg" className="shadow-pixel">快速开始</Button>
</div>`,
    render: () => (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button>开始专注</Button>
          <Button variant="secondary">查看</Button>
          <Button variant="ink">深紫强调</Button>
          <Button variant="cream">回到专注</Button>
          <Button variant="outline">邀请好友</Button>
          <Button variant="destructive">清除</Button>
          <Button variant="ghost">取消</Button>
          <Button variant="link">了解更多</Button>
          <Button disabled>不可用</Button>
        </div>
        <div className="flex flex-wrap items-end gap-2.5 border-t border-(--pp-base-200) pt-4">
          <Button size="xs">xs 24px</Button>
          <Button size="sm">sm 32px</Button>
          <Button>默认 (40/48)</Button>
          <Button size="lg" className="shadow-pixel">lg 64px 英雄按钮</Button>
          <Button size="icon" variant="secondary" aria-label="新建"><PlusIcon /></Button>
        </div>
      </div>
    ),
  },

  "button-group": {
    usage: `import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

<ButtonGroup>
  <Button variant="outline">按天</Button>
  <Button variant="outline">按周</Button>
  <Button variant="outline">按月</Button>
</ButtonGroup>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-4">
        <ButtonGroup>
          <Button variant="outline">按天</Button>
          <Button variant="outline">按周</Button>
          <Button variant="outline">按月</Button>
        </ButtonGroup>
        <ButtonGroup>
          <ButtonGroupText>当前范围</ButtonGroupText>
          <Button variant="secondary">近 7 天</Button>
        </ButtonGroup>
      </div>
    ),
  },

  toggle: {
    usage: `import { Toggle } from "@/components/ui/toggle"

<Toggle variant="outline"><FilterIcon /> 只看异常</Toggle>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <Toggle defaultPressed><BoldIcon /> 加粗</Toggle>
        <Toggle variant="outline"><FilterIcon /> 只看异常</Toggle>
        <Toggle variant="outline" size="lg">大号与主按钮同高</Toggle>
      </div>
    ),
  },

  "toggle-group": {
    usage: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup type="single" variant="outline" spacing={0} defaultValue="7d">
  <ToggleGroupItem value="3d">最近 3 天</ToggleGroupItem>
  <ToggleGroupItem value="7d">最近 7 天</ToggleGroupItem>
  <ToggleGroupItem value="30d">最近 30 天</ToggleGroupItem>
</ToggleGroup>`,
    render: () => (
      <div className="space-y-3">
        <ToggleGroup type="single" variant="outline" spacing={0} defaultValue="7d">
          <ToggleGroupItem value="3d">最近 3 天</ToggleGroupItem>
          <ToggleGroupItem value="7d">最近 7 天</ToggleGroupItem>
          <ToggleGroupItem value="30d">最近 30 天</ToggleGroupItem>
        </ToggleGroup>
      </div>
    ),
  },

  kbd: {
    usage: `import { Kbd } from "@/components/ui/kbd"

<div className="flex items-center gap-1.5">
  <Kbd>⌘</Kbd><Kbd>K</Kbd>
</div>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm">快速打开搜索：</span>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
        <span className="ml-4 text-sm">确认提交：</span>
        <Kbd>⌘</Kbd>
        <Kbd>Enter</Kbd>
      </div>
    ),
  },

  field: {
    usage: `import { Field, FieldDescription, FieldError, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field>
  <FieldLabel htmlFor="room">自习室名</FieldLabel>
  <Input id="room" defaultValue="周末早起" />
  <FieldDescription>2–12 个字，好友可见</FieldDescription>
</Field>`,
    render: () => (
      <div className="@container max-w-xl">
        <div className="grid grid-cols-1 gap-4 @[26rem]:grid-cols-2 mobile:grid-cols-1">
          <Field>
            <FieldLabel htmlFor="f-room">自习室名</FieldLabel>
            <Input id="f-room" defaultValue="周末早起冲刺" />
            <FieldDescription>2–12 个字，好友能看到</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="f-code">验证码（错误示例）</FieldLabel>
            <Input id="f-code" defaultValue="4821" aria-invalid className="font-mono" />
            <FieldError>验证码已过期，请重新获取</FieldError>
          </Field>
        </div>
      </div>
    ),
  },

  input: {
    usage: `import { Input } from "@/components/ui/input"

<Input placeholder="比如：周末早起" />`,
    render: () => (
      <div className="max-w-md space-y-3">
        <Input placeholder="比如：周末早起（点进来查看墨色聚焦边框）" />
        <Input defaultValue="UID 90880695" disabled />
      </div>
    ),
  },

  "input-group": {
    usage: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

<InputGroup>
  <InputGroupAddon align="inline-start"><SearchIcon className="size-4" /></InputGroupAddon>
  <InputGroupInput placeholder="按昵称或 UID 查询…" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton size="xs" variant="secondary">查询</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,
    render: () => (
      <div className="max-w-md">
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <SearchIcon className="size-4 text-(--pp-ink-muted)" />
          </InputGroupAddon>
          <InputGroupInput placeholder="按昵称或 UID 查询…" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="xs" variant="secondary">查询</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    ),
  },

  textarea: {
    usage: `import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="写给自己的话…" />`,
    render: () => (
      <div className="max-w-md">
        <Textarea defaultValue={"第一阶段：完成交互式组件文档站。\n第二阶段：补充通用页面模板与像素图标库。"} />
      </div>
    ),
  },

  "native-select": {
    usage: `import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

<NativeSelect defaultValue="deep">
  <NativeSelectOption value="deep">深度专注 · 50 分钟</NativeSelectOption>
  <NativeSelectOption value="pomo">番茄钟 · 25 分钟</NativeSelectOption>
</NativeSelect>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <NativeSelect defaultValue="deep" className="w-56">
          <NativeSelectOption value="deep">深度专注 · 50 分钟</NativeSelectOption>
          <NativeSelectOption value="pomo">番茄钟 · 25 分钟</NativeSelectOption>
          <NativeSelectOption value="sprint">冲刺 · 90 分钟</NativeSelectOption>
        </NativeSelect>
        <Input defaultValue="与旁边的 Input 完全同高同字号" className="w-64" />
      </div>
    ),
  },

  select: {
    usage: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Select defaultValue="deep">
  <SelectTrigger className="w-52"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="deep">深度专注</SelectItem>
    <SelectItem value="pomo">番茄钟</SelectItem>
  </SelectContent>
</Select>`,
    render: () => (
      <Select defaultValue="deep">
        <SelectTrigger className="w-56">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="deep">深度专注 · 50 分钟</SelectItem>
          <SelectItem value="pomo">番茄钟 · 25 分钟</SelectItem>
          <SelectItem value="room">好友自习室</SelectItem>
        </SelectContent>
      </Select>
    ),
  },

  combobox: {
    usage: `// 安装时会自动拉取底层依赖：npx shadcn@latest add @plum/combobox`,
    render: () => (
      <div className="max-w-md space-y-2">
        <div className="flex min-h-(--pp-control-md) mobile:min-h-(--pp-control-md-touch) flex-wrap items-center gap-1.5 rounded-(--pp-radius-btn) border border-input bg-(--pp-base-100) px-3 py-1">
          <span className="flex h-6 items-center gap-1 rounded-(--pp-radius-btn) bg-secondary px-2.5 text-xs font-medium text-secondary-foreground">
            早睡早起 <XIcon className="size-3" />
          </span>
          <span className="flex h-6 items-center gap-1 rounded-(--pp-radius-btn) bg-secondary px-2.5 text-xs font-medium text-secondary-foreground">
            深度专注 <XIcon className="size-3" />
          </span>
          <span className="px-1 text-sm text-(--pp-placeholder)">继续输入筛选标签…</span>
        </div>
        <p className="text-xs text-(--pp-ink-subtle)">多选标签自动采用柔和暖灰 secondary，不抢输入框焦点。</p>
      </div>
    ),
  },

  checkbox: {
    usage: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

<Label><Checkbox defaultChecked /> 专注期间静音通知</Label>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-6">
        <Label className="cursor-pointer"><Checkbox defaultChecked /> 专注期间自动静音</Label>
        <Label className="cursor-pointer"><Checkbox /> 允许陌生人围观</Label>
      </div>
    ),
  },

  "radio-group": {
    usage: `import { Field, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"`,
    render: () => (
      <RadioGroup defaultValue="strict" className="max-w-md">
        <FieldLabel className="cursor-pointer">
          <Field orientation="horizontal">
            <RadioGroupItem value="gentle" />
            <div>
              <FieldTitle>温和模式</FieldTitle>
              <FieldDescription>切出窗口只做记录，不中断计时</FieldDescription>
            </div>
          </Field>
        </FieldLabel>
        <FieldLabel className="cursor-pointer">
          <Field orientation="horizontal">
            <RadioGroupItem value="strict" />
            <div>
              <FieldTitle>严格模式</FieldTitle>
              <FieldDescription>离开页面超过 30 秒判定本次挑战失败</FieldDescription>
            </div>
          </Field>
        </FieldLabel>
      </RadioGroup>
    ),
  },

  switch: {
    usage: `import { Switch } from "@/components/ui/switch"

<Switch defaultChecked />`,
    render: () => <SwitchChoicesDemo />,
  },

  slider: {
    usage: `import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[50]} max={120} step={5} />`,
    render: () => (
      <div className="max-w-md space-y-2">
        <div className="flex justify-between text-xs font-bold">
          <span>单次专注时长</span>
          <span>50 分钟</span>
        </div>
        <Slider defaultValue={[50]} max={100} step={5} />
      </div>
    ),
  },

  "input-otp": {
    usage: `import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"`,
    render: () => (
      <div className="inline-flex rounded-(--pp-radius-xl)">
        {["4", "8", "2", "1", "", ""].map((ch, idx) => (
          <div
            key={idx}
            data-active={idx === 4}
            className="flex size-12 items-center justify-center border-y border-r border-input bg-(--pp-base-100) font-mono text-base font-bold first:rounded-l-(--pp-radius-xl) first:border-l last:rounded-r-(--pp-radius-xl) data-[active=true]:z-10 data-[active=true]:border-(--pp-neutral) data-[active=true]:outline-2 data-[active=true]:outline-primary"
          >
            {ch}
          </div>
        ))}
      </div>
    ),
  },

  calendar: {
    usage: `// Popover + Calendar 组合用法见下方 DatePicker 规范说明`,
    render: () => (
      <div className="inline-block rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-base-100) p-3 shadow-(--pp-shadow-pixel-sm)">
        <div className="mb-2 flex items-center justify-between px-1 text-sm font-bold">
          <Button variant="ghost" size="icon-xs" aria-label="上月"><ChevronLeftIcon /></Button>
          <span>2026 年 12 月</span>
          <Button variant="ghost" size="icon-xs" aria-label="下月"><ChevronRightIcon /></Button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {["一", "二", "三", "四", "五", "六", "日"].map((d) => (
            <span key={d} className="py-1 font-bold text-(--pp-ink-subtle)">{d}</span>
          ))}
          {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
            <button
              key={day}
              type="button"
              className={`size-8 cursor-pointer rounded-(--pp-radius-btn) text-xs font-semibold ${
                day === 22
                  ? "border-2 border-(--pp-neutral) bg-primary font-bold text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>
    ),
  },

  label: {
    usage: `import { Label } from "@/components/ui/label"`,
    render: () => (
      <Label className="cursor-pointer">
        <Checkbox defaultChecked /> 点击整行文字都能切换勾选状态
      </Label>
    ),
  },

  form: {
    usage: `// 搭配 react-hook-form + zod 使用：npx shadcn@latest add @plum/form`,
    render: () => (
      <div className="max-w-sm space-y-3">
        <Field>
          <FieldLabel>昵称</FieldLabel>
          <Input defaultValue="早睡早起" />
        </Field>
        <Button size="sm">保存资料</Button>
      </div>
    ),
  },

  "app-shell": {
    usage: `import { AppShell } from "@/components/recipes/app-shell"

// 默认铺满视口；嵌进预览框或局部容器时通过 className 给定高度即可自管滚动
<AppShell
  title="开始专注"
  active={active}
  onNavigate={setActive}
  nav={[
    { key: "focus", label: "专注", icon: "target" },
    { key: "challenge", label: "挑战", icon: "trophy" },
    { key: "review", label: "回顾", icon: "chart" },
    { key: "settings", label: "设置", icon: "gear" },
  ]}
>
  {children}
</AppShell>`,
    render: () => <AppShellRealDemo />,
  },

  "admin-shell": {
    usage: `import { AdminShell } from "@/components/recipes/admin-shell"

// 默认铺满视口（h-dvh），只有内容区滚动；放进页面或预览时用 className 给高度
<AdminShell title="小行星 · 运营后台" nav={nav} active="records" onNavigate={go}>
  <PageTitle title="专注记录查询" />
</AdminShell>`,
    render: () => (
      <div className="overflow-hidden rounded-(--pp-radius-xl) border-2 border-(--pp-neutral)">
        <AdminShell
          title="小行星 · 运营后台"
          badges={<Badge variant="accent">演示数据</Badge>}
          nav={[
            { key: "records", group: "日常业务", label: "专注记录", icon: "list" },
            { key: "users", group: "日常业务", label: "用户管理", icon: "users", badge: <Badge variant="count">3</Badge> },
            { key: "security", group: "系统配置", label: "安全策略", icon: "shield" },
          ]}
          active="records"
          onNavigate={() => {}}
          navFooter="数据每 5 分钟同步"
          className="h-[420px]"
        >
          <PageTitle title="专注记录查询" badges={<Badge variant="info">全量</Badge>} description="深紫 L 形一体外框（顶栏 + 侧栏）固定，只有这一栏暖纸画布滚动。" />
          <Panel title="今日概况">
            <FactSheet>
              <Fact label="今日专注次数">1,284</Fact>
              <Fact label="人均时长">38 分钟</Fact>
            </FactSheet>
          </Panel>
        </AdminShell>
      </div>
    ),
  },

  panel: {
    usage: `import { Panel, Inset } from "@/components/plum/panel"

<Panel title="今日目标" extra={<Button size="sm" variant="secondary">编辑</Button>}>
  <Inset>番茄钟是一个人的专注模式，中途离开不扣分。</Inset>
</Panel>`,
    render: () => (
      <Panel title="今日目标" extra={<Button size="sm" variant="secondary">编辑</Button>}>
        <p className="text-sm">完成组件库交互文档站与样式收官验收。</p>
        <Inset className="mt-3">Inset 扁平内嵌块：放在面板内部补充说明，不加墨线和投影。</Inset>
      </Panel>
    ),
  },

  card: {
    usage: `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"`,
    render: () => (
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>创建好友自习室</CardTitle>
          <CardDescription>邀请链接生成后 24 小时内有效</CardDescription>
        </CardHeader>
        <CardContent>
          <Input defaultValue="周末早起读书会" />
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="ghost">取消</Button>
          <Button>生成邀请</Button>
        </CardFooter>
      </Card>
    ),
  },

  "option-card": {
    usage: `import { OptionCard, OptionGroup } from "@/components/plum/option-card"`,
    render: () => <OptionCardDemo />,
  },

  "picker-row": {
    usage: `import { PickerRow } from "@/components/plum/picker-row"`,
    render: () => (
      <div className="max-w-md">
        <PickerRow
          media={<PixelAvatar art="rocket" size={48} />}
          title="小火箭陪伴"
          sub={<><Stars n={4} /> · 均衡提醒</>}
        />
      </div>
    ),
  },

  "entry-tile": {
    usage: `import { EntryTile } from "@/components/plum/entry-tile"`,
    render: () => (
      <div className="grid max-w-lg grid-cols-2 gap-4">
        <EntryTile
          title="单人专注"
          description="番茄钟 · 深度冲刺"
          art={<PixelArt art="rocket" size={48} />}
        />
        <EntryTile
          title="好友自习室"
          description="2 位好友正在专注"
          art={<PixelArt art="planet" size={48} />}
          corner={<Badge variant="count">2</Badge>}
        />
      </div>
    ),
  },

  accordion: {
    usage: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"`,
    render: () => (
      <Accordion type="single" collapsible defaultValue="q1" className="max-w-lg">
        <AccordionItem value="q1">
          <AccordionTrigger>为什么电脑默认高度是 40px、手机是 48px？</AccordionTrigger>
          <AccordionContent>电脑鼠标指针精确到 1px，40px 在弹窗与表格里比例最协调；手机拇指触控按 Apple/Google 规范保持 48px 防误触。</AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger>组件安装后可以自己改代码吗？</AccordionTrigger>
          <AccordionContent>完全可以。shadcn CLI 把源码直接写入你的 src/components 目录，无黑盒运行时绑定。</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },

  collapsible: {
    usage: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"`,
    render: () => (
      <Collapsible className="max-w-md space-y-2">
        <div className="flex items-center justify-between rounded-(--pp-radius-xl) border border-(--pp-base-300) bg-card px-3.5 py-2.5">
          <span className="text-sm font-bold">展开查看高级筛选条件</span>
          <CollapsibleTrigger asChild>
            <Button variant="secondary" size="xs">展开 / 收起</Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent>
          <Inset>支持按 UID、专注模式、异常中断原因进行组合过滤。</Inset>
        </CollapsibleContent>
      </Collapsible>
    ),
  },

  resizable: {
    usage: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"`,
    render: () => <ResizableDemo />,
  },

  "scroll-area": {
    usage: `import { ScrollArea } from "@/components/ui/scroll-area"`,
    render: () => (
      <ScrollArea className="h-36 max-w-sm rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-card p-3">
        <div className="space-y-2 text-sm">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="flex justify-between border-b border-(--pp-base-200) pb-1.5">
              <span>专注打卡记录 #{i + 1}</span>
              <span className="font-mono text-xs text-(--pp-ink-subtle)">50 分钟</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },

  separator: {
    usage: `import { Separator } from "@/components/ui/separator"`,
    render: () => (
      <div className="max-w-sm space-y-2 text-sm">
        <div className="font-bold">Plum Pixel 设计系统</div>
        <Separator />
        <div className="flex h-5 items-center gap-3 text-xs text-(--pp-ink-muted)">
          <span>Tokens</span>
          <Separator orientation="vertical" />
          <span>shadcn</span>
          <Separator orientation="vertical" />
          <span>Ant Design 6</span>
        </div>
      </div>
    ),
  },

  "aspect-ratio": {
    usage: `import { AspectRatio } from "@/components/ui/aspect-ratio"`,
    render: () => (
      <div className="w-64">
        <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-(--pp-tray)">
          <PixelArt art="rocket" size={48} />
        </AspectRatio>
      </div>
    ),
  },

  direction: {
    usage: `import { DirectionProvider } from "@/components/ui/direction"`,
    render: () => <Inset className="max-w-md">统一设置包裹区域内的文字是从左往右（LTR）还是从右往左（RTL）排列。</Inset>,
  },

  table: {
    usage: `import { Panel } from "@/components/plum/panel"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"`,
    render: () => (
      <Panel title="专注记录明细" flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>用户</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="tabular-nums">时长</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell><CellStack sub="UID 90880695">早睡早起</CellStack></TableCell>
              <TableCell><StatusDot status="online">在线</StatusDot></TableCell>
              <TableCell className="tabular-nums">50 分钟</TableCell>
              <TableCell className="text-right"><Button size="sm" variant="secondary">查看</Button></TableCell>
            </TableRow>
            <TableRow>
              <TableCell><CellStack sub="UID 10000042">小番茄</CellStack></TableCell>
              <TableCell><StatusDot status="busy">专注中</StatusDot></TableCell>
              <TableCell className="tabular-nums">25 分钟</TableCell>
              <TableCell className="text-right"><Button size="sm" variant="ghost" className="text-(--pp-error-text)">移除</Button></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Panel>
    ),
  },

  "list-row": {
    usage: `import { List, ListRow } from "@/components/plum/list-row"`,
    render: () => (
      <Panel title="好友列表">
        <List>
          <ListRow
            media={<PixelAvatar art="cat" size={44} />}
            title="早睡早起"
            titleExtra={<LevelBadge level={2} size="md">熟练</LevelBadge>}
            sub="个人ID 90880695"
            meta={<StatusDot status="online">在线</StatusDot>}
            actions={<Button size="sm">邀请专注</Button>}
          />
          <ListRow
            media={<PixelAvatar art="plant" size={44} />}
            title="阿塔"
            titleExtra={<LevelBadge level={5} size="md">能手</LevelBadge>}
            sub="个人ID 23571113"
            meta={<StatusDot status="busy">深度专注中 · 剩 18:20</StatusDot>}
            actions={<Button size="sm" variant="secondary">旁听</Button>}
          />
        </List>
      </Panel>
    ),
  },

  item: {
    usage: `import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"`,
    render: () => (
      <Item variant="outline" className="max-w-md p-3">
        <ItemMedia><PixelAvatar art="book" size={40} /></ItemMedia>
        <ItemContent>
          <ItemTitle>每日阅读打卡</ItemTitle>
          <ItemDescription>连续完成 7 天解锁新像素头像</ItemDescription>
        </ItemContent>
        <ItemActions><Button size="sm" variant="secondary">去打卡</Button></ItemActions>
      </Item>
    ),
  },

  "fact-sheet": {
    usage: `import { Fact, FactSheet, PageTitle } from "@/components/plum/fact-sheet"`,
    render: () => (
      <div className="space-y-4">
        <PageTitle
          title="用户专注详情"
          badges={<><Badge variant="info">全量</Badge><Badge variant="success">可导出</Badge></>}
          description="查看单次专注计时的客户端上报记录与中断原因。"
        />
        <FactSheet>
          <Fact label="用户昵称">早睡早起 (UID 90880695)</Fact>
          <Fact label="专注模式">深度专注 · 50 分钟</Fact>
          <Fact label="结算结论" wide>全程未切出窗口，正常完成并计入连胜。</Fact>
        </FactSheet>
      </div>
    ),
  },

  stat: {
    usage: `import { StatCard, StatTile, StatTiles } from "@/components/plum/stat"`,
    render: () => (
      <div className="@container space-y-4">
        <Panel title="面板内 StatTiles">
          <StatTiles>
            <StatTile label="总次数" value="55" />
            <StatTile label="完成率" value="83.6%" />
            <StatTile label="累计时长" value="18 小时 20 分" mobileValue="18h20m" />
          </StatTiles>
        </Panel>
        <div className="grid grid-cols-1 gap-3 @[26rem]:grid-cols-2 mobile:grid-cols-1">
          <StatCard label="平均单次时长" tag={<Badge variant="accent">演示</Badge>} value="42.5 分钟" note="近 7 天共 197 条记录" />
          <StatCard label="次日留存率" value="64.2%" note="较上周 +4.8%" />
        </div>
      </div>
    ),
  },

  charts: {
    usage: `import { BarList, ColumnChart, RadarChart } from "@/components/plum/charts"`,
    render: () => (
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @[38rem]:grid-cols-2 mobile:grid-cols-1">
          <Panel title="习惯排行 (BarList)">
            <BarList
              rows={[
                { label: "写代码", value: 42 },
                { label: "阅读论文", value: 28 },
                { label: "英语听力", value: 19 },
              ]}
            />
          </Panel>
          <Panel title="每日专注分钟 (ColumnChart)">
            <ColumnChart
              data={[
                { label: "周一", value: 50 },
                { label: "周二", value: 75 },
                { label: "周三", value: 45 },
                { label: "周四", value: 100 },
                { label: "周五", value: 80 },
              ]}
            />
          </Panel>
          <Panel title="专注六维画像 (RadarChart)" className="@[38rem]:col-span-2 mobile:col-span-1">
            <RadarChart
              size={220}
              axes={[
                { name: "时长", desc: "本周总时长达标度" },
                { name: "连胜", desc: "连续打卡天数" },
                { name: "早起", desc: "9 点前开启专注比例" },
                { name: "定力", desc: "零中断完成率" },
                { name: "结伴", desc: "好友自习室参与次数" },
                { name: "复盘", desc: "结束后填写总结比例" },
              ]}
              values={[0.85, 0.72, 0.9, 0.8, 0.65, 0.76]}
            />
          </Panel>
        </div>
      </div>
    ),
  },

  chart: {
    usage: `// 安装 Recharts 容器：npx shadcn@latest add @plum/chart`,
    render: () => (
      <div className="space-y-2">
        <div className="flex flex-wrap gap-3">
          {["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5"].map((v, i) => (
            <div key={v} className="flex items-center gap-2 rounded-(--pp-radius-lg) border border-(--pp-neutral) bg-card px-3 py-1.5 text-xs font-bold">
              <span className="size-3 border border-(--pp-neutral)" style={{ background: `var(${v})` }} />
              系列 {i + 1} ({v})
            </div>
          ))}
        </div>
        <p className="text-xs text-(--pp-ink-muted)">Chart 组件已将 Recharts 的默认调色板与悬浮 Tooltip 自动绑定到上述 5 个 Plum 图表色。</p>
      </div>
    ),
  },

  badge: {
    usage: `import { Badge } from "@/components/ui/badge"`,
    render: () => (
      <div className="flex flex-wrap items-center gap-2">
        <Badge>default 主色</Badge>
        <Badge variant="secondary">secondary 暖灰</Badge>
        <Badge variant="ink">ink 深紫</Badge>
        <Badge variant="outline">outline 线框</Badge>
        <Badge variant="ghost">ghost 柔和</Badge>
        <Badge variant="info">info 全量</Badge>
        <Badge variant="success">success 可导出</Badge>
        <Badge variant="warning">warning 待定</Badge>
        <Badge variant="accent">accent 演示</Badge>
        <Badge variant="pink">pink 最高级</Badge>
        <Badge variant="destructive">destructive 超时</Badge>
        <Badge variant="count">12</Badge>
      </div>
    ),
  },

  avatar: {
    usage: `import { Avatar, AvatarFallback } from "@/components/ui/avatar"`,
    render: () => (
      <div className="flex items-center gap-3">
        <Avatar data-size="sm"><AvatarFallback>小</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>早</AvatarFallback></Avatar>
        <Avatar data-size="lg"><AvatarFallback>星</AvatarFallback></Avatar>
      </div>
    ),
  },

  carousel: {
    usage: `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"`,
    render: () => <CarouselDemo />,
  },

  empty: {
    usage: `import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"`,
    render: () => (
      <Empty className="border-2 border-(--pp-base-300) bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
          <EmptyTitle>没有找到专注记录</EmptyTitle>
          <EmptyDescription>换一个时间范围或输入完整的用户 UID 再查。</EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
  },

  alert: {
    usage: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"`,
    render: () => (
      <div className="max-w-lg space-y-3">
        <Alert>
          <InfoIcon />
          <AlertTitle>本周还没有打卡记录</AlertTitle>
          <AlertDescription>完成第一次 25 分钟专注后，这里会自动生成统计曲线。</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>连接已断开</AlertTitle>
          <AlertDescription>自习室实时同步暂停，正在尝试重新连接。</AlertDescription>
        </Alert>
      </div>
    ),
  },

  notices: {
    usage: `import { ActionBar, FloatingNotice, LiveChip, PopupCard } from "@/components/plum/notices"`,
    render: () => (
      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <LiveChip>剩 12:34</LiveChip>
          <LiveChip urgent>最后 00:08</LiveChip>
        </div>
        <FloatingNotice action={<Button size="sm">回到专注</Button>} onClose={() => {}}>
          你有一次 <b>深度专注</b> 正在后台计时
        </FloatingNotice>
        <PopupCard
          media={<PixelAvatar art="rocket" size={44} />}
          title="小番茄 邀请你一起专注"
          description="番茄钟 · 25 分钟"
          count={9}
          progress={{ value: 7, max: 10 }}
          actions={
            <>
              <Button variant="ghost" size="sm">拒绝</Button>
              <Button size="sm">接受邀请</Button>
            </>
          }
        />
        <div className="overflow-hidden rounded-(--pp-radius-xl) border-2 border-(--pp-neutral)">
          <ActionBar standalone className="static" action={<Button size="sm">立即开始</Button>}>
            已选：<b>深度专注 · 50 分钟</b>
          </ActionBar>
        </div>
      </div>
    ),
  },

  marks: {
    usage: `import { ColorSquares, Highlight, LevelBadge, Stars, StatusDot } from "@/components/plum/marks"`,
    render: () => (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {[0, 2, 4, 6, 8].map((lv) => (
            <LevelBadge key={lv} level={lv} size="md">Lv.{lv + 1}</LevelBadge>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <StatusDot status="online">在线</StatusDot>
          <StatusDot status="away">自习室中</StatusDot>
          <StatusDot status="busy">专注中</StatusDot>
          <StatusDot status="offline">离线</StatusDot>
          <Stars n={4} />
          <ColorSquares colors={["var(--pp-tag-blue)", "var(--pp-tag-green)"]} title="学习 · 阅读" label />
        </div>
        <div className="text-sm">
          搜索高亮示例：<Highlight text="早睡早起完成了 50 分钟深度专注" query="深度专注" />
        </div>
      </div>
    ),
  },

  "note-pin": {
    usage: `import { NotePin } from "@/components/plum/note-pin"`,
    render: () => (
      <div className="flex items-center gap-3 text-sm">
        <span>自由计时结算规则</span>
        <NotePin n={1} title="未满 10 分钟是否计入总时长？" where="开始专注页" meanwhile="原型暂按不计入处理。">
          产品文档第 3 节尚未明确最短有效时长阈值，点击圆钉可在最顶层查看批注详情。
        </NotePin>
        <span className="text-xs text-(--pp-ink-muted)">← 点击黄色编号圆钉弹出批注卡</span>
      </div>
    ),
  },

  sonner: {
    usage: `import { toast } from "sonner"\ntoast.success("已复制自习室邀请链接")`,
    render: () => (
      <div className="inline-flex items-center gap-3 rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-white) px-4 py-3 text-sm font-semibold shadow-(--pp-shadow-pixel-sm)">
        <StatusDot status="online" />
        已复制自习室邀请链接，快发给好友吧
      </div>
    ),
  },

  toast: {
    usage: `// Base UI 原生 Toast 样式与 Sonner 完全一致（白纸底 + 2px 墨线 + 2px 硬投影）`,
    render: () => (
      <div className="inline-flex items-center gap-3 rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-white) px-4 py-3 text-sm font-semibold shadow-(--pp-shadow-pixel-sm)">
        设置已保存并立即生效
      </div>
    ),
  },

  progress: {
    usage: `import { Progress } from "@/components/ui/progress"\n\n<Progress value={68} />`,
    render: () => (
      <div className="max-w-md space-y-2">
        <div className="flex justify-between text-xs font-bold">
          <span>本周目标进度</span>
          <span>68%</span>
        </div>
        <Progress value={68} />
      </div>
    ),
  },

  skeleton: {
    usage: `import { Skeleton } from "@/components/ui/skeleton"`,
    render: () => (
      <div className="flex max-w-sm items-center gap-3">
        <Skeleton className="size-12 rounded-(--pp-radius-xl)" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-48" />
        </div>
      </div>
    ),
  },

  spinner: {
    usage: `import { Spinner } from "@/components/ui/spinner"`,
    render: () => (
      <div className="flex items-center gap-4">
        <Spinner />
        <Button disabled><Spinner /> 正在创建…</Button>
      </div>
    ),
  },

  dialog: {
    usage: `import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"`,
    render: () => (
      <Dialog>
        <DialogTrigger asChild>
          <Button>打开模态对话框 (Dialog)</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认创建好友自习室</DialogTitle>
            <DialogDescription>创建后邀请链接 24 小时内有效。</DialogDescription>
          </DialogHeader>
          <p className="text-sm">自习室「周末早起」· 番茄钟 25 分钟 · 仅受邀好友可进。</p>
          <DialogFooter>
            <Button variant="ghost">取消</Button>
            <Button>确认创建</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },

  "alert-dialog": {
    usage: `import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"`,
    render: () => (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive"><Trash2Icon /> 清除演示数据</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>清除本地演示数据？</AlertDialogTitle>
            <AlertDialogDescription>清除后回到初始状态，当前登录身份不会改变。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction variant="destructive">确认清除</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },

  sheet: {
    usage: `import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"`,
    render: () => (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="secondary">打开右侧抽屉 (Sheet)</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>专注偏好设置</SheetTitle>
            <SheetDescription>修改后对下一次计时立即生效。</SheetDescription>
          </SheetHeader>
          <div className="p-6 pt-0 space-y-4">
            <Field>
              <FieldLabel>休息时长（分钟）</FieldLabel>
              <Input defaultValue="10" />
            </Field>
            <Button className="w-full">保存设置</Button>
          </div>
        </SheetContent>
      </Sheet>
    ),
  },

  drawer: {
    usage: `import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"`,
    render: () => <DrawerDemo />,
  },

  "swipe-sheet": {
    usage: `import { SwipeSheet } from "@/components/plum/swipe-sheet"`,
    render: () => <SwipeSheetDemo />,
  },

  popover: {
    usage: `import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"`,
    render: () => (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline"><CalendarIcon /> 选择筛选时段</Button>
        </PopoverTrigger>
        <PopoverContent>
          <div className="font-bold">快捷时间范围</div>
          <p className="text-xs text-(--pp-ink-muted)">浮层统一采用 12px 圆角、2px 墨线与 2px 小硬投影。</p>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary">近 7 天</Button>
            <Button size="sm">近 30 天</Button>
          </div>
        </PopoverContent>
      </Popover>
    ),
  },

  "hover-card": {
    usage: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"`,
    render: () => (
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="link">@早睡早起（鼠标悬停查看名片）</Button>
        </HoverCardTrigger>
        <HoverCardContent className="w-64">
          <div className="flex items-center gap-3">
            <PixelAvatar art="cat" size={44} />
            <div>
              <div className="text-sm font-bold">早睡早起</div>
              <div className="font-mono text-xs text-(--pp-ink-subtle)">连续打卡 21 天</div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
  },

  tooltip: {
    usage: `import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"`,
    render: () => (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="secondary" size="sm">鼠标移上来查看 Tooltip</Button>
        </TooltipTrigger>
        <TooltipContent>深李子紫底配浅紫字，键盘聚焦同样可见</TooltipContent>
      </Tooltip>
    ),
  },

  command: {
    usage: `import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command"`,
    render: () => (
      <div className="max-w-md rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-popover p-2 shadow-(--pp-shadow-pixel-sm)">
        <Input placeholder="输入命令或跳转页面… (也可按 ⌘K 体验顶栏全局搜索)" />
        <div className="mt-2 space-y-1 text-sm">
          <div className="rounded-(--pp-radius-lg) bg-accent px-3 py-2 font-semibold">开始一次 50 分钟深度专注</div>
          <div className="rounded-(--pp-radius-lg) px-3 py-2">打开好友自习室列表</div>
        </div>
      </div>
    ),
  },

  tabs: {
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"`,
    render: () => (
      <Panel title="页签切换（置于纸色卡片内）">
        <Tabs defaultValue="week">
          <TabsList>
            <TabsTrigger value="week">本周统计</TabsTrigger>
            <TabsTrigger value="month">本月趋势</TabsTrigger>
            <TabsTrigger value="all">全部记录</TabsTrigger>
          </TabsList>
          <TabsContent value="week" className="pt-2">本周已完成 12 次专注，累计 9 小时 40 分。</TabsContent>
          <TabsContent value="month" className="pt-2">本月累计专注 38 小时，达成率 86.4%。</TabsContent>
          <TabsContent value="all" className="pt-2">共 197 条历史专注打卡记录。</TabsContent>
        </Tabs>
      </Panel>
    ),
  },

  sidebar: {
    usage: `import { Sidebar, SidebarProvider } from "@/components/ui/sidebar"`,
    render: () => (
      <div className="w-56 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-(--pp-neutral) p-3 text-(--pp-neutral-content) space-y-1">
        <div className="px-3 py-1 text-xs font-bold opacity-60">导航菜单</div>
        <div className="flex h-11 items-center gap-3 rounded-(--pp-radius-xl) bg-(--pp-primary) px-3 text-[15px] font-bold text-(--pp-primary-content) shadow-(--pp-shadow-pixel-sm)">
          <PixelIcon name="dashboard" /> 开始专注
        </div>
        <div className="flex h-11 items-center justify-between rounded-(--pp-radius-xl) px-3 text-[15px] hover:bg-(--pp-neutral-focus)">
          <span className="flex items-center gap-3"><PixelIcon name="friends" /> 好友</span>
          <Badge variant="count">2</Badge>
        </div>
      </div>
    ),
  },

  "dropdown-menu": {
    usage: `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"`,
    render: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">我的账号 <ChevronDownIcon /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>早睡早起 · ID 90880695</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem><UserIcon /> 个人资料</DropdownMenuItem>
          <DropdownMenuItem><SettingsIcon /> 专注设置</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive"><Trash2Icon /> 退出登录</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },

  "context-menu": {
    usage: `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"`,
    render: () => (
      <ContextMenu>
        <ContextMenuTrigger className="flex h-28 max-w-sm items-center justify-center rounded-(--pp-radius-2xl) border-2 border-dashed border-(--pp-neutral)/40 bg-card text-sm font-bold">
          在此区域点击鼠标右键唤起菜单
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>复制记录 UID</ContextMenuItem>
          <ContextMenuItem>导出本条明细</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive">标记为异常</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },

  menubar: {
    usage: `import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"`,
    render: () => (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>专注</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>新建番茄钟</MenubarItem>
            <MenubarItem>创建好友自习室</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>本周统计</MenubarItem>
            <MenubarItem>历史趋势</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
  },

  "navigation-menu": {
    usage: `import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"`,
    render: () => (
      <NavigationMenu>
        <NavigationMenuList className="gap-2">
          <NavigationMenuItem>
            <NavigationMenuLink className="rounded-(--pp-radius-btn) bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
              产品首页
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink className="rounded-(--pp-radius-btn) px-4 py-2 text-sm font-semibold hover:bg-muted">
              设计规范
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  },

  breadcrumb: {
    usage: `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"`,
    render: () => (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="#/components">运营后台</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="#/components">专注记录</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>UID 90880695</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
  },

  pagination: {
    usage: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"`,
    render: () => (
      <Pagination>
        <PaginationContent>
          <PaginationItem><PaginationPrevious href="#/components/pagination" text="上一页" /></PaginationItem>
          <PaginationItem><PaginationLink href="#/components/pagination" isActive>1</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#/components/pagination">2</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#/components/pagination">3</PaginationLink></PaginationItem>
          <PaginationItem><PaginationEllipsis /></PaginationItem>
          <PaginationItem><PaginationNext href="#/components/pagination" text="下一页" /></PaginationItem>
        </PaginationContent>
      </Pagination>
    ),
  },

  "pixel-icon": {
    usage: `import { PixelIcon, LineIcon, PixelArt } from "@/components/plum/pixel-icon"

<PixelIcon name="sparkles" size={16} />
<PixelIcon name="trophy" size={24} />`,
    render: () => (
      <div className="space-y-4">
        <div className="text-xs font-bold text-(--pp-ink-muted)">60 个内置 8×8 用户端像素图标代表（完整可搜索图标墙见「设计基础 → 像素图标与头像」）：</div>
        <div className="flex flex-wrap items-center gap-2">
          {[
            "home", "dashboard", "search", "plus", "edit", "trash", "copy", "share",
            "download", "filter", "refresh", "bell", "heart", "star", "trophy", "flame",
            "bolt", "sparkles", "clock", "calendar", "folder", "tag", "chat", "send", "play", "lock",
          ].map((n) => (
            <span key={n} className="inline-flex items-center gap-1.5 rounded-(--pp-radius-lg) border border-(--pp-base-300) bg-card px-2.5 py-1.5 font-mono text-xs font-bold">
              <PixelIcon name={n} size={16} /> {n}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-1">
          {["search", "chart", "shield", "download", "users"].map((n) => (
            <span key={n} className="inline-flex items-center gap-1.5 text-xs text-(--pp-ink-muted)">
              <LineIcon name={n} size={20} /> {n}
            </span>
          ))}
        </div>
      </div>
    ),
  },

  "pixel-avatar": {
    usage: `import { PixelAvatar, AvatarStack } from "@/components/plum/pixel-avatar"`,
    render: () => (
      <div className="flex flex-wrap items-center gap-4">
        <PixelAvatar art="cat" size={48} />
        <PixelAvatar art="rocket" size={48} />
        <PixelAvatar art="planet" size={48} />
        <PixelAvatar sprite="./assets/Characters/doux.png" size={48} />
        <PixelAvatar name="Koko" tone="secondary" size={48} />
        <AvatarStack>
          <PixelAvatar art="star" size={40} />
          <PixelAvatar art="heart" size={40} />
          <PixelAvatar art="coffee" size={40} />
        </AvatarStack>
      </div>
    ),
  },

  "use-mobile-layout": {
    usage: `import { DeviceFrame, LayoutScope, useMobileLayout } from "@/components/plum/use-mobile-layout"`,
    render: () => (
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @[30rem]:grid-cols-2 mobile:grid-cols-1">
          <LayoutScope layout="desktop" className="min-w-0 space-y-2.5 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4">
            <div className="text-xs font-bold text-(--pp-ink-muted)">强制电脑端 (40px)</div>
            <Button className="max-w-full">电脑端按钮 (40px)</Button>
          </LayoutScope>
          <LayoutScope layout="mobile" className="min-w-0 space-y-2.5 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4">
            <div className="text-xs font-bold text-(--pp-ink-muted)">强制手机端 (48px)</div>
            <Button className="w-full">手机触控按钮 (48px)</Button>
          </LayoutScope>
        </div>
      </div>
    ),
  },

  "auth-card": {
    usage: `import { AuthBlock } from "@/components/recipes/auth-card"

export default function LoginPage() {
  return (
    <main className="min-h-dvh bg-background p-4 lg:p-10 flex items-center">
      <AuthBlock
        onSubmit={({ mode, account, password, remember }) => {
          console.log(mode, account, password, remember)
        }}
      />
    </main>
  )
}`,
    render: () => <AuthBlockDemo />,
  },

  "settings-page": {
    usage: `import { SettingsBlock } from "@/components/recipes/settings-page"

export default function SettingsRoute() {
  return (
    <SettingsBlock
      email="koko@plum-pixel.dev"
      onSave={(next) => console.log("saved", next)}
    />
  )
}`,
    render: () => <SettingsBlock />,
  },

  "admin-crud-page": {
    usage: `import { AdminShell } from "@/components/recipes/admin-shell"
import { AdminCrudBlock } from "@/components/recipes/admin-crud-page"

export default function MembersPage({ members }) {
  return (
    <AdminShell
      title="Plum 运营后台"
      active="members"
      nav={[
        { key: "members", label: "成员管理", icon: "users" },
        { key: "audit", label: "操作日志", icon: "history" },
      ]}
    >
      <AdminCrudBlock
        records={members}
        onCreate={(draft) => api.post("/members", draft)}
        onStatusChange={(ids, next) => api.patch("/members/status", { ids, next })}
        onReject={(ids) => api.post("/members/reject", { ids })}
        onRoleChange={(id, role) => api.patch(\`/members/\${id}\`, { role })}
        onNotify={(text) => toast(text)}
      />
    </AdminShell>
  )
}`,
    render: () => <AdminConsoleDemo />,
  },

  "status-page": {
    usage: `import { StatusBlock } from "@/components/recipes/status-page"

export default function NotFoundPage() {
  return (
    <StatusBlock
      kind="404"
      pathLabel="/projects/archived-42"
      traceId="req_9f3a2c81"
      primaryAction={{ label: "返回首页", onClick: () => (location.href = "/") }}
    />
  )
}`,
    render: () => <StatusBlockDemo />,
  },

  "number-stepper": {
    usage: `import { NumberStepper } from "@/components/plum/number-stepper"

<NumberStepper defaultValue={50} min={5} max={180} step={5} suffix="分钟" />
<NumberStepper defaultValue={3} min={1} max={20} suffix="席" size="sm" />`,
    render: () => (
      <div className="flex flex-wrap items-end gap-6">
        <Field className="w-fit">
          <FieldLabel>单轮专注时长 (md · 40/48px)</FieldLabel>
          <NumberStepper defaultValue={50} min={5} max={180} step={5} suffix="分钟" />
        </Field>
        <Field className="w-fit">
          <FieldLabel>房间人数上限 (sm · 32px)</FieldLabel>
          <NumberStepper defaultValue={4} min={1} max={12} step={1} suffix="人" size="sm" />
        </Field>
        <Field className="w-fit">
          <FieldLabel>禁用态</FieldLabel>
          <NumberStepper defaultValue={10} disabled suffix="次" />
        </Field>
      </div>
    ),
  },

  rating: {
    usage: `import { Rating } from "@/components/plum/rating"

<Rating defaultValue={4} labels={["很差", "一般", "还行", "顺手", "非常棒"]} />
<Rating defaultValue={3} icon="heart" />
<Rating defaultValue={5} icon="flame" readOnly />`,
    render: () => (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <span className="w-28 text-xs font-bold text-(--pp-ink-muted)">星级评价 (star)：</span>
          <Rating defaultValue={4} labels={["吃力", "偏难", "适中", "顺手", "非常顺手"]} />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="w-28 text-xs font-bold text-(--pp-ink-muted)">喜爱度 (heart)：</span>
          <Rating defaultValue={3} icon="heart" labels={["无感", "还行", "喜欢", "很喜欢", "最爱"]} />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="w-28 text-xs font-bold text-(--pp-ink-muted)">挑战强度 (flame)：</span>
          <Rating defaultValue={4} icon="flame" size={16} labels={["轻松", "常规", "进阶", "高强", "极限"]} />
        </div>
      </div>
    ),
  },

  "tag-input": {
    usage: `import { TagInput } from "@/components/plum/tag-input"

<TagInput
  defaultValue={["后端开发", "React 19"]}
  suggestions={["像素风", "Tailwind v4", "TypeScript", "开源组件库"]}
  maxTags={6}
/>`,
    render: () => (
      <div className="max-w-lg">
        <Field>
          <FieldLabel htmlFor="demo-tags">项目标签（按回车或逗号添加，Backspace 删除）</FieldLabel>
          <TagInput
            id="demo-tags"
            defaultValue={["后端友好", "Plum Pixel"]}
            suggestions={["React 19", "Tailwind v4", "像素风", "双端自适应", "shadcn Registry"]}
            maxTags={6}
          />
        </Field>
      </div>
    ),
  },

  dropzone: {
    usage: `import { Dropzone } from "@/components/plum/dropzone"

<Dropzone
  accept=".json,.csv,image/*"
  acceptLabel="支持 PNG、SVG、JSON、CSV"
  maxSizeMB={5}
  onFilesChange={(files) => console.log(files)}
/>`,
    render: () => (
      <div className="max-w-lg">
        <Dropzone
          accept=".json,.csv,.svg,.png,image/*"
          acceptLabel="支持 PNG、SVG、JSON、CSV"
          maxSizeMB={5}
          defaultFiles={[
            { id: "seed-1", name: "plum-tokens.json", size: 28410, type: "application/json" },
            { id: "seed-2", name: "avatar-planet.svg", size: 4120, type: "image/svg+xml" },
          ]}
        />
      </div>
    ),
  },
}
