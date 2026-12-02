"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"
import { useSiteScroll } from "@/components/site-shell"
import { HudLabel } from "@/components/theme/hud"
import { SITE_CONTENT } from "@/content/site-content"

const COMPONENT_CREDITS = [
  {
    name: "Neon Katakana Preloader",
    author: "@kedhareswer",
    url: "https://21st.dev/@kedhareswer/components/neon-katakana-preloader",
  },
  {
    name: "Cybernetic Grid Shader",
    author: "@dhileepkumargm",
    url: "https://21st.dev/@dhileepkumargm/components/cybernetic-grid-shader",
  },
  {
    name: "shadcn/ui",
    author: "shadcn",
    url: "https://ui.shadcn.com",
  },
  {
    name: "Lucide Icons",
    author: "Lucide",
    url: "https://lucide.dev",
  },
] as const

export function Footer() {
  const { scrollToId } = useSiteScroll()
  const { identity, contact } = SITE_CONTENT

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <HudLabel tone="primary">
              {identity.nickname} · {identity.program} · {identity.university}
            </HudLabel>
            <p className="font-mono text-xs text-muted-foreground">
              Target hosting: {contact.hostingTarget} · Tema Cyberpunk (DESIGN.md)
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-sm border border-border bg-surface px-4 font-mono text-xs uppercase tracking-[0.22em] text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:self-auto"
          >
            <ArrowUp className="size-4" aria-hidden />
            <span>Kembali ke atas</span>
          </button>
        </div>

        <div className="border-t border-border pt-5">
          <p className="hud-label mb-3 text-muted-foreground">
            Kredit Komponen &amp; Pustaka
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
            {COMPONENT_CREDITS.map((credit) => (
              <li key={credit.name}>
                <a
                  href={credit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="text-foreground">{credit.name}</span>
                  <span>({credit.author})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
