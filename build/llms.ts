// Generate llms.txt at the repo root (copied to site/public/llms.txt during site:sync)
// so AI coding assistants (Claude Code, Cursor, Antigravity, Windsurf) can consume the complete
// Plum Pixel token rules, dual-base CLI commands, 60 pixel icon names, and 87 registry items in one file.
import fs from "node:fs"
import path from "node:path"
import { LINE_ICONS, PIXEL_AVATARS, PIXEL_ICONS } from "../adapters/shadcn/components/plum/pixel-data"

const ROOT = path.resolve(__dirname, "..")
const plumConfig = JSON.parse(fs.readFileSync(path.join(ROOT, "plum.config.json"), "utf8"))
const tokens = JSON.parse(fs.readFileSync(path.join(ROOT, "tokens/tokens.json"), "utf8"))
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, "registry/registry.json"), "utf8"))

type RegItem = { name: string; type: string; title?: string; description?: string }
const items: RegItem[] = registry.items ?? []

const blocks = items.filter((i) => i.type === "registry:block")
const composites = items.filter((i) => i.type === "registry:component")
const uiItems = items.filter((i) => i.type === "registry:ui")

const basePreset = plumConfig.registryUrl.replace("{style}", "base-nova").replace("{name}", "init")
const radixPreset = plumConfig.registryUrl.replace("{style}", "radix-nova").replace("{name}", "init")

const lines: string[] = [
  "# Plum Pixel Design System & shadcn Registry",
  "",
  "> Warm cream-paper (#faf7f5 / #efeae6), 2px dark-plum ink outline (#291334), unblurred 2px/4px hard bottom-right pixel drop-shadows, and crisp 8x8 pixel icons for React 19 + Tailwind CSS v4 (compiled for both Base UI and Radix UI, plus an Ant Design 6 adapter).",
  "",
  "## Quick Start (shadcn CLI v4)",
  "",
  "### New Project (Base UI)",
  "```bash",
  `npx shadcn@latest create -n my-app -t vite -b base --preset ${basePreset}`,
  "cd my-app",
  "npx shadcn@latest add @plum/starter --overwrite",
  "```",
  "",
  "### New Project (Radix UI)",
  "```bash",
  `npx shadcn@latest create -n my-app -t vite -b radix --preset ${radixPreset}`,
  "cd my-app",
  "npx shadcn@latest add @plum/starter --overwrite",
  "```",
  "",
  "### Add Individual Components or Page Blocks",
  "```bash",
  "npx shadcn@latest add @plum/auth-card @plum/settings-page @plum/admin-shell @plum/admin-crud-page @plum/status-page @plum/app-shell",
  "npx shadcn@latest add @plum/number-stepper @plum/rating @plum/tag-input @plum/dropzone",
  "```",
  "",
  "## Core Authoring Rules (MUST FOLLOW)",
  "",
  "1. **Zero Hardcoded Colors & No Dark Mode**: Light theme only (never write `dark:` or hex colors). Always use semantic Tailwind classes (`bg-background`, `bg-card`, `bg-primary`, `bg-secondary`, `bg-muted`) or `--pp-*` CSS variables (`border-(--pp-neutral)`, `bg-(--pp-cream)`, `bg-(--pp-primary-soft)`, `text-(--pp-ink-muted)`, `text-(--pp-ink-subtle)`).",
  "2. **2px Ink Outline & Two Hard Shadows**:",
  "   - Elevated panels, modals, entry tiles, and hero buttons: `border-2 border-(--pp-neutral) shadow-(--pp-shadow-pixel)` (4px hard shadow).",
  "   - Boxed buttons, selected OptionCards, KPI StatCards, and toasts: `border-2 border-(--pp-neutral) shadow-(--pp-shadow-pixel-sm)` (2px hard shadow; boxed buttons sink 2px on `:active`).",
  "   - Flat inset notes (`Inset`, `StatTile`, table headers, `ghost`/`link` buttons): no ink border and no drop shadow.",
  "3. **One Primary Button Per Screen**: `Button` default is cyan (`pp-primary`). Use warm-grey `variant=\"secondary\"` for secondary actions, `variant=\"ink\"` for dark-plum contrast, `variant=\"cream\"` for ongoing-task actions, `variant=\"outline\"`, `variant=\"destructive\"`, or `variant=\"ghost\"`.",
  "4. **Device-Split Control Sizing & Layout**:",
  "   - Default `md` controls (`Button`, `Input`, `NativeSelect`, `Select`, `NumberStepper`) are automatically **40px on desktop** and **48px on portrait touch phones** via the `mobile:` variant.",
  "   - Use Tailwind `@container` queries (`@[28rem]:grid-cols-2 mobile:grid-cols-1`) for multi-column cards/forms and `useMobileLayout()` (`@/components/plum/use-mobile-layout`) for structural switches.",
  "5. **Icons & Avatars**:",
  "   - User-facing pages use 8x8 `PixelIcon` (`size` in multiples of 8: 8, 16, 24, 32) and 16x16 `PixelAvatar art=\"...\"`.",
  "   - Admin back-office pages use 24x24 `LineIcon` (or `lucide-react`) and square monogram `PixelAvatar name=\"...\"`. Do not mix `PixelIcon` into back-office tables.",
  "",
  `## Page Blocks & Shells (${blocks.length} items -> \`@/components/recipes/<name>\`)`,
  "",
  ...blocks.map((b) => `- **\`@plum/${b.name}\`** (\`@/components/recipes/${b.name}\`): ${b.description ?? ""}`),
  "",
  `## Plum Composite Components (${composites.length} items -> \`@/components/plum/<name>\`)`,
  "",
  ...composites.map((c) => `- **\`@plum/${c.name}\`** (\`@/components/plum/${c.name}\`): ${c.description ?? ""}`),
  "",
  `## Built-in 8x8 PixelIcon Names (${Object.keys(PIXEL_ICONS).length})`,
  "",
  Object.keys(PIXEL_ICONS).map((n) => `\`${n}\``).join(", "),
  "",
  `## Built-in 24x24 LineIcon Names (${Object.keys(LINE_ICONS).length})`,
  "",
  Object.keys(LINE_ICONS).map((n) => `\`${n}\``).join(", "),
  "",
  `## Built-in 16x16 PixelAvatar IDs (${PIXEL_AVATARS.length})`,
  "",
  PIXEL_AVATARS.map((a) => `\`${a.id}\` (${a.name})`).join(", "),
  "",
  `## Plum-Styled shadcn UI Primitives (${uiItems.length} items -> \`@/components/ui/<name>\`)`,
  "",
  uiItems.map((u) => `\`@plum/${u.name}\``).join(", "),
  "",
  `## Key Color Tokens (${tokens.color.tokens.length} total in \`tokens/tokens.json\`)`,
  "",
  ...tokens.color.tokens.slice(0, 24).map((t: { name: string; value: string; usage: string }) => `- \`--${t.name}\` (\`${t.value}\`): ${t.usage}`),
  "",
]

fs.writeFileSync(path.join(ROOT, "llms.txt"), lines.join("\n"), "utf8")
console.log(`llms.txt: ${items.length} registry items, ${Object.keys(PIXEL_ICONS).length} pixel icons → llms.txt`)
