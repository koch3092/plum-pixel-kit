// Plum Pixel — the shadcn theme, generated from tokens.json.
// Writes two things from one description:
//   out/theme/plum-theme.css   — for local builds (preview bundle, verify app)
//   out/theme/theme.item.json  — the shadcn registry item (`npx shadcn add @plum/theme`)
import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(__dirname, "..")
const tokens = JSON.parse(fs.readFileSync(path.join(ROOT, "tokens/tokens.json"), "utf8"))
const tokensCss = fs.readFileSync(path.join(ROOT, "tokens/tokens.css"), "utf8")

// 1. Every --pp-* token (plus the two font families) as declared in tokens.css.
const ppVars: Record<string, string> = {}
for (const m of tokensCss.matchAll(/(--(?:pp|font-pp)-[\w\\.-]+):\s*([^;]+);/g)) ppVars[m[1]] = m[2].trim()

// 2. shadcn's semantic variables, pointed at Plum tokens.
const mix = (name: string, pct: number) => `color-mix(in srgb, var(--pp-${name}) ${pct}%, transparent)`
export const SHADCN_VARS: Record<string, string> = {
  "--radius": "var(--pp-radius-lg)",
  "--background": "var(--pp-base-200)",
  "--foreground": "var(--pp-base-content)",
  "--card": "var(--pp-base-100)",
  "--card-foreground": "var(--pp-base-content)",
  "--popover": "var(--pp-base-100)",
  "--popover-foreground": "var(--pp-base-content)",
  "--primary": "var(--pp-primary)",
  "--primary-foreground": "var(--pp-primary-content)",
  "--secondary": "var(--pp-neutral)",
  "--secondary-foreground": "var(--pp-neutral-content)",
  "--muted": "var(--pp-base-200)",
  "--muted-foreground": "var(--pp-ink-muted)",
  "--accent": "var(--pp-base-200)",
  "--accent-foreground": "var(--pp-base-content)",
  "--destructive": "var(--pp-error)",
  "--destructive-foreground": "var(--pp-error-content)",
  "--border": "var(--pp-base-300)",
  "--input": mix("base-content", 20),
  "--ring": "var(--pp-neutral-focus)",
  "--chart-1": "var(--pp-primary)",
  "--chart-2": "var(--pp-secondary)",
  "--chart-3": "var(--pp-accent)",
  "--chart-4": "var(--pp-chart-teal)",
  "--chart-5": "var(--pp-tag-purple)",
  "--sidebar": "var(--pp-neutral)",
  "--sidebar-foreground": "var(--pp-neutral-content)",
  "--sidebar-primary": "var(--pp-primary)",
  "--sidebar-primary-foreground": "var(--pp-primary-content)",
  "--sidebar-accent": "var(--pp-neutral-focus)",
  "--sidebar-accent-foreground": "var(--pp-neutral-content)",
  "--sidebar-border": mix("white", 10),
  "--sidebar-ring": "var(--pp-primary)",
}

// Plum is light-only for now. shadcn's templates switch `.dark` on from the system setting (and the "d" key),
// and `shadcn create` writes a neutral dark palette under `.dark`; point it at the same Plum values so a
// dark-mode computer still sees Plum instead of a half-dark mix.
export const DARK_VARS: Record<string, string> = Object.fromEntries(Object.entries(SHADCN_VARS).filter(([k]) => k !== "--radius"))

// 3. Extra Tailwind theme entries: Plum's fonts, radii, shadows and a few colours as utilities.
export const THEME_EXTRAS: Record<string, string> = {
  "--font-sans": "var(--font-pp-sans)",
  "--font-heading": "var(--font-pp-sans)",
  "--font-mono": "var(--font-pp-mono)",
  "--radius-sm": "var(--pp-radius-sm)",
  "--radius-md": "calc(var(--pp-radius-lg) * 0.75)",
  "--radius-lg": "var(--pp-radius-lg)",
  "--radius-xl": "var(--pp-radius-xl)",
  "--radius-2xl": "var(--pp-radius-2xl)",
  "--radius-3xl": "var(--pp-radius-3xl)",
  "--radius-4xl": "var(--pp-radius-btn)",
  "--radius-pill": "var(--pp-radius-btn)",
  "--shadow-pixel": "var(--pp-shadow-pixel)",
  "--shadow-pixel-sm": "var(--pp-shadow-pixel-sm)",
  "--color-ink": "var(--pp-neutral)",
  "--color-ink-foreground": "var(--pp-neutral-content)",
  "--color-paper": "var(--pp-base-100)",
  "--color-cream": "var(--pp-cream)",
  "--color-primary-soft": "var(--pp-primary-soft)",
  "--animate-pp-pop-in": "pp-pop-in var(--pp-duration-pop) ease-out",
  "--animate-pp-pin": "pp-pin-pulse 2.4s ease-in-out infinite",
  "--animate-pp-sprite": "pp-sprite-idle 0.7s steps(4) infinite",
  "--animate-pp-rotate": "pp-rotate-hint 2.6s ease-in-out infinite",
}

// Plum's motion: a soft pop for things that appear, the pulsing note pin, sprite idles, "turn the phone".
export const KEYFRAMES: Record<string, Record<string, Record<string, string>>> = {
  "pp-pop-in": { from: { opacity: "0", transform: "translateY(6px) scale(0.98)" }, to: { opacity: "1", transform: "none" } },
  "pp-pin-pulse": { "0%, 100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.12)" } },
  "pp-sprite-idle": { from: { "background-position": "0 0" }, to: { "background-position": "calc(var(--pp-frame-w) * -4) 0" } },
  "pp-rotate-hint": { "0%, 20%": { transform: "rotate(-90deg)" }, "55%, 80%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(-90deg)" } },
}

// shadcn's own @theme mappings (what `shadcn init` writes); only needed for local builds.
const SHADCN_THEME_MAP = [
  "background", "foreground", "card", "card-foreground", "popover", "popover-foreground", "primary",
  "primary-foreground", "secondary", "secondary-foreground", "muted", "muted-foreground", "accent",
  "accent-foreground", "destructive", "border", "input", "ring", "chart-1", "chart-2", "chart-3", "chart-4",
  "chart-5", "sidebar", "sidebar-foreground", "sidebar-primary", "sidebar-primary-foreground", "sidebar-accent",
  "sidebar-accent-foreground", "sidebar-border", "sidebar-ring",
]

// 4. Type styles from tokens.json as utilities: className="pp-stat", "pp-body-sm", …
const typeUtilities: Record<string, Record<string, string>> = {}
for (const g of tokens.type.groups) {
  for (const s of g.styles) {
    typeUtilities[s.name] = {
      "font-family": `var(--font-${g.family})`,
      "font-size": s.fontSize,
      "line-height": String(s.lineHeight),
      "font-weight": String(s.fontWeight),
    }
  }
}

const MOBILE =
  "(orientation: portrait) and (max-width: 1100px) and (pointer: coarse), (orientation: portrait) and (max-width: 639px)"
const MOBILE_NOT_DESKTOP = "&:where(:not(.pp-desktop, .pp-desktop *))"
const MOBILE_FORCED = "&:where(.pp-mobile, .pp-mobile *):where(:not(.pp-mobile .pp-desktop, .pp-mobile .pp-desktop *))"
const BASE_LAYER = {
  body: { "@apply bg-background text-foreground font-sans": {}, "-webkit-tap-highlight-color": "transparent", "touch-action": "manipulation" },
  ".cn-font-heading": { "@apply font-heading": {} },
}

// ---- local CSS -------------------------------------------------------------------------
function block(selector: string, decls: Record<string, string>, indent = "") {
  return `${indent}${selector} {\n${Object.entries(decls).map(([k, v]) => `${indent}  ${k}: ${v};`).join("\n")}\n${indent}}\n`
}
function themeInlineVars(): Record<string, string> {
  return {
    ...Object.fromEntries(SHADCN_THEME_MAP.map((n) => [`--color-${n}`, `var(--${n})`])),
    ...THEME_EXTRAS,
  }
}
const themeInline = themeInlineVars()
const keyframesCss = Object.entries(KEYFRAMES)
  .map(([n, steps]) => `  @keyframes ${n} {\n${Object.entries(steps).map(([k, d]) => `    ${k} { ${Object.entries(d).map(([p, v]) => `${p}: ${v};`).join(" ")} }`).join("\n")}\n  }\n`)
  .join("")
const css =
  `/* Plum Pixel — shadcn theme (generated by build/theme.ts from tokens.json; do not edit by hand). */\n\n` +
  `@custom-variant dark (&:is(.dark *));\n` +
  `/* Phone held upright — Plum's one layout switch. .pp-mobile / .pp-desktop force either layout (device frames, previews). */\n` +
  `@custom-variant mobile {\n  @media ${MOBILE} {\n    ${MOBILE_NOT_DESKTOP} {\n      @slot;\n    }\n  }\n  ${MOBILE_FORCED} {\n    @slot;\n  }\n}\n\n` +
  block("@theme inline", themeInline).replace(/\}\n$/, keyframesCss + "}\n") +
  "\n" +
  block(":root", { ...ppVars, ...SHADCN_VARS }) +
  "\n" +
  block(".dark", DARK_VARS) +
  `\n@layer base {\n  * {\n    @apply border-border outline-ring/50;\n  }\n  body {\n    @apply bg-background text-foreground font-sans;\n    -webkit-tap-highlight-color: transparent;\n    touch-action: manipulation;\n  }\n  .cn-font-heading {\n    @apply font-heading;\n  }\n}\n\n` +
  Object.entries(typeUtilities).map(([n, d]) => block(`@utility ${n}`, d)).join("\n")

// ---- registry item ---------------------------------------------------------------------
const item = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "theme",
  type: "registry:theme",
  title: "Plum Pixel theme",
  description:
    "Plum Pixel tokens (--pp-*), shadcn's colour variables pointed at them, the mobile: variant (phone held upright), Plum radii/shadows as utilities and the type styles (pp-stat, pp-body-sm …).",
  // `shadcn add` only adds @theme keys that are missing; it never changes one a project already has
  // (shadcn create writes --font-sans: Geist and --radius-sm: calc(...)). New projects therefore start from
  // the `init` preset below; this item is for adding Plum's colours to a project that already exists.
  cssVars: {
    theme: Object.fromEntries(Object.entries(themeInlineVars()).map(([k, v]) => [k.replace(/^--/, ""), v])),
  },
  css: {
    ":root": { ...ppVars, ...SHADCN_VARS },
    ".dark": DARK_VARS,
    "@custom-variant mobile": {
      [`@media ${MOBILE}`]: { [MOBILE_NOT_DESKTOP]: { "@slot": {} } },
      [MOBILE_FORCED]: { "@slot": {} },
    },
    "@layer base": BASE_LAYER,
    ...Object.fromEntries(Object.entries(typeUtilities).map(([n, d]) => [`@utility ${n}`, d])),
    ...Object.fromEntries(Object.entries(KEYFRAMES).map(([n, steps]) => [`@keyframes ${n}`, steps])),
  },
}

// ---- init preset (registry:base) ------------------------------------------------------
// `npx shadcn create -n my-app -t vite -b base --preset <registry>/base-nova/init.json` writes components.json
// (style, the @plum registry) and an index.css that is Plum from the first line: no Geist, Plum radii,
// shadcn colours pointed at --pp-*. Colours go through `css` and the --color-* mappings through
// cssVars.theme, because cssVars.light/dark with var() values make the CLI write self-referencing
// @theme entries and skip the --color-* ones.
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, "plum.config.json"), "utf8"))
const REGISTRY_URL: string = process.env.PLUM_REGISTRY_URL ?? CONFIG.registryUrl
const BASE_DEPS: Record<string, string> = { base: "@base-ui/react", radix: "radix-ui" }
function initItem(base: "base" | "radix") {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "init",
    type: "registry:base",
    extends: "none",
    title: `Plum Pixel preset (${base === "base" ? "Base UI" : "Radix"})`,
    description: `Start a new project already themed as Plum Pixel: npx shadcn create -n my-app -t vite -b ${base} --preset <this file's URL>`,
    config: {
      style: `${base}-nova`,
      tailwind: { baseColor: "neutral" },
      iconLibrary: "lucide",
      rtl: false,
      menuColor: "default",
      menuAccent: "subtle",
      registries: { "@plum": REGISTRY_URL },
    },
    dependencies: ["shadcn@latest", "class-variance-authority", "cn", "tw-animate-css", BASE_DEPS[base], "lucide-react"],
    registryDependencies: ["utils"],
    cssVars: { theme: themeInlineVars() },
    css: {
      '@import "tw-animate-css"': {},
      '@import "shadcn/tailwind.css"': {},
      ...item.css,
      "@layer base": { "*": { "@apply border-border outline-ring/50": {} }, ...BASE_LAYER },
    },
  }
}

const outDir = path.join(ROOT, "out/theme")
fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, "plum-theme.css"), css)
// The design-system page writes its own tokens.css from tokens.json; this copy leaves the --pp-* values to it.
const ppBlock = block(":root", { ...ppVars, ...SHADCN_VARS })
fs.writeFileSync(path.join(outDir, "plum-theme.no-tokens.css"), css.replace(ppBlock, block(":root", SHADCN_VARS)))
fs.writeFileSync(path.join(outDir, "theme.item.json"), JSON.stringify(item, null, 2))
fs.copyFileSync(path.join(outDir, "plum-theme.css"), path.join(ROOT, "adapters/shadcn/theme.css"))
for (const b of ["base", "radix"] as const) fs.writeFileSync(path.join(outDir, `init.${b}.json`), JSON.stringify(initItem(b), null, 2))
console.log(`theme: ${Object.keys(ppVars).length} tokens, ${Object.keys(SHADCN_VARS).length} shadcn vars, ${Object.keys(typeUtilities).length} type utilities`)
