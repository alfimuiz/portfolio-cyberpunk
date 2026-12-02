/**
 * All site copy and personal data live here.
 *
 * Rules (MASTER_PROMPT §1.7 & §7 Fase 2):
 *  - No lorem ipsum and no invented facts (fake emails, repos, metrics).
 *  - Fields still waiting on the user are marked `TODO(user)` and listed in
 *    `.agent/BLOCKERS.md`. Components render an explicit "belum diisi" state
 *    when a field is empty.
 */

export interface ProjectItem {
  id: string
  title: string
  /** Short one-line summary for cards. */
  summary: string
  /** Longer context shown inside the project dialog. */
  description: string
  stack: string[]
  /** Path under `public/projects/`, or empty until user provides a screenshot. */
  image?: string
  repoUrl?: string
  demoUrl?: string
  /** True while waiting for user details. */
  pending?: boolean
}

export interface SkillGroup {
  id: string
  label: string
  items: { name: string; level?: string }[]
  pending?: boolean
}

export interface SiteContent {
  identity: {
    /** Confirmed in prompt §0. */
    nickname: string
    /** TODO(user): nama lengkap */
    fullName: string
    /** Confirmed in prompt §0. */
    program: string
    faculty: string
    university: string
    /** TODO(user): tagline satu kalimat */
    tagline: string
    /** TODO(user): bio singkat (2-3 kalimat) */
    bio: string
  }
  preloader: {
    word: string
    label: string
    caption: string
    kicker: string
  }
  nav: { id: string; label: string; code: string }[]
  skills: SkillGroup[]
  projects: ProjectItem[]
  contact: {
    /** TODO(user): email */
    email: string
    /** TODO(user): GitHub URL */
    github: string
    /** TODO(user): LinkedIn URL */
    linkedin: string
    /** TODO(user): CV file in public/ or URL */
    cvUrl: string
    /** Confirmed in Fase 0. */
    hostingTarget: string
  }
}

export const SITE_CONTENT: SiteContent = {
  identity: {
    nickname: "Alfi",
    fullName: "", // TODO(user): nama lengkap
    program: "Informatika",
    faculty: "Fakultas Sains",
    university: "UIN Sultan Maulana Hasanuddin Banten",
    tagline: "", // TODO(user): tagline satu kalimat
    bio: "", // TODO(user): bio singkat (2-3 kalimat)
  },
  preloader: {
    // Confirmed by user in Fase 0.
    word: "ポートフォリオ",
    label: "portfolio",
    caption: "open",
    kicker: "アルフィ / alfi-os",
  },
  nav: [
    { id: "hero", label: "Beranda", code: "01" },
    { id: "about", label: "Tentang", code: "02" },
    { id: "skills", label: "Keahlian", code: "03" },
    { id: "projects", label: "Proyek", code: "04" },
    { id: "contact", label: "Kontak", code: "05" },
  ],
  // TODO(user): daftar skill (nama + kelompok/level)
  skills: [],
  // TODO(user): 3-5 proyek (judul, deskripsi, stack, link repo/demo, screenshot)
  // Kandidat SIMMAGANG perlu konfirmasi user sebelum dipakai.
  projects: [],
  contact: {
    email: "", // TODO(user): email
    github: "", // TODO(user): GitHub URL
    linkedin: "", // TODO(user): LinkedIn URL
    cvUrl: "", // TODO(user): link/file CV
    hostingTarget: "Vercel",
  },
}
