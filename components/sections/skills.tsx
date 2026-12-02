"use client"

import * as React from "react"
import { Code2, Database, Layers, Terminal, Wrench } from "lucide-react"
import { HudLabel } from "@/components/theme/hud"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag } from "@/components/ui/tag"
import { SITE_CONTENT, type SkillGroup } from "@/content/site-content"

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
  backend: Database,
  tools: Wrench,
  architecture: Layers,
}

function SkillGroupCard({
  group,
  featured,
}: {
  group: SkillGroup
  featured?: boolean
}) {
  const Icon = GROUP_ICONS[group.id] ?? Terminal
  return (
    <Card
      className={`flex flex-col justify-between gap-4 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <HudLabel tone="accent">{group.id}</HudLabel>
          <Icon className="size-4 text-primary" aria-hidden />
        </div>
        <CardTitle>{group.label}</CardTitle>
        <CardDescription>
          {group.items.length > 0
            ? `${group.items.length} teknologi tercatat`
            : "Daftar teknologi belum diisi (TODO)"}
        </CardDescription>
      </CardHeader>

      {group.items.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li key={item.name}>
              <Tag>
                {item.name}
                {item.level ? ` · ${item.level}` : ""}
              </Tag>
            </li>
          ))}
        </ul>
      ) : null}
    </Card>
  )
}

/**
 * Tech Stack Bento Grid built with shadcn Card + Tag + lucide-react icons
 * (no external logo URLs). Renders explicit `TODO(user)` empty state when
 * `SITE_CONTENT.skills` is empty.
 */
export function SkillsSection() {
  const { skills } = SITE_CONTENT

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl space-y-8 px-6 py-20 scroll-mt-20 border-t border-border"
    >
      <div className="space-y-3">
        <HudLabel tone="accent">03 {"//"} Keahlian</HudLabel>
        <h2 className="font-heading text-[clamp(1.5rem,4vw,2rem)] font-bold leading-[1.15] tracking-[0.02em] text-foreground glow-primary">
          Tech Stack &amp; Perangkat
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          Disusun dalam grid bento tanpa memuat ikon/logo dari URL eksternal.
        </p>
      </div>

      {skills.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group, idx) => (
            <SkillGroupCard
              key={group.id}
              group={group}
              featured={idx === 0 && skills.length >= 3}
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="hud-corners md:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <HudLabel tone="primary">Status Data</HudLabel>
                <Code2 className="size-4 text-primary" aria-hidden />
              </div>
              <CardTitle>Daftar keahlian belum diisi</CardTitle>
              <CardDescription>
                Tambahkan kelompok skill (bahasa pemrograman, framework, basis
                data, tools) di{" "}
                <code className="font-mono text-primary">
                  content/site-content.ts
                </code>{" "}
                agar tampil di grid ini.
              </CardDescription>
            </CardHeader>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>TODO(user): daftar skill</Tag>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <HudLabel tone="muted">Stack Situs Ini</HudLabel>
                <Layers className="size-4 text-primary" aria-hidden />
              </div>
              <CardTitle>Lingkungan Proyek</CardTitle>
              <CardDescription>
                Teknologi yang dipakai membangun portofolio ini.
              </CardDescription>
            </CardHeader>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>Next.js</Tag>
              <Tag>TypeScript</Tag>
              <Tag>Tailwind CSS</Tag>
              <Tag>Three.js</Tag>
            </div>
          </Card>
        </div>
      )}
    </section>
  )
}
