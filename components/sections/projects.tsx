"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowUpRight, Folder, FolderOpen, GitBranch } from "lucide-react"
import { HudLabel } from "@/components/theme/hud"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tag } from "@/components/ui/tag"
import { SITE_CONTENT, type ProjectItem } from "@/content/site-content"

const PLACEHOLDER_SLOTS: ProjectItem[] = [
  {
    id: "slot-01",
    title: "Proyek 01 — belum diisi",
    summary: "Slot proyek pertama (TODO: isi judul, deskripsi, stack, dan tautan).",
    description:
      "Data proyek belum diisi oleh pemilik. Isi minimal 3 proyek di content/site-content.ts (kandidat seperti SIMMAGANG hanya dipakai setelah dikonfirmasi).",
    stack: ["TODO(user)"],
    pending: true,
  },
  {
    id: "slot-02",
    title: "Proyek 02 — belum diisi",
    summary: "Slot proyek kedua (TODO: isi judul, deskripsi, stack, dan tautan).",
    description:
      "Data proyek belum diisi oleh pemilik. Tambahkan tangkapan layar lokal di public/projects/ bila tersedia.",
    stack: ["TODO(user)"],
    pending: true,
  },
  {
    id: "slot-03",
    title: "Proyek 03 — belum diisi",
    summary: "Slot proyek ketiga (TODO: isi judul, deskripsi, stack, dan tautan).",
    description:
      "Data proyek belum diisi oleh pemilik. Tidak ada konten karangan atau tautan palsu yang ditampilkan.",
    stack: ["TODO(user)"],
    pending: true,
  },
]

/**
 * Cyberpunk Neon Folder card (orisinal sesuai token DESIGN.md karena
 * `spydiecy/cyberpunk-neon-folder` membutuhkan Marketplace membership).
 * Sepenuhnya dapat diakses dengan keyboard (native `<button>`) dan sentuh (>=44px).
 */
function ProjectFolderCard({
  project,
  index,
  onOpen,
}: {
  project: ProjectItem
  index: number
  onOpen: (project: ProjectItem) => void
}) {
  const code = `PRJ-${String(index + 1).padStart(2, "0")}`
  const hasLocalImage = Boolean(project.image && project.image.startsWith("/"))

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group relative flex min-h-48 w-full flex-col justify-between rounded-md border border-border bg-surface p-6 text-left transition-colors hover:border-primary hover:glow-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* Top folder tab accent */}
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Folder className="size-4 text-primary group-hover:hidden" aria-hidden />
          <FolderOpen className="hidden size-4 text-primary group-hover:block" aria-hidden />
          <HudLabel tone="accent">{code}</HudLabel>
        </div>
        <span className="hud-label text-muted-foreground group-hover:text-primary">
          {project.pending ? "TODO(user)" : "BUKA"}
        </span>
      </div>

      {hasLocalImage && project.image ? (
        <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-sm border border-border bg-background">
          <Image
            src={project.image}
            alt={`Pratinjau ${project.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="my-4 space-y-2">
        <h3 className="font-heading text-lg font-semibold leading-snug tracking-[0.02em] text-foreground group-hover:text-primary">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>
    </button>
  )
}

export function ProjectsSection() {
  const [selected, setSelected] = React.useState<ProjectItem | null>(null)
  const items =
    SITE_CONTENT.projects.length > 0 ? SITE_CONTENT.projects : PLACEHOLDER_SLOTS

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl space-y-8 px-6 py-20 scroll-mt-20 border-t border-border"
    >
      <div className="space-y-3">
        <HudLabel tone="accent">04 {"//"} Proyek</HudLabel>
        <h2 className="font-heading text-[clamp(1.5rem,4vw,2rem)] font-bold leading-[1.15] tracking-[0.02em] text-foreground glow-primary">
          Arsip Karya &amp; Eksperimen
        </h2>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          {SITE_CONTENT.projects.length > 0
            ? "Pilih kartu folder untuk membaca detail, stack, dan tautan repositori."
            : "Daftar proyek menunggu input pemilik (3 slot TODO ditampilkan untuk verifikasi interaksi dan layout)."}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((project, idx) => (
          <ProjectFolderCard
            key={project.id}
            project={project}
            index={idx}
            onOpen={setSelected}
          />
        ))}
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <DialogContent>
          {selected ? (
            <>
              <DialogHeader>
                <HudLabel tone="accent">
                  {selected.pending ? "Status: TODO(user)" : "Detail Proyek"}
                </HudLabel>
                <DialogTitle className="font-heading text-xl font-semibold text-foreground">
                  {selected.title}
                </DialogTitle>
                <DialogDescription>{selected.description}</DialogDescription>
              </DialogHeader>

              {selected.image && selected.image.startsWith("/") ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-border bg-background">
                  <Image
                    src={selected.image}
                    alt={`Screenshot ${selected.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>

              <DialogFooter showCloseButton>
                {selected.repoUrl ? (
                  <Button variant="outline" asChild>
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitBranch className="size-4" aria-hidden />
                      <span>Repositori</span>
                    </a>
                  </Button>
                ) : null}
                {selected.demoUrl ? (
                  <Button asChild>
                    <a
                      href={selected.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Demo</span>
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  </Button>
                ) : null}
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}
