import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag } from "@/components/ui/tag"
import { HudLabel, NavLink, ScanlineOverlay } from "@/components/theme/hud"
import { SITE_CONTENT } from "@/content/site-content"

/**
 * Temporary theme-proof page (Fase 2). Replaced by the real single-page site
 * in Fase 3+.
 */
export default function ThemeProof() {
  return (
    <main className="relative mx-auto w-full max-w-6xl px-6 py-16">
      <ScanlineOverlay />
      <div className="space-y-16">
        <section className="space-y-6">
          <HudLabel tone="accent">Fase 2 — theme proof</HudLabel>
          <h1 className="font-heading text-[clamp(2rem,7vw,3.5rem)] font-bold leading-[1.05] tracking-[0.02em] glow-primary">
            Display — Chakra Petch 700
          </h1>
          <h2 className="font-heading text-3xl font-bold tracking-[0.02em]">
            Headline LG — 700
          </h2>
          <h3 className="font-heading text-xl font-semibold leading-tight tracking-[0.02em]">
            Headline MD — 600
          </h3>
          <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
            Body MD — 400. Teks sekunder memakai token muted. Paragraf tidak
            pernah memakai glow.
          </p>
          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
            Body SM — 400.
          </p>
          <p className="font-mono text-sm leading-relaxed">
            Code — JetBrains Mono 400. 0123456789
          </p>
          <p className="font-jp text-base font-bold">日本語アクセント 700</p>
          <HudLabel>HUD label — muted</HudLabel>
          <HudLabel tone="primary">HUD label — primary</HudLabel>
        </section>

        <section className="space-y-6">
          <HudLabel>Palette</HudLabel>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {(
              [
                ["background", "bg-background"],
                ["surface", "bg-surface"],
                ["foreground", "bg-foreground"],
                ["muted", "bg-muted-foreground"],
                ["primary", "bg-primary"],
                ["accent", "bg-accent"],
                ["haze", "bg-haze"],
              ] as const
            ).map(([name, cls]) => (
              <div key={name} className="space-y-2">
                <div className={`h-16 border border-border ${cls}`} />
                <p className="hud-label">{name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-4">
          <Button>Primary</Button>
          <Button variant="outline">Ghost / outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <HudLabel tone="accent">Card title</HudLabel>
              <CardTitle>Cyberpunk Neon Folder</CardTitle>
              <CardDescription>
                Border 1px primary beralpha, surface, padding 24px, hover
                menambah glow tipis.
              </CardDescription>
            </CardHeader>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>Next.js</Tag>
              <Tag>TypeScript</Tag>
              <Tag>Tailwind</Tag>
            </div>
          </Card>
          <Card>
            <CardHeader>
              <HudLabel tone="accent">Card title</HudLabel>
              <CardTitle>Cyberpunk Profile Card</CardTitle>
              <CardDescription>
                Judul kartu memakai headline-md (600). Isi body-md.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <HudLabel tone="accent">Card title</HudLabel>
              <CardTitle>Cyberpunk Terminal Hero</CardTitle>
              <CardDescription>Radius 4px, tidak ada bayangan material.</CardDescription>
            </CardHeader>
          </Card>
        </section>

        <section className="rounded-md border border-border bg-surface p-6">
          <HudLabel>Nav preview</HudLabel>
          <nav className="mt-4 flex flex-wrap gap-2">
            {SITE_CONTENT.nav.map((item, i) => (
              <NavLink key={item.id} href={`#${item.id}`} active={i === 0}>
                {item.code} {item.label}
              </NavLink>
            ))}
          </nav>
        </section>

        <section className="relative overflow-hidden rounded-md border border-border p-10">
          <div className="absolute inset-0 haze-layer" />
          <div className="absolute inset-0 grid-layer opacity-40" />
          <ScanlineOverlay />
          <div className="relative space-y-3">
            <HudLabel>Layer test</HudLabel>
            <p className="max-w-prose text-sm text-muted-foreground">
              Haze merah gelap + grid cyan tipis sebagai latar. Overlay scanline
              opasitas 0.06, non-interaktif.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
