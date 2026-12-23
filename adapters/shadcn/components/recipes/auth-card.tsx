"use client"

// Plum Pixel recipe — AuthBlock: sign-in and sign-up page block with optional brand showcase, mode tabs, password reveal, OAuth buttons, and inline error feedback.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LevelBadge } from "@/components/plum/marks"
import { Inset, Panel } from "@/components/plum/panel"
import { PixelArt, PixelIcon, type PixelIconName } from "@/components/plum/pixel-icon"

export type AuthMode = "login" | "register"

export type AuthSubmitPayload = {
  mode: AuthMode
  account: string
  password: string
  nickname?: string
  remember: boolean
}

export type AuthOAuthProvider = {
  key: string
  label: React.ReactNode
  icon?: PixelIconName | React.ReactNode
}

const DEFAULT_OAUTH: AuthOAuthProvider[] = [
  { key: "github", label: "使用 GitHub 继续", icon: "code" },
  { key: "sso", label: "企业单点登录 (SSO)", icon: "lock" },
]

const DEFAULT_HIGHLIGHTS: { icon: PixelIconName; title: string; detail: string }[] = [
  { icon: "target", title: "双端一致的清晰边界", detail: "2px 李子紫墨线与硬投影层级，电脑 40px 与手机 48px 自动适配。" },
  { icon: "flame", title: "专注记录与连胜激励", detail: "跨设备实时同步每日节奏、等级徽章与同伴房间状态。" },
  { icon: "lock", title: "通行密钥与二步保护", detail: "支持邮箱密码、OAuth 授权与企业单点登录无缝接入。" },
]

export function AuthBlock({
  brand,
  defaultMode = "login",
  allowRegister = true,
  withShowcase = true,
  oauthProviders = DEFAULT_OAUTH,
  error,
  loading = false,
  onSubmit,
  onOAuthClick,
  onForgotPassword,
  footerNote,
  className,
}: {
  brand?: {
    mark?: React.ReactNode
    name?: React.ReactNode
    tagline?: React.ReactNode
  }
  defaultMode?: AuthMode
  allowRegister?: boolean
  /** Desktop: show a warm cream product highlight panel beside the auth card (hidden on phone portrait). */
  withShowcase?: boolean
  oauthProviders?: AuthOAuthProvider[]
  /** Server-side or external validation error message. */
  error?: React.ReactNode
  loading?: boolean
  onSubmit?: (payload: AuthSubmitPayload) => void
  onOAuthClick?: (providerKey: string) => void
  onForgotPassword?: (account: string) => void
  footerNote?: React.ReactNode
  className?: string
}) {
  const [mode, setMode] = React.useState<AuthMode>(defaultMode)
  const [account, setAccount] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [nickname, setNickname] = React.useState("")
  const [remember, setRemember] = React.useState(true)
  const [showPassword, setShowPassword] = React.useState(false)
  const [localError, setLocalError] = React.useState<string | null>(null)
  const [submittedNotice, setSubmittedNotice] = React.useState<string | null>(null)

  const brandName = brand?.name ?? "Plum Pixel"
  const brandMark = brand?.mark ?? <PixelArt art="planet" size={28} />
  const brandTagline = brand?.tagline ?? "奶油纸面、清晰墨线与像素点缀的工作空间"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmittedNotice(null)
    if (!account.trim()) {
      setLocalError("请输入邮箱或账号名称。")
      return
    }
    if (password.length < 6) {
      setLocalError("密码长度至少为 6 位字符。")
      return
    }
    if (mode === "register" && !nickname.trim()) {
      setLocalError("注册新账号时请填写显示昵称。")
      return
    }
    setLocalError(null)
    const payload: AuthSubmitPayload = {
      mode,
      account: account.trim(),
      password,
      nickname: mode === "register" ? nickname.trim() : undefined,
      remember,
    }
    onSubmit?.(payload)
    if (!onSubmit) {
      setSubmittedNotice(
        mode === "login"
          ? `已校验登录请求：${payload.account}`
          : `已创建账号请求：${payload.nickname} (${payload.account})`
      )
    }
  }

  const activeError = error ?? localError

  return (
    <div data-slot="auth-block-container" className={cn("@container w-full", className)}>
      <div
        data-slot="auth-block"
        className={cn(
          "mx-auto grid w-full items-stretch gap-6",
          withShowcase ? "max-w-4xl @[46rem]:grid-cols-[1.05fr_1fr] mobile:grid-cols-1" : "max-w-md"
        )}
      >
      {withShowcase && (
        <div className="hidden flex-col justify-between rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-(--pp-cream) p-7 shadow-(--pp-shadow-pixel) @[46rem]:flex mobile:hidden">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-card shadow-(--pp-shadow-pixel-sm)">
                {brandMark}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black tracking-tight">{brandName}</span>
                  <LevelBadge level={4} size="md">v1.0</LevelBadge>
                </div>
                <p className="text-xs text-(--pp-ink-muted)">{brandTagline}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl leading-snug font-black">
                欢迎回到你的工作台
              </h2>
              <p className="text-sm leading-relaxed text-(--pp-ink-muted)">
                用最少的视觉噪音把事情做完：重要按钮一眼可见，关键状态清晰落盘。
              </p>
            </div>

            <div className="space-y-3 pt-1">
              {DEFAULT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral)/15 bg-card/85 p-3.5"
                >
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-(--pp-radius-lg) border-2 border-(--pp-neutral) bg-(--pp-primary-soft)">
                    <PixelIcon name={item.icon} size={16} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold">{item.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-(--pp-ink-muted)">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-(--pp-neutral)/15 pt-4 text-xs text-(--pp-ink-muted)">
            <span className="inline-flex items-center gap-1.5 font-bold text-foreground">
              <PixelIcon name="sparkles" size={16} />
              今日已有 1,284 位成员在线专注
            </span>
            <Badge variant="success">服务正常</Badge>
          </div>
        </div>
      )}

      <Panel size="lg" className="@container rounded-(--pp-radius-3xl)">
        {/* Compact brand header (always visible when showcase is hidden) */}
        <div className={cn("mb-5 flex items-center justify-between gap-3", withShowcase && "@[46rem]:hidden mobile:flex")}>
          <div className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-cream)">
              {brandMark}
            </span>
            <div>
              <div className="text-lg font-black leading-tight">{brandName}</div>
              <div className="text-xs text-(--pp-ink-muted)">{brandTagline}</div>
            </div>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-black">
              {mode === "login" ? "账号登录" : "创建新账号"}
            </h1>
            <p className="mt-0.5 text-xs text-(--pp-ink-muted)">
              {mode === "login"
                ? "输入你的注册邮箱或工号密码进入系统"
                : "只需填写三项基础信息，30 秒即可完成注册"}
            </p>
          </div>
          {allowRegister && (
            <Tabs
              value={mode}
              onValueChange={(v) => {
                setMode(String(v) as AuthMode)
                setLocalError(null)
                setSubmittedNotice(null)
              }}
            >
              <TabsList>
                <TabsTrigger value="login">登录</TabsTrigger>
                <TabsTrigger value="register">注册</TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        </div>

        {activeError && (
          <Alert variant="destructive" className="mb-4">
            <PixelIcon name="warning" size={16} />
            <AlertTitle>验证未通过</AlertTitle>
            <AlertDescription>{activeError}</AlertDescription>
          </Alert>
        )}

        {submittedNotice && !activeError && (
          <Inset className="mb-4 flex items-center gap-2 border-2 border-(--pp-neutral) bg-(--pp-primary-soft) font-bold">
            <PixelIcon name="check" size={16} />
            <span>{submittedNotice}</span>
          </Inset>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            {mode === "register" && (
              <Field>
                <FieldLabel htmlFor="pp-auth-nickname">显示昵称</FieldLabel>
                <Input
                  id="pp-auth-nickname"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="例如：阿梅 / Koko"
                  autoComplete="nickname"
                />
              </Field>
            )}

            <Field>
              <FieldLabel htmlFor="pp-auth-account">邮箱或账号</FieldLabel>
              <Input
                id="pp-auth-account"
                type="email"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="you@example.com"
                autoComplete="username"
              />
            </Field>

            <Field>
              <div className="flex items-center justify-between">
                <FieldLabel htmlFor="pp-auth-password">登录密码</FieldLabel>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => {
                      onForgotPassword?.(account)
                      if (!onForgotPassword) {
                        setSubmittedNotice(`已向 ${account || "你的绑定邮箱"} 发送重置密码指引`)
                      }
                    }}
                    className="cursor-pointer text-xs font-bold text-(--pp-ink-muted) underline-offset-4 hover:text-foreground hover:underline"
                  >
                    忘记密码？
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Input
                  id="pp-auth-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === "register" ? "设置至少 6 位密码" : "输入登录密码"}
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "隐藏密码" : "显示密码"}
                  title={showPassword ? "隐藏密码" : "显示密码"}
                >
                  <PixelIcon name={showPassword ? "lock" : "eye"} size={16} />
                </Button>
              </div>
              {mode === "register" && (
                <FieldDescription>建议使用字母与数字组合，后续可在账号设置中开启二步验证。</FieldDescription>
              )}
            </Field>

            <div className="flex items-center justify-between gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm">
                <Checkbox
                  checked={remember}
                  onCheckedChange={(v) => setRemember(Boolean(v))}
                />
                <span>{mode === "login" ? "30 天内保持登录" : "我已阅读并同意服务条款"}</span>
              </label>
              <Badge variant="ghost">TLS 加密</Badge>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              <PixelIcon name={mode === "login" ? "login" : "sparkles"} size={16} />
              {loading
                ? "正在提交…"
                : mode === "login"
                  ? "进入工作台"
                  : "完成注册并登录"}
            </Button>

            {oauthProviders.length > 0 && (
              <>
                <FieldSeparator>或通过以下方式继续</FieldSeparator>
                <div className="grid grid-cols-1 gap-2.5 @[26rem]:grid-cols-2 mobile:grid-cols-1">
                  {oauthProviders.map((p) => (
                    <Button
                      key={p.key}
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        onOAuthClick?.(p.key)
                        if (!onOAuthClick) setSubmittedNotice(`正在跳转至 ${p.key.toUpperCase()} 授权页…`)
                      }}
                      className="w-full whitespace-nowrap"
                    >
                      {typeof p.icon === "string" ? <PixelIcon name={p.icon as PixelIconName} size={16} /> : p.icon}
                      <span className="truncate">{p.label}</span>
                    </Button>
                  ))}
                </div>
              </>
            )}
          </FieldGroup>
        </form>

        <div className="mt-5 border-t border-(--pp-base-200) pt-3.5 text-center text-xs text-(--pp-ink-subtle)">
          {footerNote ?? "遇到登录问题？可联系系统管理员获取一次性恢复码。"}
        </div>
      </Panel>
      </div>
    </div>
  )
}
