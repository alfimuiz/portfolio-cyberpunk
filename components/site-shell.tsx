"use client"

import * as React from "react"
import NeonKatakanaPreloader from "@/components/ui/neon-katakana-preloader"
import { SITE_CONTENT } from "@/content/site-content"
import { FONT_STACKS, THEME } from "@/lib/theme"

interface ScrollContextValue {
  /** Scroll container inside the preloader (`.nkp-dest`). */
  container: HTMLElement | null
  /** Scroll progress 0..1 inside `.nkp-dest`. */
  progress: number
  /** Active section id tracked from `.nkp-dest` scroll position. */
  activeId: string
  /** Smoothly scroll an anchor inside `.nkp-dest` via `scrollIntoView`. */
  scrollToId: (id: string) => void
  /** True after the preloader gate has finished opening. */
  ready: boolean
}

const ScrollContext = React.createContext<ScrollContextValue>({
  container: null,
  progress: 0,
  activeId: SITE_CONTENT.nav[0]?.id ?? "hero",
  scrollToId: () => {},
  ready: false,
})

export function useSiteScroll() {
  return React.useContext(ScrollContext)
}

/**
 * Wraps the entire single-page site in NeonKatakanaPreloader (`loop={false}`,
 * `height="100svh"`). Because the page scrolls inside `.nkp-dest` rather than
 * `window`, all scroll listeners, scroll-spy, progress tracking, and anchor
 * navigation bind to `.nkp-dest`.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const shellRef = React.useRef<HTMLDivElement>(null)
  const [container, setContainer] = React.useState<HTMLElement | null>(null)
  const [progress, setProgress] = React.useState(0)
  const [activeId, setActiveId] = React.useState<string>(
    SITE_CONTENT.nav[0]?.id ?? "hero"
  )
  const [ready, setReady] = React.useState(false)

  // Responsive density (~0.6 on narrow viewports) and pointer:fine interactivity.
  // Default values match SSR so hydration stays deterministic.
  const [density, setDensity] = React.useState(1)
  const [interactive, setInteractive] = React.useState(false)

  React.useEffect(() => {
    const syncViewport = () => {
      setDensity(window.innerWidth < 768 ? 0.6 : 1)
    }
    const fineMq = window.matchMedia("(pointer: fine)")
    const syncPointer = () => setInteractive(fineMq.matches)

    syncViewport()
    syncPointer()

    window.addEventListener("resize", syncViewport)
    fineMq.addEventListener("change", syncPointer)
    return () => {
      window.removeEventListener("resize", syncViewport)
      fineMq.removeEventListener("change", syncPointer)
    }
  }, [])

  // Bind to `.nkp-dest` once mounted.
  React.useEffect(() => {
    const el = shellRef.current?.querySelector<HTMLElement>(".nkp-dest") ?? null
    setContainer(el)
    if (!el) return

    const navIds = SITE_CONTENT.nav.map((item) => item.id)

    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0)

      // Scroll-spy: pick the last section whose top is near/above the upper third.
      const triggerY = el.getBoundingClientRect().top + el.clientHeight * 0.32
      let current = navIds[0] ?? "hero"
      for (const id of navIds) {
        const target = el.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
        if (target && target.getBoundingClientRect().top <= triggerY) {
          current = id
        }
      }
      setActiveId(current)
    }

    onScroll()
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToId = React.useCallback(
    (id: string) => {
      const scope = container ?? shellRef.current
      const target = scope?.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
      target?.scrollIntoView({ behavior: "smooth", block: "start" })
    },
    [container]
  )

  return (
    <div ref={shellRef} className="w-full">
      <ScrollContext.Provider
        value={{ container, progress, activeId, scrollToId, ready }}
      >
        <NeonKatakanaPreloader
          loop={false}
          height="100svh"
          word={SITE_CONTENT.preloader.word}
          label={SITE_CONTENT.preloader.label}
          caption={SITE_CONTENT.preloader.caption}
          kicker={SITE_CONTENT.preloader.kicker}
          density={density}
          interactive={interactive}
          fontFamily={FONT_STACKS.jp}
          palette={{
            background: THEME.background,
            glow: THEME.primary,
            core: THEME.foreground,
            accent: THEME.accent,
            haze: THEME.haze,
          }}
          onComplete={() => setReady(true)}
        >
          {children}
        </NeonKatakanaPreloader>
      </ScrollContext.Provider>
    </div>
  )
}
