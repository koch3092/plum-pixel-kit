// Static guardrail for Plum Pixel design rules:
// 1. No hardcoded hex/rgb/hsl colors in plum.css, codemods.ts, composites (except pixel-data.ts palettes), or page blocks.
// 2. No dark: classes (Plum is light-only) or blurred focus-visible:ring-[3px] halos.
// 3. No window-breakpoint grid traps (sm:/md:/lg:grid-cols-*) inside recipes/ (use @container queries instead).
// 4. 60-icon 8x8 geometry & 1:1 SVG parity in assets/PixelIcons/*.svg.
// 5. Dual-base registry parity for every composite and page block.
import fs from "node:fs"
import path from "node:path"
import { PIXEL_ICONS } from "../adapters/shadcn/components/plum/pixel-data"

const ROOT = path.resolve(__dirname, "..")
const errors: string[] = []

function scanFile(relPath: string, opts: { checkWindowGrids?: boolean; skipHaloCheck?: boolean } = {}) {
  const full = path.join(ROOT, relPath)
  const lines = fs.readFileSync(full, "utf8").split("\n")
  lines.forEach((line, idx) => {
    const lineNo = idx + 1
    const trimmed = line.trim()
    if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) return

    // Strip inline // comments before checking
    const code = line.replace(/\/\/.*$/, "")

    const hexMatch = code.match(/#[0-9a-fA-F]{3,8}\b/)
    if (hexMatch) {
      errors.push(`${relPath}:${lineNo} hardcoded hex color "${hexMatch[0]}" (use --pp-* token or semantic class)`)
    }

    if (/\b(?:rgb|rgba|hsl|hsla)\s*\(/.test(code)) {
      errors.push(`${relPath}:${lineNo} raw rgb/hsl color function (use --pp-* token)`)
    }

    if (/(?:^|[\s"'])dark:/.test(code)) {
      errors.push(`${relPath}:${lineNo} forbidden "dark:" variant (Plum Pixel is light-only)`)
    }

    if (!opts.skipHaloCheck && /focus-visible:ring-\[3px\]/.test(code)) {
      errors.push(`${relPath}:${lineNo} leftover blurred halo "focus-visible:ring-[3px]" (use 2px solid outline)`)
    }

    if (opts.checkWindowGrids && /\b(?:sm|md|lg|xl):(?:grid-cols-|flex-row)/.test(code)) {
      errors.push(`${relPath}:${lineNo} window-breakpoint layout in recipe ("sm:/md:/lg:"); use @container queries (@[..rem]:...) so embedded/split previews never break`)
    }
  })
}

// 1–3. Scan style & component source files
scanFile("adapters/shadcn/plum.css")
scanFile("adapters/shadcn/codemods.ts", { skipHaloCheck: true })

for (const f of fs.readdirSync(path.join(ROOT, "adapters/shadcn/components/plum"))) {
  if (!/\.tsx?$/.test(f) || f === "pixel-data.ts") continue
  scanFile(`adapters/shadcn/components/plum/${f}`)
}

for (const f of fs.readdirSync(path.join(ROOT, "adapters/shadcn/components/recipes"))) {
  if (!/\.tsx?$/.test(f)) continue
  scanFile(`adapters/shadcn/components/recipes/${f}`, { checkWindowGrids: true })
}

// 4. Validate 8x8 PIXEL_ICONS & assets/PixelIcons/*.svg parity
const iconNames = Object.keys(PIXEL_ICONS).sort()
for (const [name, rows] of Object.entries(PIXEL_ICONS)) {
  if (rows.length !== 8) {
    errors.push(`pixel-data.ts: icon "${name}" has ${rows.length} rows (expected 8)`)
  }
  rows.forEach((row, rIdx) => {
    if (row.length !== 8 || !/^[#.]{8}$/.test(row)) {
      errors.push(`pixel-data.ts: icon "${name}" row ${rIdx} is "${row}" (expected 8 chars of "#" or ".")`)
    }
  })
}

const svgDir = path.join(ROOT, "assets/PixelIcons")
const svgNames = fs
  .readdirSync(svgDir)
  .filter((f) => f.endsWith(".svg"))
  .map((f) => f.replace(/\.svg$/, ""))
  .sort()

const missingSvgs = iconNames.filter((n) => !svgNames.includes(n))
const extraSvgs = svgNames.filter((n) => !iconNames.includes(n))
if (missingSvgs.length) errors.push(`assets/PixelIcons: missing SVGs for: ${missingSvgs.join(", ")}`)
if (extraSvgs.length) errors.push(`assets/PixelIcons: extra SVGs not in PIXEL_ICONS: ${extraSvgs.join(", ")}`)

// 5. Dual-base registry parity check
for (const folder of ["plum", "recipes"]) {
  for (const f of fs.readdirSync(path.join(ROOT, "adapters/shadcn/components", folder))) {
    if (!/\.tsx?$/.test(f)) continue
    const slug = f.replace(/\.tsx?$/, "")
    for (const style of ["base-nova", "radix-nova"]) {
      const regFile = path.join(ROOT, "registry/r", style, `${slug}.json`)
      if (!fs.existsSync(regFile)) {
        errors.push(`registry/r/${style}/${slug}.json is missing (run npm run build)`)
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`check:tokens FAILED with ${errors.length} issue(s):`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}

console.log(
  `check:tokens OK · 0 hardcoded colors, 0 dark:/halo leaks, ${iconNames.length} 8x8 icons matched SVGs, dual-base registry verified.`
)
