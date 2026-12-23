import * as React from "react"

export interface RouteState {
  path: string
  pathname: string
  search: string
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
  pathname: "/",
  search: "",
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

  const qIdx = path.indexOf("?")
  const pathname = qIdx >= 0 ? path.slice(0, qIdx) : path
  const search = qIdx >= 0 ? path.slice(qIdx + 1) : ""

  const segments = React.useMemo(() => pathname.split("/").filter(Boolean), [pathname])

  const value = React.useMemo(
    () => ({ path, pathname, search, segments, navigate }),
    [path, pathname, search, segments, navigate]
  )
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return React.useContext(RouterContext)
}
