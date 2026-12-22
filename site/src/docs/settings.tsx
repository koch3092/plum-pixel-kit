import * as React from "react"

export type PackageManager = "npm" | "pnpm" | "yarn" | "bun"
export type BaseKind = "base" | "radix"
export type PreviewViewport = "desktop" | "mobile" | "split"

export interface SiteSettings {
  pm: PackageManager
  base: BaseKind
  viewport: PreviewViewport
  setPm: (pm: PackageManager) => void
  setBase: (base: BaseKind) => void
  setViewport: (vp: PreviewViewport) => void
}

function readLocal<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(`plum-site:${key}`) as T | null
    return v && allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}

const SettingsContext = React.createContext<SiteSettings>({
  pm: "npm",
  base: "base",
  viewport: "desktop",
  setPm: () => {},
  setBase: () => {},
  setViewport: () => {},
})

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [pm, setPmState] = React.useState<PackageManager>(() =>
    readLocal("pm", ["npm", "pnpm", "yarn", "bun"] as const, "npm")
  )
  const [base, setBaseState] = React.useState<BaseKind>(() =>
    readLocal("base", ["base", "radix"] as const, "base")
  )
  const [viewport, setViewportState] = React.useState<PreviewViewport>(() =>
    readLocal("vp", ["desktop", "mobile", "split"] as const, "desktop")
  )

  const setPm = React.useCallback((v: PackageManager) => {
    setPmState(v)
    try { localStorage.setItem("plum-site:pm", v) } catch {}
  }, [])

  const setBase = React.useCallback((v: BaseKind) => {
    setBaseState(v)
    try { localStorage.setItem("plum-site:base", v) } catch {}
  }, [])

  const setViewport = React.useCallback((v: PreviewViewport) => {
    setViewportState(v)
    try { localStorage.setItem("plum-site:vp", v) } catch {}
  }, [])

  const value = React.useMemo(
    () => ({ pm, base, viewport, setPm, setBase, setViewport }),
    [pm, base, viewport, setPm, setBase, setViewport]
  )
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  return React.useContext(SettingsContext)
}

export function dlxPrefix(pm: PackageManager): string {
  switch (pm) {
    case "pnpm":
      return "pnpm dlx"
    case "yarn":
      return "yarn dlx"
    case "bun":
      return "bunx --bun"
    default:
      return "npx"
  }
}
