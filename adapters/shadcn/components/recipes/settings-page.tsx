"use client"

// Plum Pixel recipe — SettingsBlock: multi-tab profile, notification preferences, and account security settings page with pixel avatar picker and danger zone.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Fact, FactSheet } from "@/components/plum/fact-sheet"
import { LevelBadge } from "@/components/plum/marks"
import { OptionCard, OptionGroup } from "@/components/plum/option-card"
import { Inset, Panel } from "@/components/plum/panel"
import { PixelAvatar } from "@/components/plum/pixel-avatar"
import { PixelIcon } from "@/components/plum/pixel-icon"

export type SettingsData = {
  avatar: string
  nickname: string
  handle: string
  bio: string
  rhythm: "balanced" | "deep" | "sprint"
  defaultMinutes: string
  soundAlert: boolean
  roomInvite: boolean
  weeklyDigest: boolean
}

const AVATAR_PRESETS = ["cat", "plant", "rocket", "star", "coffee", "book", "planet", "heart"] as const

const DEFAULT_SETTINGS: SettingsData = {
  avatar: "cat",
  nickname: "阿梅 Koko",
  handle: "koko_dev",
  bio: "后端工程师，喜欢清晰的数据模型与不刺眼的暖纸界面。",
  rhythm: "balanced",
  defaultMinutes: "50",
  soundAlert: true,
  roomInvite: true,
  weeklyDigest: false,
}

export function SettingsBlock({
  initialValues,
  email = "koko@plum-pixel.dev",
  roleLabel = "工作区管理员",
  level = 5,
  onSave,
  onDangerReset,
  className,
}: {
  initialValues?: Partial<SettingsData>
  email?: string
  roleLabel?: string
  level?: number
  onSave?: (next: SettingsData) => void
  onDangerReset?: () => void
  className?: string
}) {
  const mergedInitial = React.useMemo<SettingsData>(
    () => ({ ...DEFAULT_SETTINGS, ...initialValues }),
    [initialValues]
  )
  const [form, setForm] = React.useState<SettingsData>(mergedInitial)
  const [savedAt, setSavedAt] = React.useState<string | null>(null)
  const [confirmReset, setConfirmReset] = React.useState(false)

  const update = <K extends keyof SettingsData>(key: K, value: SettingsData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setSavedAt(null)
  }

  const handleSave = (e?: React.FormEvent) => {
    e?.preventDefault()
    onSave?.(form)
    const now = new Date()
    const hh = String(now.getHours()).padStart(2, "0")
    const mm = String(now.getMinutes()).padStart(2, "0")
    setSavedAt(`${hh}:${mm}`)
  }

  return (
    <div data-slot="settings-block" className={cn("@container mx-auto w-full max-w-4xl space-y-5", className)}>
      {/* Top Profile Banner */}
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <PixelAvatar art={form.avatar} size={56} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-black">{form.nickname || "未命名成员"}</h1>
                <LevelBadge level={level} size="md">Lv.{level}</LevelBadge>
                <Badge variant="secondary">{roleLabel}</Badge>
              </div>
              <p className="mt-0.5 font-mono text-xs text-(--pp-ink-subtle)">
                @{form.handle || "member"} · {email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {savedAt && (
              <Badge variant="success">
                <PixelIcon name="check" size={12} /> 已保存 ({savedAt})
              </Badge>
            )}
            <Button variant="secondary" size="sm" onClick={() => { setForm(mergedInitial); setSavedAt(null) }}>
              还原默认
            </Button>
            <Button size="sm" onClick={() => handleSave()}>
              <PixelIcon name="check" size={16} />
              保存更改
            </Button>
          </div>
        </div>
      </Panel>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">
            <PixelIcon name="person" size={16} />
            个人资料
          </TabsTrigger>
          <TabsTrigger value="preferences">
            <PixelIcon name="bell" size={16} />
            偏好与通知
          </TabsTrigger>
          <TabsTrigger value="security">
            <PixelIcon name="lock" size={16} />
            账号与安全
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Profile */}
        <TabsContent value="profile" className="space-y-5">
          <Panel title="像素头像选择" extra={<span className="text-xs text-(--pp-ink-muted)">16×16 整数倍渲染</span>}>
            <div className="grid grid-cols-4 gap-2.5 @[34rem]:grid-cols-8 mobile:grid-cols-4">
              {AVATAR_PRESETS.map((art) => {
                const active = form.avatar === art
                return (
                  <button
                    key={art}
                    type="button"
                    onClick={() => update("avatar", art)}
                    aria-pressed={active}
                    className={cn(
                      "flex cursor-pointer flex-col items-center gap-1.5 rounded-(--pp-radius-xl) border-2 p-2.5 transition-all",
                      active
                        ? "border-(--pp-neutral) bg-(--pp-primary-soft) shadow-(--pp-shadow-pixel-sm)"
                        : "border-(--pp-base-300) bg-card hover:border-(--pp-neutral)/40"
                    )}
                  >
                    <PixelAvatar art={art} size={40} />
                    <span className="font-mono text-[11px] font-bold">{art}</span>
                  </button>
                )
              })}
            </div>
          </Panel>

          <Panel title="基本资料">
            <form onSubmit={handleSave} className="space-y-5">
              <FieldGroup>
                <div className="grid grid-cols-1 gap-4 @[28rem]:grid-cols-2 mobile:grid-cols-1">
                  <Field>
                    <FieldLabel htmlFor="pp-settings-nickname">显示昵称</FieldLabel>
                    <Input
                      id="pp-settings-nickname"
                      value={form.nickname}
                      onChange={(e) => update("nickname", e.target.value)}
                      placeholder="输入大家看到的称呼"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="pp-settings-handle">唯一标识 (Handle)</FieldLabel>
                    <Input
                      id="pp-settings-handle"
                      value={form.handle}
                      onChange={(e) => update("handle", e.target.value)}
                      placeholder="仅限小写字母、数字与下划线"
                    />
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="pp-settings-bio">个人简介</FieldLabel>
                  <Textarea
                    id="pp-settings-bio"
                    rows={3}
                    value={form.bio}
                    onChange={(e) => update("bio", e.target.value)}
                    placeholder="用一两句话介绍你的工作方向或专注目标…"
                  />
                  <FieldDescription>简介会展示在你的个人名片与协作房间成员列表中。</FieldDescription>
                </Field>
              </FieldGroup>

              <div className="flex justify-end gap-2 border-t border-(--pp-base-200) pt-4">
                <Button type="button" variant="ghost" onClick={() => setForm(mergedInitial)}>
                  放弃修改
                </Button>
                <Button type="submit">保存资料</Button>
              </div>
            </form>
          </Panel>
        </TabsContent>

        {/* Tab 2: Preferences & Notifications */}
        <TabsContent value="preferences" className="space-y-5">
          <Panel title="默认工作节奏">
            <OptionGroup columns={3}>
              <OptionCard
                title="均衡提醒"
                description="50 分钟专注 + 10 分钟休息，轻柔提示音"
                selected={form.rhythm === "balanced"}
                onSelect={() => update("rhythm", "balanced")}
              />
              <OptionCard
                title="深度免打扰"
                description="自动屏蔽房间邀请弹窗，仅保留顶栏计时胶囊"
                selected={form.rhythm === "deep"}
                onSelect={() => update("rhythm", "deep")}
              />
              <OptionCard
                title="番茄冲刺"
                description="25 分钟高频打卡，适合拆解琐碎待办"
                selected={form.rhythm === "sprint"}
                onSelect={() => update("rhythm", "sprint")}
              />
            </OptionGroup>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-(--pp-radius-xl) bg-muted p-3.5">
              <div>
                <div className="text-sm font-bold">单轮默认时长</div>
                <div className="text-xs text-(--pp-ink-muted)">新建专注房间或倒计时器时的初始分钟数</div>
              </div>
              <NativeSelect
                value={form.defaultMinutes}
                onChange={(e) => update("defaultMinutes", e.target.value)}
                aria-label="单轮默认时长"
              >
                <NativeSelectOption value="25">25 分钟（标准番茄）</NativeSelectOption>
                <NativeSelectOption value="50">50 分钟（深度工作）</NativeSelectOption>
                <NativeSelectOption value="90">90 分钟（长周期攻坚）</NativeSelectOption>
              </NativeSelect>
            </div>
          </Panel>

          <Panel title="消息与声音开关">
            <div className="divide-y divide-(--pp-base-200)">
              {[
                {
                  key: "soundAlert" as const,
                  title: "计时结束提示音",
                  desc: "每轮专注或休息到点时播放清脆的 8-bit 像素木琴提示音。",
                },
                {
                  key: "roomInvite" as const,
                  title: "好友自习室邀请卡片",
                  desc: "允许在线好友向你发送顶部限时组队邀请（深度免打扰模式下自动静音）。",
                },
                {
                  key: "weeklyDigest" as const,
                  title: "每周数据周报邮件",
                  desc: "每周一早上 09:00 发送上周累计时长与目标达成率摘要。",
                },
              ].map((row) => (
                <label
                  key={row.key}
                  className="flex cursor-pointer items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold">{row.title}</div>
                    <div className="mt-0.5 text-xs text-(--pp-ink-muted)">{row.desc}</div>
                  </div>
                  <Switch
                    checked={form[row.key]}
                    onCheckedChange={(v) => update(row.key, Boolean(v))}
                  />
                </label>
              ))}
            </div>
          </Panel>
        </TabsContent>

        {/* Tab 3: Security & Danger Zone */}
        <TabsContent value="security" className="space-y-5">
          <Panel
            title="安全与凭证概览"
            extra={<Badge variant="info">已开启二步验证</Badge>}
          >
            <FactSheet>
              <Fact label="绑定主邮箱">{email}</Fact>
              <Fact label="最近登录设备">macOS · Chrome 136（当前会话）</Fact>
              <Fact label="个人访问令牌 (PAT)">
                <code className="font-mono text-xs">pp_live_••••••••9f3a</code>
              </Fact>
              <Fact label="密码上次更新">14 天前</Fact>
            </FactSheet>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <Button variant="secondary" size="sm">
                <PixelIcon name="lock" size={16} />
                修改登录密码
              </Button>
              <Button variant="outline" size="sm">
                <PixelIcon name="refresh" size={16} />
                轮换 API Token
              </Button>
            </div>
          </Panel>

          <Panel
            title="危险操作区"
            extra={<Badge variant="warning">不可撤销</Badge>}
          >
            <Inset className="flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-xl">
                <div className="text-sm font-bold">清空本地缓存与历史统计</div>
                <p className="mt-0.5 text-xs text-(--pp-ink-muted)">
                  这会移除当前设备上的离线草稿与偏好快照，云端已归档账单不受影响。
                </p>
              </div>
              {!confirmReset ? (
                <Button variant="destructive" size="sm" onClick={() => setConfirmReset(true)}>
                  <PixelIcon name="trash" size={16} />
                  清空本地数据
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
                    取消
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setConfirmReset(false)
                      onDangerReset?.()
                    }}
                  >
                    确认执行清空
                  </Button>
                </div>
              )}
            </Inset>
          </Panel>
        </TabsContent>
      </Tabs>
    </div>
  )
}
