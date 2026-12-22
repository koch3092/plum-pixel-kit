import * as React from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CodeBlock } from "./CodeBox"

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return tokens.map((tok, i) => {
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length >= 2) {
      return (
        <code
          key={i}
          className="rounded-md border border-(--pp-base-300) bg-(--pp-base-200) px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {tok.slice(1, -1)}
        </code>
      )
    }
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length >= 4) {
      return <strong key={i} className="font-bold text-foreground">{tok.slice(2, -2)}</strong>
    }
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok)
    if (m) {
      const [, label, href] = m
      if (href.startsWith("http")) {
        return (
          <a key={i} href={href} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">
            {label}
          </a>
        )
      }
      return <span key={i} className="font-semibold">{label}</span>
    }
    return <React.Fragment key={i}>{tok}</React.Fragment>
  })
}

export function DocMarkdown({ markdown, stripFirstH1 = true }: { markdown: string; stripFirstH1?: boolean }) {
  if (!markdown.trim()) return null
  const lines = markdown.replace(/\r\n/g, "\n").split("\n")
  const blocks: React.ReactNode[] = []
  let i = 0
  let skippedH1 = false

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    if (line.trim() === "---") {
      blocks.push(<hr key={i} className="my-5 border-t border-(--pp-base-300)" />)
      i++
      continue
    }

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim()
      const buf: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        buf.push(lines[i])
        i++
      }
      i++
      if (lang !== "mermaid") {
        blocks.push(<CodeBlock key={`code-${i}`} code={buf.join("\n")} title={lang || "code"} />)
      }
      continue
    }

    // Image skip (docs/images/*.png local markdown links)
    if (/^!\[.*\]\(.*\)$/.test(line.trim())) {
      i++
      continue
    }

    // Headings
    const hm = /^(#{1,3})\s+(.+)$/.exec(line)
    if (hm) {
      const level = hm[1].length
      const text = hm[2]
      i++
      if (level === 1 && stripFirstH1 && !skippedH1) {
        skippedH1 = true
        continue
      }
      if (level === 1) {
        blocks.push(<h2 key={`h1-${i}`} className="mt-6 mb-2 text-xl font-black">{renderInline(text)}</h2>)
      } else if (level === 2) {
        blocks.push(<h3 key={`h2-${i}`} className="mt-6 mb-2 text-base font-bold">{renderInline(text)}</h3>)
      } else {
        blocks.push(<h4 key={`h3-${i}`} className="mt-4 mb-1.5 text-sm font-bold">{renderInline(text)}</h4>)
      }
      continue
    }

    // Table
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
      const parseRow = (r: string) =>
        r
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim())
      const headers = parseRow(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        rows.push(parseRow(lines[i]))
        i++
      }
      blocks.push(
        <div key={`tbl-${i}`} className="my-3 overflow-hidden rounded-(--pp-radius-xl) border border-(--pp-base-300) bg-(--pp-base-100)">
          <Table>
            <TableHeader>
              <TableRow>
                {headers.map((h, hi) => (
                  <TableHead key={hi}>{h ? renderInline(h) : ""}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r, ri) => (
                <TableRow key={ri}>
                  {r.map((c, ci) => (
                    <TableCell key={ci} className="whitespace-normal leading-relaxed">
                      {renderInline(c)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )
      continue
    }

    // Unordered or ordered list
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""))
        i++
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/90">
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it)}</li>
          ))}
        </ul>
      )
      continue
    }

    // Paragraph
    const para: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) &&
      !(lines[i].includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1]))
    ) {
      para.push(lines[i])
      i++
    }
    blocks.push(
      <p key={`p-${i}`} className="my-2 text-sm leading-relaxed text-foreground/90">
        {renderInline(para.join(" "))}
      </p>
    )
  }

  return <div className="space-y-2">{blocks}</div>
}
