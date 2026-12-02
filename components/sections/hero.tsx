"use client"

import * as React from "react"
import { ArrowDownRight, Terminal as TerminalIcon } from "lucide-react"
import { CyberneticGridShader } from "@/components/cybernetic-grid-shader"
import { useSiteScroll } from "@/components/site-shell"
import { HudLabel, ScanlineOverlay } from "@/components/theme/hud"
import { Button } from "@/components/ui/button"
import { SITE_CONTENT } from "@/content/site-content"

const DISPLAY_VALUE = (val: string) => (val.trim().length > 0 ? val : "belum diisi")

/**
 * Hero section with terminal status panel and CyberneticGridShader background
 * (falls back to CSS `.grid-layer` + `.haze-layer` when WebGL or reduced motion).
 * Original cyberpunk terminal hero built to DESIGN.md tokens because 21st.dev
 * `cyberpunk-terminal-hero` is gated as private.
 */
export function HeroSection() {
  const { scrollToId } = useSiteScroll()
  const { identity, contact, preloader } = SITE_CONTENT

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border scroll-mt-20"
    >
      {/* Single heavy canvas scoped strictly to the hero viewport */}
      <CyberneticGridShader />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-background/65"
      />
      <ScanlineOverlay />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-12 md:items-center md:py-28">
        <div className="space-y-6 md:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <HudLabel tone="accent">01 {"//"} Beranda</HudLabel>
            <span className="font-jp text-xs font-bold text-primary">
              {preloader.kicker}
            </span>
          </div>

          <h1 className="title-glitch-hover font-heading text-[clamp(2.25rem,7vw,3.5rem)] font-bold leading-[1.05] tracking-[0.02em] text-foreground glow-primary">
            {identity.nickname}
          </h1>

          <p className="font-mono text-sm uppercase tracking-[0.18em] text-primary">
            Mahasiswa {identity.program} — {identity.university}
          </p>

          <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
            {identity.tagline.trim().length > 0
              ? identity.tagline
              : "Tagline belum diisi (TODO) — ringkasan fokus karya akan tampil di sini."}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button onClick={() => scrollToId("projects")}>
              <span>Lihat proyek</span>
              <ArrowDownRight className="size-4" aria-hidden />
            </Button>
            <Button variant="outline" onClick={() => scrollToId("contact")}>
              Kontak
            </Button>
          </div>
        </div>

        {/* Cyberpunk terminal readout panel */}
        <div className="md:col-span-5">
          <div className="hud-corners rounded-md border border-border bg-surface/95 p-5">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <TerminalIcon className="size-4 text-primary" aria-hidden />
                <span className="hud-label text-primary">alfi-os // tty0</span>
              </div>
              <span className="hud-label text-accent">ONLINE</span>
            </div>

            <dl className="space-y-3 font-mono text-xs leading-relaxed">
              <div className="flex justify-between gap-4 border-b border-border/50 pb-2">
                <dt className="text-muted-foreground">USER</dt>
                <dd className="text-right text-foreground">
                  {DISPLAY_VALUE(identity.fullName)} ({identity.nickname})
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border/50 pb-2">
                <dt className="text-muted-foreground">PRODI</dt>
                <dd className="text-right text-foreground">
                  {identity.program} · {identity.faculty}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border/50 pb-2">
                <dt className="text-muted-foreground">KAMPUS</dt>
                <dd className="text-right text-foreground">{identity.university}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border/50 pb-2">
                <dt className="text-muted-foreground">TAGLINE</dt>
                <dd className="text-right text-foreground">
                  {DISPLAY_VALUE(identity.tagline)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">HOSTING</dt>
                <dd className="text-right text-primary">
                  {contact.hostingTarget}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
