// Build the Plum Pixel shadcn registry:
//   r/<style>/<name>.json  for style = base-nova, radix-nova   (components.json "style" picks the folder via {style})
//   registry.json          the catalogue (names, types, descriptions)
// Items: theme · every shadcn component compiled with the Plum style · use-mobile · Plum composites · recipes · starter.
// Usage: tsx registry.ts [outDir]   (default registry/)
import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(__dirname, "..")
import { shadcnRegistry } from "./shadcn-repo"
const REG = shadcnRegistry()
const outDir = process.argv[2] ?? path.join(ROOT, "registry")
const NS = "@plum"
const SCHEMA = "https://ui.shadcn.com/schema/registry-item.json"
// The AI-chat components need @shadcn/react and aren't part of Plum Pixel.
const SKIP = new Set(["attachment", "bubble", "code-block", "marker", "message", "message-scroller", "questionnaire", "trace"])

type Item = {
  $schema?: string
  name: string
  type: string
  title?: string
  description?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: { path: string; type: string; content?: string; target?: string }[]
  [k: string]: unknown
}

// npm packages a source file imports (react and path aliases excluded).
function npmImports(src: string) {
  const out = new Set<string>()
  for (const m of src.matchAll(/from "([^"]+)"/g)) {
    const spec = m[1]
    if (spec.startsWith("@/") || spec.startsWith(".") || spec === "react" || spec.startsWith("react/") || spec.startsWith("react-dom")) continue
    out.add(spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0])
  }
  return out
}
function mergeDeps(listed: string[] = [], found: Set<string>) {
  const byName = new Map<string, string>()
  for (const d of listed) byName.set(d.replace(/(?<=.)@.*$/, ""), d)
  for (const f of found) if (!byName.has(f)) byName.set(f, f)
  return [...byName.values()].sort()
}
function regDepsFromImports(src: string) {
  const out = new Set<string>()
  for (const m of src.matchAll(/from "@\/components\/(ui|plum|recipes)\/([\w-]+)"/g)) out.add(`${NS}/${m[2]}`)
  for (const m of src.matchAll(/from "@\/hooks\/([\w-]+)"/g)) out.add(`${NS}/${m[1]}`)
  return out
}

const theme = JSON.parse(fs.readFileSync(path.join(ROOT, "out/theme/theme.item.json"), "utf8"))
const catalogue: Item[] = []

const describe = (file: string) => {
  // The first comment line of a Plum source file: "// Plum Pixel — X: what it is".
  const src = fs.readFileSync(file, "utf8")
  const line = src.split("\n").find((l) => l.startsWith("// Plum Pixel"))
  return line?.replace(/^\/\/ Plum Pixel( recipe)? — /, "").trim()
}

async function buildStyle(base: "base" | "radix") {
  const style = `${base}-nova`
  const dir = path.join(outDir, "r", style)
  fs.mkdirSync(dir, { recursive: true })
  const compiled = path.join(ROOT, `out/${base}-nova-plum`)
  const uiReg: Item[] = (await import(`${REG}/bases/${base}/ui/_registry.ts`)).ui
  const hookReg: Item[] = (await import(`${REG}/bases/${base}/hooks/_registry.ts`)).hooks
  const write = (item: Item) => {
    fs.writeFileSync(path.join(dir, `${item.name}.json`), JSON.stringify({ $schema: SCHEMA, ...item }, null, 2))
    if (base === "base" && !catalogue.some((c) => c.name === item.name)) {
      const { files, $schema, cssVars, css, config, ...meta } = item
      catalogue.push(meta)
    }
  }

  write(theme)
  // init: the preset for `shadcn create --preset <url>` (see theme.ts).
  write(JSON.parse(fs.readFileSync(path.join(ROOT, `out/theme/init.${base}.json`), "utf8")))

  const names: string[] = []
  for (const it of uiReg) {
    if (SKIP.has(it.name)) continue
    const files = (it.files ?? []).map((f) => {
      const content = fs.readFileSync(path.join(compiled, "components", f.path), "utf8")
      return { path: f.path, type: f.type, content }
    })
    const src = files.map((f) => f.content).join("\n")
    const regDeps = new Set([`${NS}/theme`, ...(it.registryDependencies ?? []).filter((d) => d !== "utils").map((d) => `${NS}/${d}`), ...regDepsFromImports(src)])
    regDeps.delete(`${NS}/${it.name}`)
    write({
      name: it.name,
      type: "registry:ui",
      title: it.title,
      description: `shadcn ${it.name} with the Plum Pixel style (${base === "base" ? "Base UI" : "Radix"}).`,
      dependencies: mergeDeps(it.dependencies, npmImports(src)),
      registryDependencies: [...regDeps].sort(),
      files,
    })
    names.push(it.name)
  }
  for (const it of hookReg.filter((h) => h.name === "use-mobile")) {
    write({
      name: it.name,
      type: "registry:hook",
      files: [{ path: "hooks/use-mobile.ts", type: "registry:hook", content: fs.readFileSync(path.join(compiled, "hooks/use-mobile.ts"), "utf8") }],
    })
  }

  // Composites and recipes: the same source for both bases (they only use components whose API is the same in both).
  const groups: [string, string, string][] = [
    ["composites", "plum", "registry:component"],
    ["recipes", "recipes", "registry:block"],
  ]
  const composites: string[] = []
  for (const [folder, alias, type] of groups) {
    for (const f of fs.readdirSync(path.join(ROOT, "adapters/shadcn/components", alias)).filter((x) => /\.tsx?$/.test(x))) {
      const name = f.replace(/\.tsx?$/, "")
      const file = path.join(ROOT, "adapters/shadcn/components", alias, f)
      const content = fs.readFileSync(file, "utf8")
      const regDeps = new Set([`${NS}/theme`, ...regDepsFromImports(content)])
      regDeps.delete(`${NS}/${name}`)
      write({
        name,
        type,
        title: name,
        description: describe(file),
        dependencies: mergeDeps([], npmImports(content)),
        registryDependencies: [...regDeps].sort(),
        files: [{ path: `${alias}/${f}`, type, content, target: `@components/${alias}/${f}` }],
      })
      if (folder === "composites") composites.push(name)
    }
  }

  // starter: the theme, the Plum-tuned shadcn components people reach for first, and all the composites.
  const STARTER_UI = ["button", "badge", "card", "input", "textarea", "label", "field", "native-select", "select", "checkbox", "radio-group", "switch", "slider", "progress", "tabs", "toggle-group", "dialog", "alert-dialog", "sheet", "popover", "dropdown-menu", "tooltip", "calendar", "table", "pagination", "alert", "sonner", "avatar", "skeleton", "empty", "item", "separator"]
  write({
    name: "starter",
    type: "registry:item",
    title: "Plum Pixel starter",
    description: "The theme, 32 Plum-styled shadcn components and every Plum composite. Add page recipes (app-shell, admin-shell, auth-card, settings-page, admin-crud-page, status-page) on their own.",
    registryDependencies: [`${NS}/theme`, ...STARTER_UI.map((n) => `${NS}/${n}`), ...composites.map((n) => `${NS}/${n}`)],
  })
  return names.length
}

async function main() {
  fs.rmSync(path.join(outDir, "r"), { recursive: true, force: true })
  const nb = await buildStyle("base")
  const nr = await buildStyle("radix")
  fs.writeFileSync(
    path.join(outDir, "registry.json"),
    JSON.stringify(
      {
        $schema: "https://ui.shadcn.com/schema/registry.json",
        name: "plum-pixel",
        homepage: "https://github.com/<you>/plum-pixel",
        items: catalogue,
      },
      null,
      2
    )
  )
  console.log(`registry: ${catalogue.length} items · ui ${nb} (base) / ${nr} (radix)`)
}
main()
