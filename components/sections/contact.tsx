"use client"

import * as React from "react"
import { ArrowUpRight, FileText, GitBranch, Globe, Mail, Phone } from "lucide-react"
import { HudLabel } from "@/components/theme/hud"
import { Card } from "@/components/ui/card"
import { Tag } from "@/components/ui/tag"
import { SITE_CONTENT } from "@/content/site-content"

interface ContactChannel {
  id: string
  label: string
  href: string
  display: string
  icon: React.ComponentType<{ className?: string }>
  external?: boolean
}

/**
 * Contact section without backend forms: renders email, GitHub, LinkedIn,
 * and CV links from `SITE_CONTENT.contact`. Empty values display as explicit
 * "belum diisi" cards with no dead `href="#"` links.
 */
export function ContactSection() {
  const { contact } = SITE_CONTENT

  const normalizedPhone = contact.phone
    ? contact.phone.replace(/^0/, "+62").replace(/[^+\d]/g, "")
    : ""

  const channels: ContactChannel[] = [
    {
      id: "email",
      label: "Email",
      href: contact.email ? `mailto:${contact.email}` : "",
      display: contact.email || "belum diisi",
      icon: Mail,
    },
    {
      id: "phone",
      label: "Telepon / WhatsApp",
      href: normalizedPhone ? `tel:${normalizedPhone}` : "",
      display: contact.phone || "belum diisi",
      icon: Phone,
    },
    {
      id: "github",
      label: "GitHub",
      href: contact.github,
      display: contact.github || "belum diisi",
      icon: GitBranch,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: contact.linkedin,
      display: contact.linkedin || "belum diisi",
      icon: Globe,
      external: true,
    },
    {
      id: "cv",
      label: "Curriculum Vitae",
      href: contact.cvUrl,
      display: contact.cvUrl || "belum diisi",
      icon: FileText,
      external: contact.cvUrl.startsWith("http"),
    },
  ]

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl space-y-8 px-6 py-20 scroll-mt-20 border-t border-border"
    >
      <div className="space-y-3">
        <HudLabel tone="accent">05 {"//"} Kontak</HudLabel>
        <h2 className="font-heading text-[clamp(1.5rem,4vw,2rem)] font-bold leading-[1.15] tracking-[0.02em] text-foreground glow-primary">
          Kanal Komunikasi &amp; Tautan
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          Tautan langsung tanpa formulir backend. Kanal yang belum diisi oleh
          pemilik ditandai secara eksplisit dan tidak diarahkan ke tautan mati.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((ch) => {
          const Icon = ch.icon
          const configured = ch.href.trim().length > 0

          if (configured) {
            return (
              <a
                key={ch.id}
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                className="group flex min-h-28 flex-col justify-between rounded-md border border-border bg-surface p-5 transition-colors hover:border-primary hover:glow-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-5 text-primary" aria-hidden />
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden
                  />
                </div>
                <div className="space-y-1">
                  <p className="hud-label text-muted-foreground">{ch.label}</p>
                  <p className="truncate font-mono text-xs text-foreground group-hover:text-primary">
                    {ch.display}
                  </p>
                </div>
              </a>
            )
          }

          return (
            <Card
              key={ch.id}
              className="flex min-h-28 flex-col justify-between p-5"
            >
              <div className="flex items-center justify-between">
                <Icon className="size-5 text-muted-foreground" aria-hidden />
                <Tag>TODO(user)</Tag>
              </div>
              <div className="space-y-1">
                <p className="hud-label text-muted-foreground">{ch.label}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  belum diisi
                </p>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
