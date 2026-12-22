"use client"

// Plum Pixel — the one layout switch: a touch screen held upright (phones 360–440px, upright iPads 744–1032px),
// or a narrow portrait window (<640px). Split-screen desktop browser windows (640–1100px with a mouse) keep the
// computer layout. CSS uses the same switch as the `mobile:` variant.
import * as React from "react"

import { cn } from "@/lib/utils"

export const MOBILE_QUERY =
  "(orientation: portrait) and (max-width: 1100px) and (pointer: coarse), (orientation: portrait) and (max-width: 639px)"

const ForcedLayout = React.createContext<"mobile" | "desktop" | null>(null)

function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {}
  const mq = window.matchMedia(MOBILE_QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

/** True when the phone layout applies: the media query, or a LayoutScope / DeviceFrame around. */
export function useMobileLayout(): boolean {
  const forced = React.useContext(ForcedLayout)
  const matches = React.useSyncExternalStore(
    subscribe,
    () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(MOBILE_QUERY).matches,
    () => false
  )
  return forced ? forced === "mobile" : matches
}

/**
 * Forces the phone (or computer) layout for everything inside, whatever the window is: previews,
 * docs, design reviews. Adds `pp-mobile` or `pp-desktop`, which the CSS `mobile:` variant also keys on.
 */
export function LayoutScope({
  layout,
  className,
  children,
}: {
  layout: "mobile" | "desktop"
  className?: string
  children?: React.ReactNode
}) {
  return (
    <ForcedLayout.Provider value={layout}>
      <div className={cn(layout === "mobile" ? "pp-mobile" : "pp-desktop", className)}>{children}</div>
    </ForcedLayout.Provider>
  )
}

/** A phone-sized frame that shows the phone layout on a computer. Fixed bars stay inside it. */
export function DeviceFrame({
  width = 402,
  height = 714,
  className,
  children,
}: {
  width?: number
  height?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <LayoutScope layout="mobile">
      <div
        data-slot="device-frame"
        className={cn(
          "relative translate-z-0 overflow-hidden rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-background shadow-(--pp-shadow-pixel) *:data-[slot=mobile-shell]:min-h-full",
          className
        )}
        style={{ width, height }}
      >
        {children}
      </div>
    </LayoutScope>
  )
}
