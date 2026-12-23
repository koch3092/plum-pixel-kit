import { CheckIcon, XIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { LevelBadge, Stars } from "@/components/plum/marks"
import { ActionBar, FloatingNotice, LiveChip, PopupCard } from "@/components/plum/notices"
import { NumberStepper } from "@/components/plum/number-stepper"
import { OptionCard, OptionGroup } from "@/components/plum/option-card"
import { Panel } from "@/components/plum/panel"
import { PickerRow } from "@/components/plum/picker-row"
import { PixelAvatar } from "@/components/plum/pixel-avatar"
import { PixelArt, PixelIcon } from "@/components/plum/pixel-icon"
import { Rating } from "@/components/plum/rating"
import { StatCard, StatTile, StatTiles } from "@/components/plum/stat"
import { LayoutScope } from "@/components/plum/use-mobile-layout"
import { AppShell, UserChip } from "@/components/recipes/app-shell"

export function ShotsPage({ kind }: { kind?: string }) {
  if (kind === "hero") return <HeroShot />
  return <ComponentsShot />
}

function HeroShot() {
  const nav = [
    { key: "focus", label: "专注", icon: "dashboard" },
    { key: "challenge", label: "挑战", icon: "puzzle" },
    { key: "goal", label: "目标", icon: "target" },
    { key: "settings", label: "设置", icon: "gear" },
  ]

  return (
    <div className="flex h-[740px] w-[1520px] items-center justify-center gap-7 bg-(--pp-base-200) p-7">
      {/* Desktop AppShell */}
      <LayoutScope
        layout="desktop"
        className="h-[684px] w-[1084px] shrink-0 overflow-hidden rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-background shadow-(--pp-shadow-pixel)"
      >
        <AppShell
          layout="desktop"
          className="h-full"
          title="开始专注"
          active="focus"
          onNavigate={() => {}}
          brand={{
            mark: <PixelArt art="planet" size={24} />,
            name: "小行星",
            sub: "专注 · 打卡",
          }}
          nav={nav}
          right={
            <>
              <LiveChip>剩 12:34</LiveChip>
              <Button size="sm" variant="secondary">
                <PixelIcon name="friends" size={16} />
                好友
                <Badge variant="count">2</Badge>
              </Button>
              <UserChip
                avatar={<PixelAvatar art="cat" size={34} />}
                name="早睡早起"
                badge={<LevelBadge level={2}>熟练</LevelBadge>}
              />
            </>
          }
          me={{
            avatar: <PixelAvatar art="cat" size={36} />,
            title: "个人信息",
            sub: "早睡早起 · 熟练",
          }}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-[1fr_252px] gap-4 items-start">
              <Panel title="选择模式">
                <OptionGroup label="专注" columns={3}>
                  <OptionCard title="番茄钟" description="25 分钟 · 休息 5 分钟" />
                  <OptionCard title="深度专注" description="50 分钟 · 休息 10 分钟" selected />
                  <OptionCard title="自由计时" description="不限时 · 即将上线" disabled />
                </OptionGroup>
                <div className="mt-3">
                  <PickerRow
                    media={<PixelAvatar art="rocket" size={44} />}
                    title="小火箭"
                    sub={
                      <>
                        <Stars n={2} /> · 均衡
                      </>
                    }
                  />
                </div>
              </Panel>

              <Panel title="本周统计">
                <div className="grid grid-cols-2 gap-3">
                  <StatTile label="完成率" value="43.6%" />
                  <StatTile label="完成 / 中断" value="24 / 28" />
                </div>
                <Progress value={44} className="mt-3.5" />
                <Button size="lg" className="mt-4 w-full shadow-pixel">
                  开始专注
                </Button>
              </Panel>
            </div>

            <Tabs defaultValue="focus">
              <TabsList>
                <TabsTrigger value="focus">专注</TabsTrigger>
                <TabsTrigger value="review">回顾</TabsTrigger>
              </TabsList>
            </Tabs>

            <Panel title="设置">
              <Field>
                <FieldLabel>昵称</FieldLabel>
                <Input defaultValue="早睡早起" readOnly />
                <FieldDescription>2–12 个字</FieldDescription>
              </Field>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Switch defaultChecked />
                <Checkbox defaultChecked />
                <Button size="sm" variant="cream">
                  稍后
                </Button>
                <Badge variant="info">新</Badge>
                <Badge variant="secondary">次要</Badge>
                <Badge variant="ink">深紫</Badge>
              </div>
            </Panel>
          </div>
        </AppShell>
      </LayoutScope>

      {/* Mobile Portrait AppShell */}
      <LayoutScope
        layout="mobile"
        className="relative h-[684px] w-[352px] shrink-0 overflow-hidden rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-background shadow-(--pp-shadow-pixel)"
      >
        <AppShell
          className="h-full"
          title="开始专注"
          active="focus"
          onNavigate={() => {}}
          nav={nav}
          mobileRight={<LiveChip>剩 12:34</LiveChip>}
          withActionBar
        >
          <div className="space-y-2.5">
            <Panel title="选择模式">
              <OptionGroup label="专注" columns={2}>
                <OptionCard title="番茄钟" description="25 分钟 · 休息 5m" />
                <OptionCard title="深度专注" description="50 分钟 · 休息 10m" selected />
                <OptionCard title="自由计时" description="不限时 · 即将上线" disabled />
              </OptionGroup>
              <div className="mt-2">
                <PickerRow
                  media={<PixelAvatar art="rocket" size={40} />}
                  title="小火箭"
                  sub={
                    <>
                      <Stars n={2} /> · 均衡
                    </>
                  }
                />
              </div>
            </Panel>

            <Panel title="本周统计">
              <div className="grid grid-cols-2 gap-2">
                <StatTile label="完成率" value="43.6%" />
                <StatTile label="完成 / 中断" value="24/28" />
              </div>
              <Progress value={44} className="mt-2.5" />
            </Panel>
          </div>
        </AppShell>
        <ActionBar
          className="absolute inset-x-0 bottom-(--pp-tabbar-height) z-30"
          action={<Button size="sm">开始专注</Button>}
        >
          <b>已选：深度专注 · 50 分钟</b>
        </ActionBar>
      </LayoutScope>
    </div>
  )
}

function ComponentsShot() {
  return (
    <LayoutScope
      layout="desktop"
      className="grid h-[1140px] w-[1660px] grid-cols-2 gap-10 bg-(--pp-base-200) p-10"
    >
      {/* Left Column */}
      <div className="flex flex-col justify-between">
        {/* 1. Buttons */}
        <div className="space-y-2.5">
          <div className="text-xs text-(--pp-ink-subtle)">
            variant：default 主色 · secondary 暖灰次要 · ink 深紫强调 · cream 进行中 · outline · ghost · destructive · link
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button>开始专注</Button>
            <Button variant="secondary">查看</Button>
            <Button variant="ink">深紫</Button>
            <Button variant="cream">回到专注</Button>
            <Button variant="outline">邀请好友</Button>
            <Button variant="ghost">取消</Button>
            <Button variant="destructive">清除</Button>
            <Button variant="link">了解更多</Button>
            <Button disabled>不可用</Button>
          </div>
          <div className="pt-1 text-xs text-(--pp-ink-subtle)">
            size：xs 24 · sm 32 · md 40（手机竖屏 48）· lg 64（大按钮加 shadow-pixel）
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button size="xs">xs</Button>
            <Button size="sm">接受，一起专注</Button>
            <Button size="lg" className="shadow-pixel">
              快速开始
            </Button>
            <Button size="icon" variant="ink" aria-label="新建">
              +
            </Button>
            <Button size="icon-sm" variant="ghost" aria-label="关闭">
              <XIcon className="size-4" />
            </Button>
            <Button size="sm" variant="secondary">
              <PixelIcon name="friends" size={16} />
              好友
              <Badge variant="count">2</Badge>
            </Button>
          </div>
        </div>

        {/* 2. Form Inputs & New Composites */}
        <div className="space-y-3.5">
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel>自习室名</FieldLabel>
              <Input placeholder="比如：周末早起" readOnly />
              <FieldDescription>2–12 个字，好友能看到。</FieldDescription>
            </Field>
            <Field>
              <FieldLabel>模式（原生下拉框）</FieldLabel>
              <NativeSelect defaultValue="deep" className="w-full">
                <NativeSelectOption value="deep">深度专注 · 50 分钟</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel>验证码</FieldLabel>
              <Input defaultValue="4821" aria-invalid readOnly className="font-mono" />
              <FieldError>验证码已过期，请重新获取</FieldError>
            </Field>
            <Field>
              <FieldLabel>备注（16px 卡片圆角）</FieldLabel>
              <Textarea rows={2} placeholder="写给自己的话" readOnly />
            </Field>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-(--pp-radius-2xl) border border-(--pp-base-300) bg-card px-4 py-2.5">
            <div className="flex items-center gap-3">
              <Switch defaultChecked />
              <Checkbox defaultChecked />
              <span className="text-xs font-bold">开启提醒</span>
            </div>
            <NumberStepper defaultValue={50} step={5} suffix="分钟" size="sm" />
            <Rating defaultValue={4} size={16} />
          </div>
        </div>

        {/* 3. Open Select Floating Panel */}
        <div className="w-68 space-y-2">
          <div className="text-xs text-(--pp-ink-subtle)">
            弹出浮层：2px 描边 + 2px 硬阴影（与菜单、日期面板统一）
          </div>
          <NativeSelect defaultValue="deep" className="w-full">
            <NativeSelectOption value="deep">深度专注</NativeSelectOption>
          </NativeSelect>
          <div className="rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-card p-1.5 text-sm shadow-(--pp-shadow-pixel-sm)">
            <div className="px-2.5 py-1 text-xs font-bold text-(--pp-ink-subtle)">专注模式</div>
            <div className="rounded-(--pp-radius-lg) px-2.5 py-1.5">番茄钟</div>
            <div className="flex items-center justify-between rounded-(--pp-radius-lg) bg-muted px-2.5 py-1.5 font-bold">
              <span>深度专注</span>
              <CheckIcon className="size-4" />
            </div>
            <div className="rounded-(--pp-radius-lg) px-2.5 py-1.5">冲刺</div>
            <div className="rounded-(--pp-radius-lg) px-2.5 py-1.5">自习室</div>
          </div>
        </div>

        {/* 4. Stats & KPI Cards */}
        <div className="space-y-3.5">
          <Panel
            title="本周统计 · 专注"
            extra={<span className="text-xs text-(--pp-ink-subtle)">周一至今</span>}
          >
            <StatTiles>
              <StatTile label="总次数" value="55" />
              <StatTile label="完成率" value="43.6%" />
              <StatTile label="本周时长" value="12 小时 40 分" />
            </StatTiles>
          </Panel>

          <div className="grid grid-cols-3 gap-3">
            <StatCard label="注册用户" value="300" note="近 7 天新增 18 人" />
            <StatCard
              label="平均专注时长"
              tag={<Badge variant="accent">演示</Badge>}
              value="21.6 分钟"
              note="从开始到结束，不含中断"
            />
            <StatCard label="次日留存" value="22.1%" note="近 30 天新增 95 人" />
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="flex flex-col justify-between">
        {/* 1. Dropdown Menu */}
        <div className="space-y-2">
          <Button variant="outline" size="sm">
            我的账号
          </Button>
          <div className="w-60 rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-card p-2 text-sm shadow-(--pp-shadow-pixel-sm)">
            <div className="border-b border-(--pp-base-200) px-2.5 py-1.5 text-xs font-bold">
              早睡早起 · ID 90880695
            </div>
            <div className="mt-1 space-y-0.5">
              <div className="flex items-center gap-2.5 rounded-(--pp-radius-lg) px-2.5 py-1.5">
                <PixelIcon name="person" size={16} /> 个人资料
              </div>
              <div className="flex items-center justify-between rounded-(--pp-radius-lg) px-2.5 py-1.5">
                <span className="flex items-center gap-2.5">
                  <PixelIcon name="friends" size={16} /> 好友
                </span>
                <span className="font-mono text-xs text-(--pp-ink-subtle)">⌘F</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-(--pp-radius-lg) px-2.5 py-1.5">
                <PixelIcon name="gear" size={16} /> 设置
              </div>
            </div>
            <div className="mt-1 border-t border-(--pp-base-200) pt-1">
              <div className="flex items-center gap-2.5 rounded-(--pp-radius-lg) px-2.5 py-1.5 text-(--pp-error-text)">
                <PixelIcon name="logout" size={16} /> 退出登录
              </div>
            </div>
          </div>
        </div>

        {/* 2. OptionCards */}
        <div className="space-y-3">
          <OptionGroup label="专注" columns={3}>
            <OptionCard title="番茄钟" description="25 分钟 · 休息 5 分钟" />
            <OptionCard title="深度专注" description="50 分钟 · 休息 10 分钟" selected />
            <OptionCard
              title="自由计时"
              description="不限时 · 即将上线"
              disabled
              corner={<Badge variant="warning">即将上线</Badge>}
            />
          </OptionGroup>

          <OptionGroup label="陪伴角色（带头像）" columns={3}>
            <OptionCard
              media={<PixelAvatar sprite="./assets/Characters/doux.png" size={40} />}
              title="豆豆"
              description={
                <>
                  <Stars n={1} />
                  <span className="block">温和</span>
                </>
              }
            />
            <OptionCard
              media={<PixelAvatar sprite="./assets/Characters/vita.png" size={40} />}
              title="青青"
              selected
              description={
                <>
                  <Stars n={2} />
                  <span className="block">均衡</span>
                </>
              }
            />
            <OptionCard
              media={<PixelAvatar sprite="./assets/Characters/mort.png" size={40} />}
              title="阿塔"
              description={
                <>
                  <Stars n={3} />
                  <span className="block">严格</span>
                </>
              }
            />
          </OptionGroup>
        </div>

        {/* 3. Modal Dialog on Scrim */}
        <div className="rounded-(--pp-radius-xl) bg-(--pp-scrim) p-6">
          <div className="mb-3 text-xs text-foreground/80">
            电脑上是居中的弹窗（2px 描边 + 4px 硬阴影，遮罩不模糊）；手机竖屏自动变为底部弹层
          </div>
          <div className="ml-auto max-w-md rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-(--pp-base-100) p-6 shadow-(--pp-shadow-pixel)">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-bold">确认创建自习室</div>
                <div className="mt-0.5 text-sm text-muted-foreground">创建后链接 24 小时内有效。</div>
              </div>
              <XIcon className="size-4 text-(--pp-ink-muted)" />
            </div>
            <p className="mt-3 text-sm">
              自习室「周末早起」· 番茄钟 · 仅好友。好友进来后一起开始计时。
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="ghost">取消</Button>
              <Button>确认创建</Button>
            </div>
          </div>
        </div>

        {/* 4. FloatingNotice & PopupCard */}
        <div className="space-y-3">
          <div className="space-y-1.5">
            <div className="text-xs text-(--pp-ink-subtle)">
              FloatingNotice：奶油黄提醒条，指向后台正在进行的事
            </div>
            <FloatingNotice action={<Button size="sm">回到专注</Button>} onClose={() => {}}>
              你有一次 <b>深度专注</b> 正在进行
            </FloatingNotice>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs text-(--pp-ink-subtle)">
              PopupCard：顶部落下的限时邀请卡片
            </div>
            <PopupCard
              media={<PixelAvatar art="rocket" size={48} />}
              title="小番茄 邀请你一起专注"
              description="模式：番茄钟 · 25 分钟"
              count={7}
              progress={{ value: 7, max: 10 }}
              actions={
                <>
                  <Button variant="ghost" size="sm">
                    拒绝
                  </Button>
                  <Button size="sm">接受，一起专注</Button>
                </>
              }
            />
          </div>
        </div>
      </div>
    </LayoutScope>
  )
}
