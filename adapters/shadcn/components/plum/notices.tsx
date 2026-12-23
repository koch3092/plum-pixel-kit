"use client"

// Plum Pixel — things that float over a page or take the whole screen:
// ActionBar (phone), FloatingNotice, PopupCard, FullscreenNotice, LiveChip.
import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

/** Phone: the page's one action pinned just above the tab bar, with what's chosen so far beside it. */
export function ActionBar({
  action,
  standalone,
  className,
  children,
}: {
  /** The page's one action (a primary Button with className="shadow-pixel-sm"). */
  action: React.ReactNode
  /** No tab bar under it: sit at the very bottom. */
  standalone?: boolean
  className?: string
  /** What is chosen so far (已选：深度专注 · 50 分钟), one or two short lines. */
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="action-bar"
      className={cn(
        "fixed inset-x-0 z-10 border-t-2 border-(--pp-line) bg-card px-3 py-2",
        standalone ? "bottom-0" : "bottom-(--pp-tabbar-height)",
        className
      )}
    >
      <div className="mx-auto flex max-w-(--pp-mobile-content-max) items-center gap-3">
        <div className="min-w-0 flex-1 text-sm leading-snug">{children}</div>
        {action}
      </div>
    </div>
  )
}

/** A cream bar over the page: something is going on that you may want to return to. */
export function FloatingNotice({
  action,
  onClose,
  docked,
  className,
  children,
}: {
  /** The way back (a primary sm Button). */
  action?: React.ReactNode
  /** ✕ hides only this reminder; what it points to stays reachable elsewhere. */
  onClose?: () => void
  /** Fixed: bottom centre on a computer, under the header on a phone. */
  docked?: boolean
  className?: string
  children: React.ReactNode
}) {
  const bar = (
    <div
      data-slot="floating-notice"
      className={cn(
        "flex w-full max-w-full animate-pp-pop-in items-center gap-3 rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-(--pp-cream) py-2 pr-2 pl-4 shadow-(--pp-shadow-pixel) [&>[data-slot=button]]:shrink-0 mobile:gap-2 mobile:pl-3 mobile:text-sm",
        docked && "mobile:mx-auto mobile:max-w-(--pp-mobile-content-max)",
        className
      )}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {action}
      {onClose && (
        <Button variant="ghost" size="icon-xs" onClick={onClose} aria-label="收起">
          <XIcon />
        </Button>
      )}
    </div>
  )
  if (!docked) return bar
  return (
    <div className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2 mobile:top-14 mobile:right-2 mobile:bottom-auto mobile:left-2 mobile:translate-x-0">
      {bar}
    </div>
  )
}

/** A timed prompt that drops in at the top (an invitation): picture, one line, countdown, two buttons. */
export function PopupCard({
  media,
  title,
  description,
  count,
  actions,
  progress,
  fixed,
  className,
}: {
  media?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** A big number on the right: seconds left. */
  count?: React.ReactNode
  actions?: React.ReactNode
  /** A thin countdown bar under the actions (value / max). */
  progress?: { value: number; max: number }
  /** Fixed at the top centre of the window. */
  fixed?: boolean
  className?: string
}) {
  return (
    <div
      role="alertdialog"
      aria-live="assertive"
      data-slot="popup-card"
      className={cn(
        "w-105 max-w-full animate-pp-pop-in rounded-(--pp-radius-2xl) border-2 border-(--pp-neutral) bg-card p-4 shadow-(--pp-shadow-pixel) mobile:p-3",
        fixed && "fixed top-6 left-1/2 z-40 max-w-[calc(100vw-16px)] -translate-x-1/2 mobile:top-2 mobile:right-2 mobile:left-2 mobile:mx-auto mobile:w-auto mobile:max-w-md mobile:translate-x-0",
        className
      )}
    >
      <div className="flex items-center gap-3 mobile:gap-2.5">
        {media && <div className="shrink-0">{media}</div>}
        <div className="min-w-0 flex-1">
          <div className="truncate font-bold">{title}</div>
          {description && <div className="truncate text-sm text-muted-foreground">{description}</div>}
        </div>
        {count !== undefined && <span className="pp-countdown shrink-0 mobile:text-2xl">{count}</span>}
      </div>
      {actions && <div className="mt-3 flex flex-wrap justify-end gap-2">{actions}</div>}
      {progress && (
        <Progress
          value={(progress.value / progress.max) * 100}
          className="mt-3 *:data-[slot=progress-track]:h-1.5 **:data-[slot=progress-indicator]:bg-(--pp-warning) [&[data-slot=progress]]:h-1.5"
        />
      )}
    </div>
  )
}

/** The whole screen for one message: turn the phone, open in a browser, use a computer. */
export function FullscreenNotice({
  wordmark,
  illustration,
  title,
  code,
  action,
  className,
  children,
}: {
  /** The product's name above the card, wide-tracked. */
  wordmark?: React.ReactNode
  /** "rotate" draws a phone that turns upright; or your own drawing. */
  illustration?: "rotate" | React.ReactNode
  title: React.ReactNode
  /** A link or code to copy, in a mono box. */
  code?: React.ReactNode
  /** One full-width primary Button. */
  action?: React.ReactNode
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div data-slot="fullscreen-notice" className={cn("flex min-h-full flex-col items-center justify-center gap-5 bg-background p-6 text-center", className)}>
      {wordmark && <div className="text-3xl leading-9 font-black tracking-widest">{wordmark}</div>}
      {illustration === "rotate" ? (
        <div
          aria-hidden="true"
          className="relative h-24 w-14 animate-pp-rotate rounded-(--pp-radius-2xl) border-4 border-(--pp-neutral) bg-card shadow-(--pp-shadow-pixel) after:absolute after:top-1.5 after:left-1/2 after:h-1.5 after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-(--pp-neutral) motion-reduce:animate-none"
        />
      ) : (
        illustration
      )}
      <div className="w-full max-w-sm rounded-(--pp-radius-3xl) border-2 border-(--pp-neutral) bg-card p-6 shadow-(--pp-shadow-pixel) *:data-[slot=button]:mt-4 *:data-[slot=button]:w-full">
        <div className="pp-dialog-title">{title}</div>
        {children && <p className="mt-2 text-sm text-muted-foreground">{children}</p>}
        {code && (
          <div className="mt-4 rounded-(--pp-radius-xl) bg-muted p-3 text-left font-mono text-xs break-all">{code}</div>
        )}
        {action}
      </div>
    </div>
  )
}

/** Something running elsewhere that wants you back: cream pill, pulsing green dot. Lives in the top bar. */
export function LiveChip({
  urgent,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  /** Red text: the last seconds of a countdown. */
  urgent?: boolean
}) {
  return (
    <button
      type="button"
      data-slot="live-chip"
      className={cn(
        "inline-flex h-(--pp-control-sm) flex-none cursor-pointer items-center gap-1.5 rounded-(--pp-radius-btn) border-2 border-(--pp-neutral) bg-(--pp-cream) px-2 text-sm leading-none font-bold whitespace-nowrap transition-colors hover:bg-(--pp-cream-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pp-neutral-focus)",
        urgent && "text-(--pp-error-text)",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="relative flex size-2 flex-none">
        <span className="absolute inset-0 animate-ping rounded-full bg-(--pp-success) opacity-75 motion-reduce:animate-none" />
        <span className="absolute inset-0 rounded-full bg-(--pp-success)" />
      </span>
      {children}
    </button>
  )
}
