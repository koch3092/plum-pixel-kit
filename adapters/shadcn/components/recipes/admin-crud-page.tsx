"use client"

// Plum Pixel recipe — AdminCrudBlock: the back office's working list page, built around what an operator does:
// see what needs handling (status tabs with counts + a pending callout) → find (search, role) → act on one (detail sheet)
// or many (batch bar) → know it worked (toast, with undo where it can be undone). Stopping someone's access asks first.
// Computers only: put it inside AdminShell; on a phone show FullscreenNotice instead.
import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, PlusIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Fact, FactSheet, PageTitle } from "@/components/plum/fact-sheet"
import { Highlight, StatusDot } from "@/components/plum/marks"
import { Panel } from "@/components/plum/panel"
import { PixelAvatar } from "@/components/plum/pixel-avatar"
import { LineIcon } from "@/components/plum/pixel-icon"

export type MemberStatus = "pending" | "active" | "suspended"

export type MemberRecord = {
  id: string
  name: string
  email: string
  role: string
  team: string
  status: MemberStatus
  /** When they joined (active / suspended), shown as written: "2026-08-14". */
  joinedAt?: string
  /** Last seen, as written: "12 分钟前". */
  lastActive?: string
  /** Pending only: when the request came in ("21 小时前"). List the oldest first. */
  appliedAt?: string
  /** Pending only: what they wrote in the request. */
  note?: string
  tone?: "primary" | "secondary" | "accent"
}

export type MemberDraft = { name: string; email: string; role: string; team: string }

const STATUS_META: Record<MemberStatus, { dot: "online" | "busy" | "offline"; label: string }> = {
  pending: { dot: "busy", label: "待审核" },
  active: { dot: "online", label: "正常" },
  suspended: { dot: "offline", label: "已停用" },
}

const TABS: { id: "all" | MemberStatus; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "pending", label: "待审核" },
  { id: "active", label: "正常" },
  { id: "suspended", label: "已停用" },
]

const DEFAULT_ROLES = ["管理员", "研发", "设计", "运营", "访客"]

const DEFAULT_RECORDS: MemberRecord[] = [
  { id: "usr_7a04d2", name: "周予安", email: "yuan.zhou@plum.dev", role: "设计", team: "体验设计组", status: "pending", appliedAt: "21 小时前", note: "新入职设计师，需要查看组件库与评审记录。", tone: "accent" },
  { id: "usr_2b18e7", name: "唐一鸣", email: "yiming.tang@plum.dev", role: "研发", team: "支付平台组", status: "pending", appliedAt: "3 小时前", note: "参与对账服务重构，申请只读权限。", tone: "secondary" },
  { id: "usr_6c55a0", name: "Lena Park", email: "lena.park@partner.io", role: "访客", team: "外部合作方", status: "pending", appliedAt: "40 分钟前", note: "合作方 PM，联调期间需要访问 2 周。", tone: "primary" },
  { id: "usr_8f29a1", name: "林小梅", email: "mei.lin@plum.dev", role: "管理员", team: "平台运营组", status: "active", joinedAt: "2024-03-02", lastActive: "刚刚", tone: "primary" },
  { id: "usr_3c91e4", name: "陈北辰", email: "beichen@plum.dev", role: "研发", team: "支付平台组", status: "active", joinedAt: "2024-07-19", lastActive: "12 分钟前", tone: "secondary" },
  { id: "usr_5e82b9", name: "宋知夏", email: "zhixia@plum.dev", role: "运营", team: "增长组", status: "active", joinedAt: "2025-01-08", lastActive: "1 小时前", tone: "accent" },
  { id: "usr_9b63c8", name: "许星河", email: "xinghe@plum.dev", role: "研发", team: "推荐算法组", status: "active", joinedAt: "2025-04-21", lastActive: "3 小时前", tone: "primary" },
  { id: "usr_4d70f3", name: "顾南乔", email: "nanqiao@plum.dev", role: "设计", team: "体验设计组", status: "active", joinedAt: "2025-06-30", lastActive: "昨天", tone: "secondary" },
  { id: "usr_0a93b6", name: "何以琛", email: "yichen.he@plum.dev", role: "运营", team: "客服中心", status: "active", joinedAt: "2025-09-12", lastActive: "2 天前", tone: "accent" },
  { id: "usr_e1c4d8", name: "沈清和", email: "qinghe@plum.dev", role: "研发", team: "基础架构组", status: "active", joinedAt: "2025-11-03", lastActive: "5 天前", tone: "primary" },
  { id: "usr_1d47f0", name: "陆远舟", email: "yuanzhou@plum.dev", role: "访客", team: "外部合作方", status: "suspended", joinedAt: "2025-02-17", lastActive: "38 天前", tone: "secondary" },
  { id: "usr_f8a2c1", name: "江晚吟", email: "wanyin@plum.dev", role: "运营", team: "增长组", status: "suspended", joinedAt: "2024-10-09", lastActive: "61 天前", tone: "accent" },
]

type Notice = { text: string; undo?: () => void }

export function AdminCrudBlock({
  title = "成员管理",
  description = "审核加入申请、调整角色、停用离职或到期的账号。",
  meta = "当前身份：超级管理员 · 可管理全部团队",
  records = DEFAULT_RECORDS,
  roles = DEFAULT_ROLES,
  pageSize = 8,
  onCreate,
  onStatusChange,
  onReject,
  onRoleChange,
  onNotify,
  onCountsChange,
  className,
}: {
  title?: React.ReactNode
  description?: React.ReactNode
  meta?: React.ReactNode
  records?: MemberRecord[]
  roles?: string[]
  pageSize?: number
  /** Persist a new member. The block adds the row right away (optimistic). */
  onCreate?: (draft: MemberDraft) => void
  /** Approve (→ active), suspend (→ suspended) or restore (→ active) one or more members. */
  onStatusChange?: (ids: string[], next: MemberStatus) => void
  /** Reject pending requests (the rows leave the list; the toast offers undo). */
  onReject?: (ids: string[]) => void
  onRoleChange?: (id: string, role: string) => void
  /** Send feedback to your own toaster (sonner's toast) instead of the built-in one. */
  onNotify?: (text: string) => void
  /** Status counts whenever they change: put the pending number on the menu item. */
  onCountsChange?: (counts: Record<"all" | MemberStatus, number>) => void
  className?: string
}) {
  const [rows, setRows] = React.useState<MemberRecord[]>(records)
  const [tab, setTab] = React.useState<"all" | MemberStatus>("all")
  const [query, setQuery] = React.useState("")
  const [role, setRole] = React.useState("all")
  const [selected, setSelected] = React.useState<string[]>([])
  const [page, setPage] = React.useState(1)
  const [detailId, setDetailId] = React.useState<string | null>(null)
  const [draftRole, setDraftRole] = React.useState("")
  const [createOpen, setCreateOpen] = React.useState(false)
  const [confirmIds, setConfirmIds] = React.useState<string[] | null>(null)
  const [notice, setNotice] = React.useState<Notice | null>(null)

  React.useEffect(() => setRows(records), [records])
  React.useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), notice.undo ? 6000 : 3500)
    return () => clearTimeout(t)
  }, [notice])

  const notify = (n: Notice) => {
    if (onNotify) onNotify(n.text)
    else setNotice(n)
  }

  const counts = React.useMemo(() => {
    const c = { all: rows.length, pending: 0, active: 0, suspended: 0 }
    for (const r of rows) c[r.status]++
    return c
  }, [rows])

  React.useEffect(() => {
    onCountsChange?.(counts)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [counts])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows.filter((r) => {
      if (tab !== "all" && r.status !== tab) return false
      if (role !== "all" && r.role !== role) return false
      if (!q) return true
      return [r.name, r.email, r.id, r.team].some((s) => s.toLowerCase().includes(q))
    })
  }, [rows, tab, role, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * pageSize
  const pageRows = filtered.slice(start, start + pageSize)
  const pageIds = pageRows.map((r) => r.id)
  const allOnPage = pageIds.length > 0 && pageIds.every((id) => selected.includes(id))
  const selectedRows = rows.filter((r) => selected.includes(r.id))
  const selectedPending = selectedRows.filter((r) => r.status === "pending").map((r) => r.id)
  const selectedActive = selectedRows.filter((r) => r.status === "active").map((r) => r.id)
  const pending = rows.filter((r) => r.status === "pending")
  const detail = rows.find((r) => r.id === detailId) ?? null
  const filtering = query.trim() !== "" || role !== "all"

  const nameOf = (ids: string[]) => {
    const first = rows.find((r) => r.id === ids[0])?.name ?? ""
    return ids.length === 1 ? first : `${first} 等 ${ids.length} 人`
  }

  const setStatus = (ids: string[], next: MemberStatus, verb: string) => {
    if (!ids.length) return
    const label = nameOf(ids)
    setRows((prev) =>
      prev.map((r) =>
        ids.includes(r.id)
          ? { ...r, status: next, joinedAt: r.joinedAt ?? "今天", lastActive: r.lastActive ?? "尚未登录" }
          : r
      )
    )
    setSelected((prev) => prev.filter((id) => !ids.includes(id)))
    onStatusChange?.(ids, next)
    notify({ text: `已${verb} ${label}` })
  }

  const reject = (ids: string[]) => {
    if (!ids.length) return
    const snapshot = rows
    const label = nameOf(ids)
    setRows((prev) => prev.filter((r) => !ids.includes(r.id)))
    setSelected((prev) => prev.filter((id) => !ids.includes(id)))
    if (ids.includes(detailId ?? "")) setDetailId(null)
    onReject?.(ids)
    notify({ text: `已拒绝 ${label} 的申请`, undo: () => setRows(snapshot) })
  }

  const openDetail = (r: MemberRecord) => {
    setDetailId(r.id)
    setDraftRole(r.role)
  }

  const resetFilters = () => {
    setQuery("")
    setRole("all")
    setPage(1)
  }

  return (
    <div data-slot="admin-crud-block" className={cn("w-full space-y-5", className)}>
      {/* 1. What this page is, and its one primary action */}
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <PageTitle className="mb-0" title={title} description={description} meta={meta} />
        <Button onClick={() => setCreateOpen(true)}>
          <PlusIcon />
          添加成员
        </Button>
      </div>

      {/* 2. What needs handling now */}
      {pending.length > 0 && tab !== "pending" && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-cream) px-4 py-3">
          <p className="flex items-center gap-2.5 text-sm">
            <LineIcon name="flag" size={18} />
            <span>
              <b>{pending.length} 条加入申请</b>等待审核，最早一条提交于 {pending[0].appliedAt ?? "—"}。
            </span>
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setTab("pending")
              setPage(1)
            }}
          >
            去审核
          </Button>
        </div>
      )}

      {/* 3. One card: filter → (batch) → rows → paging */}
      <Panel flush size="lg" className="@container">
        <div className="flex flex-wrap items-center gap-3 px-(--card-spacing) pb-4">
          <div className="max-w-full overflow-x-auto">
            <Tabs
              value={tab}
              onValueChange={(v) => {
                setTab(v as "all" | MemberStatus)
                setSelected([])
                setPage(1)
              }}
            >
              <TabsList className="mobile:w-max">
                {TABS.map((t) => (
                  <TabsTrigger key={t.id} value={t.id} className="mobile:px-3">
                    {t.label}
                    <span className="font-mono text-xs opacity-70">{counts[t.id]}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div className="ml-auto flex w-full flex-col gap-2 @[38rem]:w-auto @[38rem]:flex-row @[38rem]:items-center mobile:w-full mobile:flex-col">
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="搜索姓名、邮箱、UID 或团队"
              aria-label="搜索成员"
              className="w-full @[38rem]:w-64 mobile:w-full"
            />
            <NativeSelect
              value={role}
              onChange={(e) => {
                setRole(e.target.value)
                setPage(1)
              }}
              aria-label="按角色筛选"
              className="mobile:w-full"
            >
              <NativeSelectOption value="all">全部角色</NativeSelectOption>
              {roles.map((r) => (
                <NativeSelectOption key={r} value={r}>
                  {r}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>

        {selected.length > 0 && (
          <div className="flex items-center gap-3 border-t border-(--pp-base-200) bg-(--pp-primary-soft) px-(--card-spacing) py-2 text-sm">
            <span>
              已选 <b className="font-mono">{selected.length}</b> 人
            </span>
            <div className="ml-auto flex items-center gap-2">
              {selectedPending.length > 0 && (
                <Button size="sm" variant="secondary" onClick={() => setStatus(selectedPending, "active", "通过")}>
                  通过申请 · {selectedPending.length}
                </Button>
              )}
              {selectedActive.length > 0 && (
                <Button size="sm" variant="secondary" onClick={() => setConfirmIds(selectedActive)}>
                  停用账号 · {selectedActive.length}
                </Button>
              )}
              <Button size="sm" variant="ghost" onClick={() => setSelected([])}>
                取消选择
              </Button>
            </div>
          </div>
        )}

        {pageRows.length === 0 ? (
          <Empty className="border-t border-(--pp-base-200) py-12">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <LineIcon name={filtering ? "search" : "check"} size={24} />
              </EmptyMedia>
              <EmptyTitle>{filtering ? "没有找到成员" : tab === "pending" ? "没有待审核的申请" : "这里还没有成员"}</EmptyTitle>
              <EmptyDescription>
                {filtering
                  ? "换一个关键词或角色再查。"
                  : tab === "pending"
                    ? "新的加入申请会出现在这里。"
                    : "点右上角的「添加成员」邀请第一位同事。"}
              </EmptyDescription>
            </EmptyHeader>
            {filtering && (
              <EmptyContent>
                <Button size="sm" variant="secondary" onClick={resetFilters}>
                  清空筛选
                </Button>
              </EmptyContent>
            )}
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12 pl-(--card-spacing)">
                  <Checkbox
                    checked={allOnPage}
                    onCheckedChange={(v) =>
                      setSelected((prev) =>
                        v ? [...new Set([...prev, ...pageIds])] : prev.filter((id) => !pageIds.includes(id))
                      )
                    }
                    aria-label="选择本页全部"
                  />
                </TableHead>
                <TableHead>成员</TableHead>
                <TableHead>角色 · 团队</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>{tab === "pending" ? "提交时间" : "最近活跃"}</TableHead>
                <TableHead className="pr-(--card-spacing) text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRows.map((r) => {
                const checked = selected.includes(r.id)
                const q = query.trim()
                return (
                  <TableRow
                    key={r.id}
                    data-state={checked ? "selected" : undefined}
                    className="cursor-pointer"
                    onClick={() => openDetail(r)}
                  >
                    <TableCell className="pl-(--card-spacing)" onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(v) =>
                          setSelected((prev) => (v ? [...prev, r.id] : prev.filter((id) => id !== r.id)))
                        }
                        aria-label={`选择 ${r.name}`}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <PixelAvatar name={r.name} tone={r.tone} size={32} />
                        <div className="min-w-0 leading-tight">
                          <div className="font-bold">
                            <Highlight text={r.name} query={q} />
                          </div>
                          <div className="font-mono text-xs text-(--pp-ink-subtle)">
                            <Highlight text={r.email} query={q} />
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="leading-tight">
                        <div>{r.role}</div>
                        <div className="text-xs text-(--pp-ink-subtle)">
                          <Highlight text={r.team} query={q} />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusDot status={STATUS_META[r.status].dot}>{STATUS_META[r.status].label}</StatusDot>
                    </TableCell>
                    <TableCell className="text-(--pp-ink-muted)">
                      {r.status === "pending" ? r.appliedAt ?? "—" : r.lastActive ?? "—"}
                    </TableCell>
                    <TableCell className="pr-(--card-spacing) text-right" onClick={(e) => e.stopPropagation()}>
                      {r.status === "pending" ? (
                        <div className="inline-flex gap-1.5">
                          <Button size="sm" variant="ghost" onClick={() => reject([r.id])}>
                            拒绝
                          </Button>
                          <Button size="sm" variant="secondary" onClick={() => setStatus([r.id], "active", "通过")}>
                            通过
                          </Button>
                        </div>
                      ) : (
                        <Button size="sm" variant="ghost" onClick={() => openDetail(r)}>
                          查看
                          <ChevronRightIcon />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-(--pp-base-200) px-(--card-spacing) py-3 text-xs text-(--pp-ink-muted)">
          <span>
            共 {filtered.length} 条
            {filtered.length > 0 && ` · 第 ${start + 1}–${Math.min(start + pageSize, filtered.length)} 条`}
          </span>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <Button
                size="icon-sm"
                variant="ghost"
                disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}
                aria-label="上一页"
              >
                <ChevronLeftIcon />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                  key={p}
                  size="icon-sm"
                  variant={p === safePage ? "default" : "ghost"}
                  onClick={() => setPage(p)}
                  aria-current={p === safePage ? "page" : undefined}
                >
                  {p}
                </Button>
              ))}
              <Button
                size="icon-sm"
                variant="ghost"
                disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}
                aria-label="下一页"
              >
                <ChevronRightIcon />
              </Button>
            </div>
          )}
        </div>
      </Panel>

      {/* Detail: everything about one person, and what you can do to them */}
      <Sheet open={!!detail} onOpenChange={(o) => !o && setDetailId(null)}>
        <SheetContent side="right" className="gap-0 data-[side=right]:sm:max-w-md">
          {detail && (
            <>
              <SheetHeader className="border-b border-(--pp-base-200) pb-5">
                <div className="flex items-center gap-3">
                  <PixelAvatar name={detail.name} tone={detail.tone} size={48} />
                  <div className="min-w-0">
                    <SheetTitle>{detail.name}</SheetTitle>
                    <SheetDescription className="font-mono text-xs">{detail.email}</SheetDescription>
                  </div>
                </div>
                <div className="mt-3">
                  <StatusDot status={STATUS_META[detail.status].dot}>{STATUS_META[detail.status].label}</StatusDot>
                </div>
              </SheetHeader>

              <div className="flex-1 space-y-5 overflow-y-auto p-6">
                {detail.status === "pending" && detail.note && (
                  <div className="rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-cream) p-3 text-sm">
                    <div className="mb-1 text-xs font-bold text-(--pp-ink-muted)">申请说明 · {detail.appliedAt}</div>
                    {detail.note}
                  </div>
                )}
                <FactSheet>
                  <Fact label="UID">
                    <code className="font-mono text-xs">{detail.id}</code>
                  </Fact>
                  <Fact label="团队">{detail.team}</Fact>
                  <Fact label="加入时间">{detail.joinedAt ?? "—"}</Fact>
                  <Fact label="最近活跃">{detail.lastActive ?? "—"}</Fact>
                </FactSheet>
                <Field>
                  <FieldLabel htmlFor="pp-admin-role">角色</FieldLabel>
                  <NativeSelect
                    id="pp-admin-role"
                    value={draftRole}
                    onChange={(e) => setDraftRole(e.target.value)}
                    className="w-full"
                  >
                    {roles.map((r) => (
                      <NativeSelectOption key={r} value={r}>
                        {r}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>
              </div>

              <SheetFooter className="flex-row justify-end border-t border-(--pp-base-200) pt-4">
                {detail.status === "pending" ? (
                  <>
                    <Button variant="ghost" onClick={() => reject([detail.id])}>
                      拒绝申请
                    </Button>
                    <Button
                      onClick={() => {
                        if (draftRole !== detail.role) {
                          setRows((prev) => prev.map((r) => (r.id === detail.id ? { ...r, role: draftRole } : r)))
                          onRoleChange?.(detail.id, draftRole)
                        }
                        setStatus([detail.id], "active", "通过")
                      }}
                    >
                      通过，角色为{draftRole}
                    </Button>
                  </>
                ) : (
                  <>
                    {detail.status === "active" ? (
                      <Button variant="ghost" onClick={() => setConfirmIds([detail.id])}>
                        停用账号
                      </Button>
                    ) : (
                      <Button variant="secondary" onClick={() => setStatus([detail.id], "active", "恢复")}>
                        恢复启用
                      </Button>
                    )}
                    <Button
                      disabled={draftRole === detail.role}
                      onClick={() => {
                        setRows((prev) => prev.map((r) => (r.id === detail.id ? { ...r, role: draftRole } : r)))
                        onRoleChange?.(detail.id, draftRole)
                        notify({ text: `${detail.name} 的角色已改为${draftRole}` })
                      }}
                    >
                      保存角色
                    </Button>
                  </>
                )}
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>

      <CreateMemberDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        roles={roles}
        existingEmails={rows.map((r) => r.email.toLowerCase())}
        onSubmit={(draft) => {
          const created: MemberRecord = {
            id: `usr_${Math.random().toString(16).slice(2, 8)}`,
            ...draft,
            team: draft.team || "未分配",
            status: "active",
            joinedAt: "今天",
            lastActive: "尚未登录",
            tone: "primary",
          }
          setRows((prev) => [created, ...prev])
          setTab("all")
          setPage(1)
          onCreate?.(draft)
          notify({ text: `已添加 ${draft.name}，邀请已发送至 ${draft.email}` })
        }}
      />

      {/* Stopping someone's access: say what happens, then ask */}
      <AlertDialog open={!!confirmIds} onOpenChange={(o) => !o && setConfirmIds(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>停用 {confirmIds ? nameOf(confirmIds) : ""} 的账号？</AlertDialogTitle>
            <AlertDialogDescription>
              停用后无法登录，已有数据和操作记录保留，随时可以在「已停用」里恢复。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (confirmIds) setStatus(confirmIds, "suspended", "停用")
                setConfirmIds(null)
              }}
            >
              停用
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Built-in toast (swap for sonner via onNotify) */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-(--pp-z-popover) flex -translate-x-1/2 animate-pp-pop-in items-center gap-3 rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-card py-2 pr-2 pl-4 text-sm shadow-(--pp-shadow-pixel-sm)"
        >
          <LineIcon name="check" size={18} />
          <span>{notice.text}</span>
          {notice.undo && (
            <Button
              size="xs"
              variant="secondary"
              onClick={() => {
                notice.undo?.()
                setNotice(null)
              }}
            >
              撤销
            </Button>
          )}
          <Button size="icon-xs" variant="ghost" onClick={() => setNotice(null)} aria-label="关闭提示">
            <XIcon />
          </Button>
        </div>
      )}
    </div>
  )
}

function CreateMemberDialog({
  open,
  onOpenChange,
  roles,
  existingEmails,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  roles: string[]
  existingEmails: string[]
  onSubmit: (draft: MemberDraft) => void
}) {
  const empty: MemberDraft = { name: "", email: "", role: roles[1] ?? roles[0] ?? "", team: "" }
  const [draft, setDraft] = React.useState<MemberDraft>(empty)
  const [errors, setErrors] = React.useState<Partial<Record<keyof MemberDraft, string>>>({})

  React.useEffect(() => {
    if (open) {
      setDraft(empty)
      setErrors({})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!draft.name.trim()) next.name = "请填写姓名。"
    const email = draft.email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "请填写有效的邮箱地址。"
    else if (existingEmails.includes(email)) next.email = "这个邮箱已经是成员了。"
    setErrors(next)
    if (Object.keys(next).length) return
    onSubmit({ ...draft, name: draft.name.trim(), email, team: draft.team.trim() })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>添加成员</DialogTitle>
          <DialogDescription>添加后立即生效，系统会向对方邮箱发送登录邀请。</DialogDescription>
        </DialogHeader>
        <form id="pp-admin-create" onSubmit={submit} noValidate>
          <FieldGroup>
            <Field data-invalid={!!errors.name || undefined}>
              <FieldLabel htmlFor="pp-admin-name">姓名</FieldLabel>
              <Input
                id="pp-admin-name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                aria-invalid={!!errors.name || undefined}
                autoFocus
              />
              <FieldError>{errors.name}</FieldError>
            </Field>
            <Field data-invalid={!!errors.email || undefined}>
              <FieldLabel htmlFor="pp-admin-email">工作邮箱</FieldLabel>
              <Input
                id="pp-admin-email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                placeholder="name@company.com"
                aria-invalid={!!errors.email || undefined}
              />
              <FieldError>{errors.email}</FieldError>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="pp-admin-new-role">角色</FieldLabel>
                <NativeSelect
                  id="pp-admin-new-role"
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                  className="w-full"
                >
                  {roles.map((r) => (
                    <NativeSelectOption key={r} value={r}>
                      {r}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>
              <Field>
                <FieldLabel htmlFor="pp-admin-team">团队（可选）</FieldLabel>
                <Input
                  id="pp-admin-team"
                  value={draft.team}
                  onChange={(e) => setDraft({ ...draft, team: e.target.value })}
                />
              </Field>
            </div>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button type="submit" form="pp-admin-create">
            添加并发送邀请
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
