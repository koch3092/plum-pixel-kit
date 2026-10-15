// Plum Pixel — portraits: a person's pixel art, an AI's animated sprite, or an initial.
// For photos use shadcn's Avatar (it has the same ink-outlined tile under the Plum style).
import * as React from "react"

import { cn } from "@/lib/utils"
import { PixelArt } from "@/components/plum/pixel-icon"
import type { PixelArtData } from "@/components/plum/pixel-data"

const TILE = "flex flex-none items-center justify-center overflow-hidden border-2 border-(--pp-neutral)"

export function PixelAvatar({
  art,
  sprite,
  spriteFrame = 24,
  spriteFrames = 24,
  name,
  tone = "primary",
  size = 48,
  ring,
  className,
}: {
  /** A person: one of PIXEL_AVATARS by id, or your own 16×16 art. */
  art?: PixelArtData | string
  /** An AI or a character: a horizontal sprite sheet of square frames (the first 4 play as idle). */
  sprite?: string
  spriteFrame?: number
  spriteFrames?: number
  /** No picture: the first character of `name` on a colour (admin lists). */
  name?: string
  tone?: "primary" | "secondary" | "accent"
  size?: number
  /** A ring (CSS colour) that marks "it's you" or whose turn it is. */
  ring?: string
  className?: string
}) {
  const style: React.CSSProperties = { width: size, height: size }
  const ringClass = ring ? "outline-2 outline-offset-2 outline-solid outline-(--pp-ring)" : undefined
  if (ring) (style as Record<string, string | number>)["--pp-ring"] = ring
  if (sprite) {
    const k = Math.max(1, Math.floor((size - 4) / spriteFrame)) // integer scale keeps pixels crisp
    const f = spriteFrame * k
    return (
      <div data-slot="pixel-avatar" className={cn(TILE, "rounded-(--pp-radius-xl) bg-(--pp-avatar-ai-bg)", ringClass, className)} style={style}>
        <div
          className="animate-pp-sprite bg-no-repeat [image-rendering:pixelated] motion-reduce:animate-none"
          style={
            {
              width: f,
              height: f,
              backgroundImage: `url(${sprite})`,
              backgroundSize: `${spriteFrame * spriteFrames * k}px ${f}px`,
              "--pp-frame-w": `${f}px`,
            } as React.CSSProperties
          }
        />
      </div>
    )
  }
  if (!art && name) {
    return (
      <span
        data-slot="pixel-avatar"
        aria-hidden="true"
        className={cn(TILE, "font-bold text-foreground shadow-(--pp-shadow-pixel-sm)", ringClass, className)}
        style={{ ...style, background: `var(--pp-${tone})`, fontSize: Math.round(size * 0.43) }}
      >
        {[...name][0]?.toUpperCase()}
      </span>
    )
  }
  return (
    <div data-slot="pixel-avatar" className={cn(TILE, "rounded-(--pp-radius-xl) bg-(--pp-avatar-bg)", ringClass, className)} style={style}>
      <PixelArt art={art ?? "cat"} size={Math.round(size * 0.8)} />
    </div>
  )
}

/** Overlapping portraits (-12px), e.g. three AI faces on an entry tile. */
export function AvatarStack({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("flex *:not-first:-ml-3", className)}>{children}</div>
}
