"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"
import { useSiteScroll } from "@/components/site-shell"
import { HudLabel, NavLink } from "@/components/theme/hud"
import { SITE_CONTENT } from "@/content/site-content"

/**
 * Sticky HUD navigation bar inside `.nkp-dest`.
 * Includes scroll progress bar, active section spy, and accessible mobile menu
 * with >=44px touch targets.
 */
export function Navbar() {
  const { progress, activeId, scrollToId } = useSiteScroll()
  const [open, setOpen] = React.useState(false)

  const handleSelect = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-sm">
      <div
        aria-hidden
        className="h-0.5 bg-primary transition-[width] duration-75"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2">
        <a
          href="#hero"
          onClick={(e) => handleSelect(e, "hero")}
          className="inline-flex min-h-11 items-center gap-3 rounded-sm px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="font-jp text-sm font-bold text-primary glow-primary">
            {SITE_CONTENT.preloader.word}
          </span>
          <HudLabel tone="muted" className="hidden sm:inline-flex">
            {SITE_CONTENT.identity.nickname.toLowerCase()} {"//"}{" "}
            {String(Math.round(progress * 100)).padStart(2, "0")}%
          </HudLabel>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {SITE_CONTENT.nav.map((item) => (
            <NavLink
              key={item.id}
              href={`#${item.id}`}
              active={activeId === item.id}
              onClick={(e) => handleSelect(e, item.id)}
            >
              <span className="text-accent/80">{item.code}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button (>= 44px touch target) */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border bg-surface text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="border-t border-border bg-background/95 px-6 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {SITE_CONTENT.nav.map((item) => (
              <li key={item.id}>
                <NavLink
                  href={`#${item.id}`}
                  active={activeId === item.id}
                  onClick={(e) => handleSelect(e, item.id)}
                  className="w-full justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-accent">{item.code}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
