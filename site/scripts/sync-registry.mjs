#!/usr/bin/env node
// Syncs Plum Pixel's single source of truth (tokens/, adapters/shadcn/theme.css, registry/, docs/, assets/)
// into site/ so the interactive documentation site and hosted /r/{style}/{name}.json registry never drift.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const ROOT_DIR = path.resolve(SITE_DIR, "..")

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true })
}

function copyDir(src, dest) {
  fs.rmSync(dest, { recursive: true, force: true })
  fs.cpSync(src, dest, { recursive: true })
}

// 1. Copy compiled registry/ -> site/public/r & site/public/registry.json (for GitHub Pages registry hosting)
ensureDir(path.join(SITE_DIR, "public"))
copyDir(path.join(ROOT_DIR, "registry/r"), path.join(SITE_DIR, "public/r"))
fs.copyFileSync(path.join(ROOT_DIR, "registry/registry.json"), path.join(SITE_DIR, "public/registry.json"))
if (fs.existsSync(path.join(ROOT_DIR, "llms.txt"))) {
  fs.copyFileSync(path.join(ROOT_DIR, "llms.txt"), path.join(SITE_DIR, "public/llms.txt"))
}

// Copy character sprites & logos for visual foundations preview
ensureDir(path.join(SITE_DIR, "public/assets"))
copyDir(path.join(ROOT_DIR, "assets/Characters"), path.join(SITE_DIR, "public/assets/Characters"))
copyDir(path.join(ROOT_DIR, "assets/Logos"), path.join(SITE_DIR, "public/assets/Logos"))

// 2. Copy generated theme.css -> site/src/generated/theme.css
const GEN_DIR = path.join(SITE_DIR, "src/generated")
ensureDir(GEN_DIR)
fs.copyFileSync(path.join(ROOT_DIR, "adapters/shadcn/theme.css"), path.join(GEN_DIR, "theme.css"))

// 3. Unpack compiled radix-nova components whose npm dependencies exist in site/node_modules
function hasPkg(pkg) {
  if (pkg.startsWith("@/") || pkg.startsWith(".") || pkg.startsWith("node:")) return true
  if (pkg === "react" || pkg === "react-dom" || pkg === "react/jsx-runtime") return true
  const parts = pkg.split("/")
  const pkgName = pkg.startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0]
  return fs.existsSync(path.join(SITE_DIR, "node_modules", pkgName))
}

function externalImportsOk(code) {
  const re = /\bfrom\s+["']([^"']+)["']/g
  let m
  while ((m = re.exec(code))) {
    if (!hasPkg(m[1])) return { ok: false, missing: m[1] }
  }
  return { ok: true }
}

for (const sub of ["src/components/ui", "src/components/plum", "src/components/recipes", "src/hooks"]) {
  fs.rmSync(path.join(SITE_DIR, sub), { recursive: true, force: true })
  ensureDir(path.join(SITE_DIR, sub))
}

const radixDir = path.join(ROOT_DIR, "registry/r/radix-nova")
const baseDir = path.join(ROOT_DIR, "registry/r/base-nova")
const slugs = fs
  .readdirSync(radixDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""))
  .sort()

const baseOnlySlugs = fs
  .readdirSync(baseDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""))
  .filter((s) => !slugs.includes(s))

const allSlugs = [...slugs, ...baseOnlySlugs].sort()

const unpacked = []
const skipped = []
const registryMap = {}

// Multi-pass check so internal @/components/... imports to skipped components are also caught cleanly
const rawItems = new Map()
for (const slug of allSlugs) {
  const rPath = path.join(radixDir, `${slug}.json`)
  const bPath = path.join(baseDir, `${slug}.json`)
  const rJson = fs.existsSync(rPath) ? JSON.parse(fs.readFileSync(rPath, "utf8")) : null
  const bJson = fs.existsSync(bPath) ? JSON.parse(fs.readFileSync(bPath, "utf8")) : null
  const primary = rJson ?? bJson
  rawItems.set(slug, { rJson, bJson, primary })
}

function resolveTargetRel(filePath) {
  if (filePath.startsWith("ui/")) return `src/components/${filePath}`
  if (filePath.startsWith("plum/")) return `src/components/${filePath}`
  if (filePath.startsWith("recipes/")) return `src/components/${filePath}`
  if (filePath.startsWith("hooks/")) return `src/${filePath}`
  if (filePath.startsWith("components/")) return `src/${filePath}`
  return `src/components/${filePath}`
}

for (const [slug, { rJson, bJson, primary }] of rawItems) {
  registryMap[slug] = {
    name: primary.name,
    type: primary.type,
    description: primary.description ?? "",
    dependencies: primary.dependencies ?? [],
    registryDependencies: primary.registryDependencies ?? [],
    radixFiles: (rJson?.files ?? []).map((f) => ({ path: f.path, content: f.content })),
    baseFiles: (bJson?.files ?? []).map((f) => ({ path: f.path, content: f.content })),
  }

  if (!rJson || !rJson.files?.length) continue
  if (["init", "theme", "starter"].includes(slug)) continue

  let canUnpack = true
  let reason = ""
  for (const f of rJson.files) {
    const check = externalImportsOk(f.content ?? "")
    if (!check.ok) {
      canUnpack = false
      reason = check.missing
      break
    }
  }

  if (canUnpack) {
    for (const f of rJson.files) {
      const target = path.join(SITE_DIR, resolveTargetRel(f.path))
      ensureDir(path.dirname(target))
      fs.writeFileSync(target, f.content, "utf8")
    }
    unpacked.push(slug)
  } else {
    skipped.push(`${slug} (needs ${reason})`)
  }
}

// Second pass: ensure no unpacked file imports a skipped @/components/ui/<x> file
for (const slug of [...unpacked]) {
  const { rJson } = rawItems.get(slug)
  for (const f of rJson.files) {
    const re = /\bfrom\s+["']@\/(components\/[^"']+|hooks\/[^"']+)["']/g
    let m
    while ((m = re.exec(f.content ?? ""))) {
      const candidateTsx = path.join(SITE_DIR, "src", `${m[1]}.tsx`)
      const candidateTs = path.join(SITE_DIR, "src", `${m[1]}.ts`)
      if (!fs.existsSync(candidateTsx) && !fs.existsSync(candidateTs)) {
        fs.rmSync(path.join(SITE_DIR, resolveTargetRel(f.path)), { force: true })
        unpacked.splice(unpacked.indexOf(slug), 1)
        skipped.push(`${slug} (internal ref ${m[1]})`)
        break
      }
    }
  }
}

// 4. Read tokens.json, plum.config.json, and docs/**/*.md
const tokens = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "tokens/tokens.json"), "utf8"))
const plumConfig = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "plum.config.json"), "utf8"))

const docsRoot = path.join(ROOT_DIR, "docs")
const componentDocs = {}
const compDocsDir = path.join(docsRoot, "components")
for (const f of fs.readdirSync(compDocsDir)) {
  if (f.endsWith(".md")) {
    componentDocs[f.replace(/\.md$/, "")] = fs.readFileSync(path.join(compDocsDir, f), "utf8")
  }
}
const guideDocs = {}
for (const f of ["README.md", "getting-started.md", "layout.md", "antd.md", "shadcn.md"]) {
  const p = path.join(docsRoot, f)
  if (fs.existsSync(p)) guideDocs[f.replace(/\.md$/, "")] = fs.readFileSync(p, "utf8")
}

const outTs = `// AUTO-GENERATED by site/scripts/sync-registry.mjs — DO NOT EDIT BY HAND.
export const PLUM_CONFIG = ${JSON.stringify(plumConfig, null, 2)} as const;
export const TOKENS = ${JSON.stringify(tokens, null, 2)} as const;
export const UNPACKED_SLUGS = ${JSON.stringify(unpacked)} as const;
export const REGISTRY_ITEMS: Record<string, {
  name: string;
  type: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  radixFiles: { path: string; content: string }[];
  baseFiles: { path: string; content: string }[];
}> = ${JSON.stringify(registryMap, null, 2)};
export const COMPONENT_DOCS: Record<string, string> = ${JSON.stringify(componentDocs, null, 2)};
export const GUIDE_DOCS: Record<string, string> = ${JSON.stringify(guideDocs, null, 2)};
`
fs.writeFileSync(path.join(GEN_DIR, "catalog-data.ts"), outTs, "utf8")

console.log(`site sync: ${unpacked.length} components unpacked, ${ Object.keys(registryMap).length } registry items indexed, ${Object.keys(componentDocs).length} component docs loaded.`)
if (skipped.length) console.log(`  specimen-mode (${skipped.length}): ${skipped.join(", ")}`)
