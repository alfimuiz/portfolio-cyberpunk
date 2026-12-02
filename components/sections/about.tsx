"use client"

import * as React from "react"
import { Cpu, GraduationCap, MapPin, ShieldCheck, User } from "lucide-react"
import { HudLabel } from "@/components/theme/hud"
import { Card } from "@/components/ui/card"
import { Tag } from "@/components/ui/tag"
import { SITE_CONTENT } from "@/content/site-content"

const DISPLAY = (val: string) => (val.trim().length > 0 ? val : "belum diisi")

/**
 * Cyberpunk Profile Card (orisinal sesuai token DESIGN.md, karena registry
 * `dev.yadhakim/cyberpunk-profile-card` mengembalikan `[Component not found]`).
 * Membaca seluruh data dari `SITE_CONTENT.identity` & `SITE_CONTENT.contact`.
 */
export function AboutSection() {
  const { identity, contact } = SITE_CONTENT

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl space-y-8 px-6 py-20 scroll-mt-20 border-t border-border"
    >
      <div className="space-y-3">
        <HudLabel tone="accent">02 {"//"} Tentang</HudLabel>
        <h2 className="font-heading text-[clamp(1.5rem,4vw,2rem)] font-bold leading-[1.15] tracking-[0.02em] text-foreground glow-primary">
          Profil &amp; Latar Akademik
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Profile Card */}
        <Card className="hud-corners flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden
                  className="flex size-14 shrink-0 items-center justify-center rounded-sm border border-primary/40 bg-background text-primary"
                >
                  <User className="size-7" />
                </div>
                <div className="space-y-1">
                  <p className="font-heading text-xl font-semibold leading-tight text-foreground">
                    {identity.fullName.trim().length > 0
                      ? identity.fullName
                      : identity.nickname}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                    {identity.program}
                  </p>
                </div>
              </div>
              <Tag className="border-accent/40 text-accent">ID: ALFI</Tag>
            </div>

            <dl className="space-y-3 font-mono text-xs">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-muted-foreground">INSTITUSI</dt>
                  <dd className="text-foreground">
                    {identity.faculty}, {identity.university}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Cpu className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-muted-foreground">NAMA LENGKAP</dt>
                  <dd className="text-foreground">{DISPLAY(identity.fullName)}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="text-muted-foreground">TARGET HOSTING</dt>
                  <dd className="text-foreground">{contact.hostingTarget}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" aria-hidden />
              STATUS: MAHASISWA AKTIF
            </span>
            <span className="text-primary">v1.0</span>
          </div>
        </Card>

        {/* Bio & Focus Card */}
        <Card className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="space-y-4">
            <HudLabel tone="primary">Ringkasan Singkat</HudLabel>
            <p className="max-w-prose text-base leading-relaxed text-foreground">
              {identity.bio.trim().length > 0
                ? identity.bio
                : "Bio singkat belum diisi (TODO) — ruang ini disiapkan untuk 2–3 kalimat mengenai latar belakang, minat teknologi, dan tujuan karya."}
            </p>
            <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
              Proyek portofolio disusun untuk tugas mata kuliah portofolio
              Program Studi {identity.program}, {identity.faculty},{" "}
              {identity.university}.
            </p>
          </div>

          <div className="space-y-2 border-t border-border pt-4">
            <HudLabel tone="muted">Fokus &amp; Keterangan</HudLabel>
            <div className="flex flex-wrap gap-2">
              <Tag>{identity.program}</Tag>
              <Tag>{identity.faculty}</Tag>
              <Tag>{identity.fullName.trim() ? "Profil lengkap" : "TODO(user): biodata"}</Tag>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
