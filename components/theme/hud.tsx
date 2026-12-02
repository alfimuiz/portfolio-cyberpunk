import * as React from "react"
import { cn } from "cn"

/**
 * HudLabel — uppercase mono marker (`label-md` from DESIGN.md).
 */
export function HudLabel({
  className,
  tone = "muted",
  ...props
}: React.ComponentProps<"span"> & { tone?: "muted" | "primary" | "accent" }) {
  return (
    <span
      className={cn(
        "hud-label inline-flex items-center gap-2",
        tone === "primary" && "text-primary",
        tone === "accent" && "text-accent",
        className
      )}
      {...props}
    />
  )
}

/**
 * NavLink — DESIGN.md `nav` item: HUD label with a cyan underline when active
 * and a 44px minimum touch target.
 */
export function NavLink({
  active = false,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & { active?: boolean }) {
  return (
    <a
      className={cn(
        "relative inline-flex min-h-11 items-center px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.24em] transition-colors",
        active
          ? "text-primary after:absolute after:inset-x-3 after:bottom-1 after:h-px after:bg-primary"
          : "text-foreground/80 hover:text-primary",
        className
      )}
      {...props}
    >
      {children}
    </a>
  )
}

/**
 * ScanlineOverlay — non-interactive CRT scanline film (`opacity <= 0.06`).
 */
export function ScanlineOverlay({ className }: { className?: string }) {
  return <div aria-hidden className={cn("scanlines-overlay", className)} />
}
