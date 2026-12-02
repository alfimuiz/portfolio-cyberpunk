"use client"

import { SiteShell, useSiteScroll } from "@/components/site-shell"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag } from "@/components/ui/tag"
import { HudLabel, NavLink, ScanlineOverlay } from "@/components/theme/hud"
import { SITE_CONTENT } from "@/content/site-content"

function ShellHarnessInner() {
  const { progress, activeId, scrollToId, ready } = useSiteScroll()

  return (
    <div className="relative min-h-full">
      {/* Sticky header inside `.nkp-dest` — tested in Fase 3 */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-xs">
        <div
          aria-hidden
          className="h-0.5 bg-primary transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2">
          <HudLabel tone="primary">
            {ready ? "gate: open" : "gate: active"} · {Math.round(progress * 100)}%
          </HudLabel>
          <nav aria-label="Navigasi uji" className="flex flex-wrap gap-1">
            {SITE_CONTENT.nav.map((item) => (
              <NavLink
                key={item.id}
                href={`#${item.id}`}
                active={activeId === item.id}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(item.id)
                }}
              >
                {item.code} {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-6xl space-y-24 px-6 py-16">
        <ScanlineOverlay />

        <section id="hero" className="min-h-[60svh] space-y-6 scroll-mt-20">
          <HudLabel tone="accent">01 {"//"} Beranda</HudLabel>
          <h1 className="font-heading text-[clamp(2rem,7vw,3.5rem)] font-bold leading-[1.05] tracking-[0.02em] glow-primary">
            {SITE_CONTENT.identity.nickname} — Portofolio
          </h1>
          <p className="max-w-prose text-base text-muted-foreground">
            Shell preloader aktif. Section sementara untuk menguji scroll di
            dalam `.nkp-dest`, sticky header, progress bar, dan scroll-spy.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => scrollToId("projects")}>Lihat proyek</Button>
            <Button variant="outline" onClick={() => scrollToId("contact")}>
              Kontak
            </Button>
          </div>
        </section>

        {SITE_CONTENT.nav.slice(1).map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="min-h-[55svh] space-y-4 scroll-mt-20 border-t border-border pt-12"
          >
          <HudLabel tone="accent">
            {sec.code} {"//"} {sec.label}
          </HudLabel>
            <Card>
              <CardHeader>
                <CardTitle>Section {sec.label}</CardTitle>
                <CardDescription>
                  Placeholder sementara (Fase 3). Akan diisi di Fase 4–7.
                </CardDescription>
              </CardHeader>
              <div className="mt-4 flex flex-wrap gap-2">
                <Tag>{sec.id}</Tag>
                <Tag>TODO(user)</Tag>
              </div>
            </Card>
          </section>
        ))}
      </main>
    </div>
  )
}

export default function HomePage() {
  return (
    <SiteShell>
      <ShellHarnessInner />
    </SiteShell>
  )
}
