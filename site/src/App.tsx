import { TooltipProvider } from "@/components/ui/tooltip"
import { RouterProvider, useRouter } from "./docs/router"
import { SettingsProvider } from "./docs/settings"
import { DocsShell } from "./docs/Shell"
import { ShotsPage } from "./docs/ShotsPage"
import { BlocksPage } from "./docs/pages/BlocksPage"
import { ComponentDetailPage } from "./docs/pages/ComponentDetailPage"
import { ComponentsIndexPage } from "./docs/pages/ComponentsIndexPage"
import { FoundationsPage } from "./docs/pages/FoundationsPage"
import { GettingStartedPage } from "./docs/pages/GettingStartedPage"
import { HomePage } from "./docs/pages/HomePage"

function RouteOutlet() {
  const { segments } = useRouter()
  const [first, second] = segments

  if (!first) return <HomePage />
  if (first === "getting-started") return <GettingStartedPage />
  if (first === "blocks") return <BlocksPage activeSlug={second?.split("?")[0]} />
  if (first === "foundations") return <FoundationsPage topic={second} />
  if (first === "components") {
    if (second && !second.startsWith("?")) return <ComponentDetailPage slug={second.split("?")[0]} />
    return <ComponentsIndexPage />
  }
  return <HomePage />
}

export default function App() {
  return (
    <SettingsProvider>
      <RouterProvider>
        <TooltipProvider>
          <AppFrame />
        </TooltipProvider>
      </RouterProvider>
    </SettingsProvider>
  )
}

function AppFrame() {
  const { segments } = useRouter()
  if (segments[0] === "shots") {
    return <ShotsPage kind={segments[1]} />
  }
  return (
    <DocsShell>
      <RouteOutlet />
    </DocsShell>
  )
}
