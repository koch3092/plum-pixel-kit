"use client"

// Plum Pixel — TagInput: multi-tag pill input supporting Enter/comma creation, Backspace deletion, duplicate guard, max count, and quick suggestion chips.
import * as React from "react"

import { cn } from "@/lib/utils"
import { PixelIcon } from "@/components/plum/pixel-icon"

export function TagInput({
  value: controlledValue,
  defaultValue = [],
  placeholder = "输入标签后按回车添加…",
  suggestions,
  maxTags,
  disabled = false,
  onValueChange,
  id,
  className,
}: {
  value?: string[]
  defaultValue?: string[]
  placeholder?: string
  /** Optional quick-pick tags shown below the field (already-added ones hide or disable). */
  suggestions?: string[]
  maxTags?: number
  disabled?: boolean
  onValueChange?: (next: string[]) => void
  id?: string
  className?: string
}) {
  const [uncontrolled, setUncontrolled] = React.useState<string[]>(defaultValue)
  const [draft, setDraft] = React.useState("")
  const [flashTag, setFlashTag] = React.useState<string | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const tags = controlledValue !== undefined ? controlledValue : uncontrolled
  const atLimit = maxTags !== undefined && tags.length >= maxTags

  const update = (next: string[]) => {
    if (controlledValue === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  const addTag = (raw: string) => {
    const clean = raw.trim().replace(/,+$/, "").trim()
    if (!clean || disabled) return
    const existing = tags.find((t) => t.toLowerCase() === clean.toLowerCase())
    if (existing) {
      setFlashTag(existing)
      setDraft("")
      setTimeout(() => setFlashTag(null), 650)
      return
    }
    if (atLimit) return
    update([...tags, clean])
    setDraft("")
  }

  const removeTag = (target: string) => {
    if (disabled) return
    update(tags.filter((t) => t !== target))
  }

  const unusedSuggestions = React.useMemo(
    () => (suggestions ?? []).filter((s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase())),
    [suggestions, tags]
  )

  return (
    <div data-slot="tag-input" className={cn("w-full space-y-2", className)}>
      <div
        onClick={() => !disabled && inputRef.current?.focus()}
        className={cn(
          "flex min-h-(--pp-control-md) mobile:min-h-(--pp-control-md-touch) w-full cursor-text flex-wrap items-center gap-1.5 rounded-(--pp-radius-2xl) border border-input bg-(--pp-base-100) px-3 py-1.5 transition-colors has-[input:focus-visible]:border-(--pp-neutral) has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-foreground/20",
          disabled && "pointer-events-none bg-muted opacity-50"
        )}
      >
        {tags.map((tag) => (
          <span
            key={tag}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-(--pp-radius-btn) border border-(--pp-neutral) bg-(--pp-base-300) py-0.5 pr-1.5 pl-2.5 text-xs font-bold text-foreground transition-colors",
              flashTag === tag && "bg-(--pp-primary)"
            )}
          >
            <span>{tag}</span>
            <button
              type="button"
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation()
                removeTag(tag)
              }}
              aria-label={`移除标签 ${tag}`}
              className="flex size-4 cursor-pointer items-center justify-center rounded-full hover:bg-foreground/15 focus-visible:outline-2 focus-visible:outline-(--pp-neutral-focus)"
            >
              <PixelIcon name="close" size={8} />
            </button>
          </span>
        ))}

        {!atLimit && (
          <input
            ref={inputRef}
            id={id}
            type="text"
            disabled={disabled}
            value={draft}
            onChange={(e) => {
              const val = e.target.value
              if (val.includes(",") || val.includes("，")) {
                const parts = val.split(/[,，]/)
                const last = parts.pop() ?? ""
                for (const p of parts) addTag(p)
                setDraft(last)
              } else {
                setDraft(val)
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                addTag(draft)
              } else if (e.key === "Backspace" && draft === "" && tags.length > 0) {
                removeTag(tags[tags.length - 1])
              }
            }}
            onBlur={() => {
              if (draft.trim()) addTag(draft)
            }}
            placeholder={tags.length === 0 ? placeholder : "继续添加…"}
            className="min-w-28 flex-1 bg-transparent py-0.5 text-base font-normal outline-none placeholder:text-muted-foreground"
          />
        )}

        {maxTags !== undefined && (
          <span className="ml-auto font-mono text-xs text-(--pp-ink-subtle)">
            {tags.length}/{maxTags}
          </span>
        )}
      </div>

      {unusedSuggestions.length > 0 && !atLimit && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-(--pp-ink-subtle)">推荐标签：</span>
          {unusedSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              disabled={disabled}
              onClick={() => addTag(s)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-(--pp-radius-btn) border border-(--pp-base-300) bg-card px-2.5 py-0.5 font-medium text-(--pp-ink-muted) transition-colors hover:border-(--pp-neutral) hover:bg-(--pp-primary-soft) hover:text-foreground"
            >
              <PixelIcon name="plus" size={8} />
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
