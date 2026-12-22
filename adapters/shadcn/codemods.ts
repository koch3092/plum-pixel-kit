// Plum Pixel — "modified primitives".
// A few looks live in a component's own class strings, after the cn-* hook, so a style can't
// reach them. These edits are applied to shadcn's source for BOTH bases before the style is
// compiled in. Every edit must match exactly once per base, or the build stops: when shadcn
// changes one of these lines, you'll know which edit to update.

export type Codemod = { file: string; why: string; find: string; replace: string; count?: number }

export const CODEMODS: Codemod[] = [
  {
    file: "ui/button.tsx",
    why: "Plum's extra button tones: 'cream' (points at something already in progress, 回到专注) and 'ink' (dark plum emphasis after secondary became warm grey).",
    find: `link: "cn-button-variant-link",`,
    replace: `link: "cn-button-variant-link",\n        cream: "cn-button-variant-cream",\n        ink: "cn-button-variant-ink",`,
  },
  {
    file: "ui/button.tsx",
    why: "Disabled buttons go flat grey instead of half-transparent (Plum keeps text readable and drops the ink outline).",
    find: "disabled:pointer-events-none disabled:opacity-50",
    replace:
      "disabled:pointer-events-none disabled:border-transparent disabled:bg-(--pp-neutral)/20 disabled:text-foreground/20 disabled:shadow-none",
  },
  {
    file: "ui/tabs.tsx",
    why: "The selected tab is filled with primary, not lifted onto the background colour.",
    find: "data-active:bg-background data-active:text-foreground",
    replace: "data-active:bg-primary data-active:text-primary-foreground",
  },
  {
    file: "ui/tabs.tsx",
    why: "Unselected tabs use Plum's faint ink (50%).",
    find: "whitespace-nowrap text-foreground/60",
    replace: "whitespace-nowrap text-foreground/50",
  },
  {
    file: "ui/tabs.tsx",
    why: "Keyboard focus is Plum's 2px solid ring with a 2px gap, not shadcn's 1px outline plus a 3px halo written into the trigger.",
    find: "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring",
    replace:
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-(--pp-neutral-focus)",
  },
  {
    file: "ui/toggle.tsx",
    why: "The toggle's own hover and 3px halo sit after the cn-toggle hook and beat Plum's hover (10% ink) and focus ring; drop them so the hook decides.",
    find: "outline-none hover:bg-muted focus-visible:ring-[3px] disabled:pointer-events-none",
    replace: "outline-none disabled:pointer-events-none",
  },
  {
    file: "ui/badge.tsx",
    why: "A badge rendered as a link gets Plum's 2px focus ring instead of shadcn's 3px halo.",
    find: "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    replace:
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-(--pp-neutral-focus)",
  },
  {
    file: "ui/tooltip.tsx",
    why: "Tooltip text is lilac on ink (neutral-content), like the rest of Plum's dark surfaces.",
    find: "bg-foreground text-background",
    replace: "bg-foreground text-(--pp-neutral-content)",
  },
  {
    file: "ui/sonner.tsx",
    why: "Toasts are white paper with a 2px ink outline, 12px corners and the small hard shadow.",
    find: `"--normal-bg": "var(--popover)",`,
    replace: `"--normal-bg": "var(--pp-white)",`,
  },
  {
    file: "ui/sonner.tsx",
    why: "(toast outline colour)",
    find: `"--normal-border": "var(--border)",`,
    replace: `"--normal-border": "var(--pp-neutral)",`,
  },
  {
    file: "ui/sonner.tsx",
    why: "(toast corners)",
    find: `"--border-radius": "var(--radius)",`,
    replace: `"--border-radius": "var(--pp-radius-xl)",`,
  },
  {
    file: "ui/sonner.tsx",
    why: "(toast outline width and shadow; sonner's own stylesheet sets them, so they need !)",
    find: `toast: "cn-toast",`,
    replace: `toast: "cn-toast border-2! shadow-(--pp-shadow-pixel-sm)! text-base!",`,
  },
  {
    file: "ui/pagination.tsx",
    why: "Page links are the 32px buttons Plum uses in lists (shadcn's default icon size is Plum's 48px page button).",
    find: `size = "icon",`,
    replace: `size = "icon-sm",`,
  },
  {
    file: "ui/pagination.tsx",
    why: "(previous / next links)",
    find: `size="default"`,
    replace: `size="sm"`,
    count: 2,
  },
  {
    file: "ui/alert-dialog.tsx",
    why: "Cancel is the quiet ghost button in Plum (取消), so the destructive or primary action is the only filled one.",
    find: `variant = "outline",`,
    replace: `variant = "ghost",`,
  },
  {
    file: "ui/badge.tsx",
    why: "Plum's status and category tones: ink (dark plum), info, success, warning, accent (amber, 演示), pink (roles, top rank) and count (dark-red number on red).",
    find: `link: "cn-badge-variant-link",`,
    replace: `link: "cn-badge-variant-link",
        ink: "cn-badge-variant-ink",
        info: "cn-badge-variant-info",
        success: "cn-badge-variant-success",
        warning: "cn-badge-variant-warning",
        accent: "cn-badge-variant-accent",
        pink: "cn-badge-variant-pink",
        count: "cn-badge-variant-count",`,
  },
]

export function applyCodemods(file: string, source: string, base: string) {
  let out = source
  for (const m of CODEMODS.filter((c) => c.file === file)) {
    const count = out.split(m.find).length - 1
    const want = m.count ?? 1
    if (count !== want) {
      throw new Error(`codemod for ${base}/${file} expected ${want} match(es), found ${count}: ${m.find}`)
    }
    out = out.split(m.find).join(m.replace)
  }
  return out
}
