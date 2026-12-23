"use client"

// Plum Pixel — Dropzone: drag-and-drop file upload zone with size/type validation, ink highlight on drag-over, and removable attachment rows.
import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PixelIcon } from "@/components/plum/pixel-icon"

export type DropzoneFileItem = {
  id: string
  name: string
  size: number
  type: string
  raw?: File
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function Dropzone({
  files: controlledFiles,
  defaultFiles = [],
  accept,
  acceptLabel,
  multiple = true,
  maxFiles = 5,
  maxSizeMB = 10,
  disabled = false,
  title = "拖拽文件到这里，或点击选择本地文件",
  onFilesChange,
  className,
}: {
  files?: DropzoneFileItem[]
  defaultFiles?: DropzoneFileItem[]
  /** Standard HTML accept string, e.g. ".csv,.json,image/*". */
  accept?: string
  /** Friendly format hint shown under the title, e.g. "支持 PNG、SVG、JSON、CSV". */
  acceptLabel?: string
  multiple?: boolean
  maxFiles?: number
  maxSizeMB?: number
  disabled?: boolean
  title?: React.ReactNode
  onFilesChange?: (next: DropzoneFileItem[]) => void
  className?: string
}) {
  const [uncontrolled, setUncontrolled] = React.useState<DropzoneFileItem[]>(defaultFiles)
  const [dragging, setDragging] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const list = controlledFiles !== undefined ? controlledFiles : uncontrolled

  const commit = (next: DropzoneFileItem[]) => {
    if (controlledFiles === undefined) setUncontrolled(next)
    onFilesChange?.(next)
  }

  const matchesAccept = (file: File) => {
    if (!accept) return true
    const rules = accept.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)
    const lowerName = file.name.toLowerCase()
    const lowerType = (file.type || "").toLowerCase()
    return rules.some((rule) => {
      if (rule.startsWith(".")) return lowerName.endsWith(rule)
      if (rule.endsWith("/*")) return lowerType.startsWith(rule.slice(0, -1))
      return lowerType === rule
    })
  }

  const handleIncoming = (incoming: FileList | File[]) => {
    if (disabled) return
    const arr = Array.from(incoming)
    if (!arr.length) return
    setError(null)

    const maxBytes = maxSizeMB * 1024 * 1024
    const accepted: DropzoneFileItem[] = []

    for (const f of arr) {
      if (!matchesAccept(f)) {
        setError(`文件「${f.name}」格式不符合要求。`)
        continue
      }
      if (f.size > maxBytes) {
        setError(`文件「${f.name}」超过单文件上限 ${maxSizeMB} MB。`)
        continue
      }
      accepted.push({
        id: `${f.name}-${f.size}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        name: f.name,
        size: f.size,
        type: f.type || f.name.split(".").pop()?.toUpperCase() || "FILE",
        raw: f,
      })
    }

    if (!accepted.length) return

    const merged = multiple ? [...list, ...accepted] : [accepted[0]]
    if (merged.length > maxFiles) {
      setError(`最多只能上传 ${maxFiles} 个文件。`)
      commit(merged.slice(0, maxFiles))
    } else {
      commit(merged)
    }
  }

  const removeFile = (id: string) => {
    setError(null)
    commit(list.filter((f) => f.id !== id))
  }

  return (
    <div data-slot="dropzone" className={cn("w-full space-y-3", className)}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          if (!disabled) setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          if (e.dataTransfer?.files) handleIncoming(e.dataTransfer.files)
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-(--pp-radius-2xl) border-2 border-dashed px-6 py-7 text-center transition-[border-color,background-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pp-neutral-focus)",
          dragging
            ? "border-solid border-(--pp-neutral) bg-(--pp-primary-soft) shadow-(--pp-shadow-pixel-sm)"
            : "border-(--pp-neutral)/35 bg-(--pp-base-100) hover:border-(--pp-neutral) hover:bg-(--pp-paper-hover)",
          disabled && "pointer-events-none opacity-50"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            if (e.target.files) handleIncoming(e.target.files)
            e.target.value = ""
          }}
          className="sr-only"
        />

        <span className="flex size-12 items-center justify-center rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-cream) shadow-(--pp-shadow-pixel-sm)">
          <PixelIcon name="upload" size={24} />
        </span>

        <div className="space-y-1">
          <div className="text-sm font-bold text-foreground">{title}</div>
          <p className="text-xs text-(--pp-ink-muted)">
            {acceptLabel ?? (accept ? `格式：${accept}` : "支持任意常见文档或图片")}
            {` · 单文件不超过 ${maxSizeMB} MB`}
            {multiple ? ` · 最多 ${maxFiles} 个` : ""}
          </p>
        </div>
      </div>

      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs text-(--pp-error-text)">
          <PixelIcon name="warning" size={16} />
          <span>{error}</span>
        </p>
      )}

      {list.length > 0 && (
        <ul className="m-0 divide-y divide-(--pp-base-200) overflow-hidden rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-0">
          {list.map((f) => {
            const ext = f.name.includes(".") ? f.name.split(".").pop()?.toUpperCase() : "FILE"
            return (
              <li key={f.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-(--pp-radius-lg) border border-(--pp-neutral)/30 bg-muted">
                    <PixelIcon name="file" size={16} />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="truncate font-bold">{f.name}</div>
                    <div className="font-mono text-xs text-(--pp-ink-subtle)">{formatBytes(f.size)}</div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge variant="secondary">{ext}</Badge>
                  <Button
                    type="button"
                    size="icon-xs"
                    variant="ghost"
                    disabled={disabled}
                    onClick={() => removeFile(f.id)}
                    aria-label={`移除文件 ${f.name}`}
                  >
                    <PixelIcon name="close" size={16} />
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
