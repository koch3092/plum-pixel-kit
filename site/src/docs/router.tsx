import * as React from "react"

export interface RouteState {
  path: string
  segments: string[]
  navigate: (to: string) => void
}

function parseHash(): string {
  const raw = typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "/"
  if (!raw || raw === "") return "/"
  return raw.startsWith("/") ? raw : `/${raw}`
}

const RouterContext = React.createContext<RouteState>({
  path: "/",
  segments: [],
  navigate: () => {},
})

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = React.useState<string>(parseHash)

  React.useEffect(() => {
    const onHash = () => {
      setPath(parseHash())
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const navigate = React.useCallback((to: string) => {
    const clean = to.startsWith("/") ? to : `/${to}`
    window.location.hash = `#${clean}`
  }, [])

  const segments = React.useMemo(() => path.split("/").filter(Boolean), [path])

  const value = React.useMemo(() => ({ path, segments, navigate }), [path, segments, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return React.useContext(RouterContext)
}
