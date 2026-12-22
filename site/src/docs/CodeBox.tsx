import * as React from "react"
import { CheckIcon, CopyIcon, TerminalIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { dlxPrefix, type PackageManager, useSettings } from "./settings"

export function CopyButton({ text, label = "复制", className = "" }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = React.useState(false)
  const onCopy = () => {
    navigator.clipboard?.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <Button
      type="button"
      variant={copied ? "default" : "secondary"}
      size="xs"
      onClick={onCopy}
      className={className}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? "已复制" : label}
    </Button>
  )
}

export function CodeBlock({ code, title, maxHeight = 420 }: { code: string; title?: string; maxHeight?: number }) {
  return (
    <div className="overflow-hidden rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-neutral) text-(--pp-base-100)">
      <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 text-xs">
        <span className="font-mono font-bold text-(--pp-neutral-content)">{title ?? "TSX / Shell"}</span>
        <CopyButton text={code} label="复制代码" />
      </div>
      <pre
        className="overflow-auto p-4 font-mono text-xs leading-relaxed text-(--pp-base-100)"
        style={{ maxHeight }}
      >
        <code>{code.trim()}</code>
      </pre>
    </div>
  )
}

const PMS: PackageManager[] = ["npm", "pnpm", "yarn", "bun"]

export function InstallBox({ items }: { items: string[] }) {
  const { pm, setPm } = useSettings()
  const cmd = `${dlxPrefix(pm)} shadcn@latest add ${items.map((i) => (i.startsWith("@") ? i : `@plum/${i}`)).join(" ")}`

  return (
    <div className="overflow-hidden rounded-(--pp-radius-xl) border-2 border-(--pp-neutral) bg-(--pp-base-100) shadow-(--pp-shadow-pixel-sm)">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--pp-base-200) bg-(--pp-base-200)/70 px-3 py-1.5">
        <div className="flex items-center gap-1">
          <TerminalIcon className="mr-1 size-3.5 text-(--pp-ink-muted)" />
          {PMS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPm(p)}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-xs font-bold transition-colors ${
                pm === p
                  ? "bg-(--pp-neutral) text-(--pp-neutral-content)"
                  : "text-(--pp-ink-muted) hover:text-foreground"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <CopyButton text={cmd} label="复制安装命令" />
      </div>
      <div className="overflow-x-auto px-3.5 py-2.5 font-mono text-xs sm:text-sm text-foreground select-all">
        {cmd}
      </div>
    </div>
  )
}
