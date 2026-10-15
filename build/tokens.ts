// Plum Pixel — tokens.json → tokens.css, the same way the Design System page compiles it.
// Every value in Plum lives in tokens.json; edit it there and run `npm run build`.
import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(__dirname, "..")
const t = JSON.parse(fs.readFileSync(path.join(ROOT, "tokens/tokens.json"), "utf8"))
const first: string = t.color.themes[0].id
const value = (x: any): string => {
  if (x && typeof x === "object") x = x[first]
  const m = /^\{(.+)\}$/.exec(x)
  return m ? `var(--${m[1]})` : x
}
const esc = (n: string) => n.replace(/\./g, "\\.")
const L: string[] = [`:root, [data-theme="${first}"] {`]
for (const c of t.color.tokens) L.push(`  --${esc(c.name)}: ${value(c.value)};`)
for (const c of t.shadow?.tokens ?? []) L.push(`  --${esc(c.name)}: ${value(c.value)};`)
L.push("}", ":root {")
const SKIP = new Set(["name", "version", "color", "type", "spacing", "radius", "shadow", "meta"])
for (const fam of ["spacing", "radius", ...Object.keys(t).filter((k) => !SKIP.has(k))])
  for (const c of t[fam]?.tokens ?? []) L.push(`  --${esc(c.name)}: ${c.value};`)
for (const [k, s] of Object.entries(t.type.families)) L.push(`  --font-${k}: ${s};`)
L.push("}")
for (const g of t.type.groups)
  for (const s of g.styles)
    L.push(`.${s.name} { font-family: var(--font-${s.family ?? g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight}; }`)
fs.writeFileSync(path.join(ROOT, "tokens/tokens.css"), L.join("\n") + "\n")
console.log(`tokens: ${t.color.tokens.length} colors → tokens/tokens.css`)
