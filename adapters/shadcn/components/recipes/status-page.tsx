"use client"

// Plum Pixel recipe — StatusBlock: ready-to-use 404, 403, 500, maintenance, and empty-workspace full-page state screen with trace ID copy.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Inset, Panel } from "@/components/plum/panel"
import { PixelArt, PixelIcon, type PixelIconName } from "@/components/plum/pixel-icon"

export type StatusKind = "404" | "403" | "500" | "maintenance" | "empty"

const PRESETS: Record<
  StatusKind,
  {
    code: string
    badge: string
    badgeTone: "warning" | "pink" | "info" | "secondary" | "accent"
    icon: PixelIconName
    art: string
    title: string
    description: string
    primaryLabel: string
    secondaryLabel: string
  }
> = {
  "404": {
    code: "404",
    badge: "页面未找到",
    badgeTone: "warning",
    icon: "compass",
    art: "planet",
    title: "这张页面好像走丢了",
    description: "你访问的链接可能已迁移、拼写有误，或者对应的资源已被归档移除。",
    primaryLabel: "返回工作台首页",
    secondaryLabel: "回到上一页",
  },
  "403": {
    code: "403",
    badge: "访问受限",
    badgeTone: "pink",
    icon: "lock",
    art: "book",
    title: "当前账号暂无该页面的访问权限",
    description: "如需查看或操作此模块的数据，请联系空间管理员为你分配对应角色权限。",
    primaryLabel: "申请访问权限",
    secondaryLabel: "切换登录账号",
  },
  "500": {
    code: "500",
    badge: "服务异常",
    badgeTone: "pink",
    icon: "warning",
    art: "coffee",
    title: "后端服务刚刚打了个盹",
    description: "请求处理过程中遇到临时异常，可稍后重试；若持续出现，请复制下方追踪号反馈给研发同学。",
    primaryLabel: "重新加载页面",
    secondaryLabel: "返回安全首页",
  },
  maintenance: {
    code: "MAINT",
    badge: "计划内维护",
    badgeTone: "info",
    icon: "gear",
    art: "rocket",
    title: "系统正在进行版本升级维护",
    description: "我们正在执行数据库迁移与性能优化，预计数分钟内恢复服务，期间已保存的数据不会丢失。",
    primaryLabel: "刷新服务状态",
    secondaryLabel: "查看更新公告",
  },
  empty: {
    code: "READY",
    badge: "全新工作区",
    badgeTone: "accent",
    icon: "sparkles",
    art: "plant",
    title: "这里还没有任何项目记录",
    description: "创建一个新项目或导入现有配置文件，开始搭建你的第一套业务流程。",
    primaryLabel: "创建第一个项目",
    secondaryLabel: "导入示例数据",
  },
}

export function StatusBlock({
  kind = "404",
  code,
  title,
  description,
  traceId,
  pathLabel,
  primaryAction,
  secondaryAction,
  className,
}: {
  kind?: StatusKind
  code?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Optional backend request/trace ID for quick troubleshooting on 403/404/500 pages. */
  traceId?: string
  /** Optional request path shown alongside traceId (e.g. "/admin/billing/invoices"). */
  pathLabel?: string
  primaryAction?: { label?: React.ReactNode; onClick?: () => void }
  secondaryAction?: { label?: React.ReactNode; onClick?: () => void }
  className?: string
}) {
  const preset = PRESETS[kind]
  const [copied, setCopied] = React.useState(false)

  const diagnosticText = [
    pathLabel ? `PATH ${pathLabel}` : null,
    traceId ? `TRACE ${traceId}` : null,
  ]
    .filter(Boolean)
    .join(" · ")

  const copyDiagnostic = () => {
    if (!diagnosticText) return
    navigator.clipboard?.writeText(diagnosticText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div
      data-slot="status-block"
      className={cn("mx-auto flex w-full max-w-lg flex-col items-center justify-center py-8", className)}
    >
      <Panel size="lg" className="@container w-full rounded-(--pp-radius-3xl) text-center">
        <div className="flex flex-col items-center">
          {/* Pixel Illustration Tile */}
          <div className="relative mb-4 flex items-center gap-3 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-(--pp-cream) px-5 py-3.5 shadow-(--pp-shadow-pixel-sm)">
            <PixelArt art={preset.art} size={40} />
            <div className="text-left">
              <Badge variant={preset.badgeTone}>{preset.badge}</Badge>
              <div className="pp-stat mt-0.5 tracking-wider">{code ?? preset.code}</div>
            </div>
          </div>

          <h1 className="text-xl font-black text-foreground">{title ?? preset.title}</h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-(--pp-ink-muted)">
            {description ?? preset.description}
          </p>

          {diagnosticText && (
            <Inset className="mt-4 flex w-full items-center justify-between gap-2 text-left">
              <code className="min-w-0 flex-1 truncate font-mono text-xs text-(--pp-ink-subtle)">
                {diagnosticText}
              </code>
              <Button
                type="button"
                size="xs"
                variant="secondary"
                onClick={copyDiagnostic}
              >
                <PixelIcon name={copied ? "check" : "copy"} size={12} />
                {copied ? "已复制" : "复制"}
              </Button>
            </Inset>
          )}

          <div className="mt-6 flex w-full flex-col items-center justify-center gap-2.5 @[24rem]:flex-row mobile:flex-col">
            <Button
              className="w-full @[24rem]:w-auto mobile:w-full"
              onClick={primaryAction?.onClick}
            >
              <PixelIcon name={preset.icon} size={16} />
              {primaryAction?.label ?? preset.primaryLabel}
            </Button>
            <Button
              variant="secondary"
              className="w-full @[24rem]:w-auto mobile:w-full"
              onClick={secondaryAction?.onClick}
            >
              {secondaryAction?.label ?? preset.secondaryLabel}
            </Button>
          </div>
        </div>
      </Panel>
    </div>
  )
}
