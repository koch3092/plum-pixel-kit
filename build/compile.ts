// Compile shadcn's authored components with the Plum Pixel style, the way shadcn builds its own
// styles: createStyleMap(style css) → transformStyle(component source). Usage:
//   tsx compile.ts <base|radix> [outDir]        (Plum style; default out/<base>-nova-plum)
//   tsx compile.ts <base|radix> <outDir> nova   (stock nova, for comparison)
//
// Plum style = shadcn's nova style, then
//   1. principles: Plum's rules applied to every nova hook we don't restyle by hand
//      (floating layers get the ink outline + 2px hard shadow, scrims lose the blur, menu rows get roomier),
//   2. overrides: shadcn/style/plum.css replaces nova's rule for each hook it names.
// Component sources first get the codemods in codemods.ts ("modified primitives").
import fs from "node:fs"
import path from "node:path"
import postcss from "postcss"
import selectorParser from "postcss-selector-parser"

import { applyCodemods } from "../adapters/shadcn/codemods"
import { shadcnRegistry } from "./shadcn-repo"
import { createStyleMap } from "./shadcn-src/create-style-map"
import { transformStyle } from "./shadcn-src/transform"

const [baseName, outArg, mode] = process.argv.slice(2)
const outDir = outArg ?? path.resolve(__dirname, `../out/${baseName}-nova-plum`)
const REG = shadcnRegistry()
const NOVA = fs.readFileSync(`${REG}/styles/style-nova.css`, "utf8")
const PLUM = path.resolve(__dirname, "../adapters/shadcn/plum.css")

function subjectClass(selector: string): string | null {
  let found: string | null = null
  selectorParser((root) => {
    root.walkClasses((c) => {
      if (c.value.startsWith("cn-")) found = c.value
    })
  }).processSync(selector.replace(/\s*&\s*/g, "").trim())
  return found
}

// ---- 1. principles ------------------------------------------------------------------
const FLOATING = /^cn-(combobox-content|context-menu-content|context-menu-sub-content|context-menu-subcontent|hover-card-content|menubar-content|menubar-sub-content|navigation-menu-viewport|navigation-menu-popup)$/
const OVERLAY = /-overlay$/
const MENU_ROW = /^cn-(combobox|context-menu|menubar|command)-(item|checkbox-item|radio-item|sub-trigger)$/
const ROW_SWAPS: Record<string, string> = {
  "rounded-md": "rounded-(--pp-radius-lg)",
  "rounded-sm": "rounded-(--pp-radius-lg)",
  "px-1.5": "px-3",
  "pl-1.5": "pl-3",
  "px-2": "px-3",
  "py-1": "py-2",
  "py-1.5": "py-2",
  "data-inset:pl-7": "data-inset:pl-8",
}

function applyPrinciples(hook: string, classes: string[]) {
  if (FLOATING.test(hook)) {
    const drop = /^(ring-1|ring-foreground\/10|shadow|shadow-(sm|md|lg|xl|2xl)|rounded-(md|lg|xl)|border)$/
    return [...classes.filter((c) => !drop.test(c)), "rounded-(--pp-radius-xl)", "border-2", "border-(--pp-neutral)", "shadow-(--pp-shadow-pixel-sm)"]
  }
  if (OVERLAY.test(hook)) {
    return classes
      .filter((c) => !/backdrop-blur/.test(c))
      .map((c) => (c === "bg-black/10" ? "bg-(--pp-scrim)" : c))
  }
  if (MENU_ROW.test(hook)) return classes.map((c) => ROW_SWAPS[c] ?? c)
  return classes
}

function buildPlumCss() {
  const over = postcss.parse(fs.readFileSync(PLUM, "utf8"))
  const overridden = new Set<string>()
  over.walkRules((r) => {
    for (const s of r.selectors) {
      const c = subjectClass(s)
      if (c) overridden.add(c)
    }
  })
  const nova = postcss.parse(NOVA)
  let replaced = 0
  let principled = 0
  nova.walkRules((r) => {
    const applies = (r.nodes || []).filter((n): n is postcss.AtRule => n.type === "atrule" && n.name === "apply")
    if (!applies.length) return
    const subjects = r.selectors.map(subjectClass)
    if (subjects.some((c) => c && overridden.has(c))) {
      r.remove()
      replaced++
      return
    }
    const hook = subjects[0]
    if (!hook) return
    for (const a of applies) {
      const before = a.params
      a.params = applyPrinciples(hook, a.params.split(/\s+/).filter(Boolean)).join(" ")
      if (a.params !== before) principled++
    }
  })
  const css = nova.toString().replace(".style-nova {", ".style-plum-from-nova {") + "\n" + over.toString()
  return { css, overridden: overridden.size, replaced, principled }
}

let styleCss = NOVA
if (mode !== "nova") {
  const r = buildPlumCss()
  styleCss = r.css
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, "style-plum.compiled.css"), r.css)
  console.log(`plum style: ${r.overridden} hooks restyled by hand (${r.replaced} nova rules replaced), ${r.principled} nova rules adjusted by principles`)
}
const styleMap = createStyleMap(styleCss)

const STRIP = ["cn-menu-target", "cn-menu-translucent", "cn-logical-sides", "cn-rtl-flip"]

function rewrite(src: string) {
  let out = src
    .replace(/from "cn"/g, 'from "@/lib/utils"')
    .replace(new RegExp(`@/registry/bases/${baseName}/ui/`, "g"), "@/components/ui/")
    .replace(new RegExp(`@/registry/bases/${baseName}/hooks/`, "g"), "@/hooks/")
    .replace(new RegExp(`@/registry/bases/${baseName}/lib/`, "g"), "@/lib/")
  for (const c of STRIP) out = out.replace(new RegExp(`\\b${c}\\b ?`, "g"), "")
  // Plum is light-only: drop dark: utilities, so a computer in dark mode (shadcn's templates follow the
  // system setting) shows the same thing. The theme maps .dark's variables to the same Plum values.
  out = out
    .replace(/\bdark:[^\s"'`]+ (?=[^\s"'`])/g, "")
    .replace(/ dark:[^\s"'`]+(?=["'`])/g, "")
    .replace(/(["'`])dark:[^\s"'`]+(?=["'`])/g, "$1")
  if (/\bdark:[a-z\[&]/.test(out)) throw new Error("dark: utility left in output")
  // Icons: <IconPlaceholder lucide="X" tabler=… /> → <X … /> from lucide-react (the CLI does this per icon library).
  const icons = new Set<string>()
  out = out.replace(/<IconPlaceholder\s+([^>]*?)\/>/gs, (_m, attrs: string) => {
    const lucide = /lucide="(\w+)"/.exec(attrs)?.[1]
    if (!lucide) throw new Error("icon without lucide name")
    icons.add(lucide)
    const rest = attrs.replace(/\s*(lucide|tabler|hugeicons|phosphor|remixicon)="[^"]*"/g, "").trim()
    return `<${lucide}${rest ? " " + rest : ""} />`
  })
  if (icons.size) {
    out = out.replace(
      /import \{ IconPlaceholder \} from "@\/app\/\(create\)\/components\/icon-placeholder"\n/,
      `import { ${[...icons].sort().join(", ")} } from "lucide-react"\n`
    )
  }
  if (out.includes("IconPlaceholder")) throw new Error("IconPlaceholder left in output")
  return out
}

async function main() {
  const base = `${REG}/bases/${baseName}`
  const jobs: Array<[string, string]> = []
  for (const f of fs.readdirSync(`${base}/ui`)) if (/\.tsx?$/.test(f) && !f.startsWith("_")) jobs.push([`ui/${f}`, `components/ui/${f}`])
  jobs.push(["hooks/use-mobile.ts", "hooks/use-mobile.ts"])
  const leftovers = new Set<string>()
  for (const [from, to] of jobs) {
    let src = fs.readFileSync(`${base}/${from}`, "utf8")
    if (mode !== "nova") src = applyCodemods(from, src, baseName)
    const transformed = rewrite(await transformStyle(src, { styleMap }))
    for (const m of transformed.matchAll(/\bcn-[a-z0-9-]+/g)) leftovers.add(m[0])
    const dest = path.join(outDir, to)
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.writeFileSync(dest, transformed)
  }
  fs.mkdirSync(path.join(outDir, "lib"), { recursive: true })
  fs.writeFileSync(path.join(outDir, "lib/utils.ts"), `export { cn } from "cn"\n`)
  console.log(`${baseName}: ${jobs.length} files → ${outDir}; cn-* left: ${[...leftovers].join(", ") || "none"}`)
}
main()
