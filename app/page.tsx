"use client"

import { AboutSection } from "@/components/sections/about"
import { HeroSection } from "@/components/sections/hero"
import { Navbar } from "@/components/sections/navbar"
import { ProjectsSection } from "@/components/sections/projects"
import { SkillsSection } from "@/components/sections/skills"
import { SiteShell } from "@/components/site-shell"
import { HudLabel } from "@/components/theme/hud"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag } from "@/components/ui/tag"
import { SITE_CONTENT } from "@/content/site-content"

export default function HomePage() {
  return (
    <SiteShell>
      <div className="relative min-h-full">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />

          {/* Contact section stays as placeholder until Fase 7 */}
          {SITE_CONTENT.nav.slice(4).map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="mx-auto max-w-6xl space-y-4 px-6 py-16 scroll-mt-20 border-t border-border"
            >
              <HudLabel tone="accent">
                {sec.code} {"//"} {sec.label}
              </HudLabel>
              <Card>
                <CardHeader>
                  <CardTitle>Section {sec.label}</CardTitle>
                  <CardDescription>
                    Placeholder sementara — akan dibangun pada Fase 7.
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
    </SiteShell>
  )
}
