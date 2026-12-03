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
    fullName: "ALFI MUIZ",
    program: "Informatika (Semester 7)",
    faculty: "Fakultas Sains dan Teknologi",
    university: "Universitas Islam Negeri Sultan Maulana Hasanuddin Banten",
    tagline:
      "Mahasiswa semester 7 Program Studi Informatika di Fakultas Sains dan Teknologi, UIN Sultan Maulana Hasanuddin Banten.",
    bio: "ALFI MUIZ adalah mahasiswa semester 7 Program Studi Informatika, Fakultas Sains dan Teknologi, Universitas Islam Negeri Sultan Maulana Hasanuddin Banten. Fokus pada pengembangan antarmuka web modern dengan TypeScript, React, dan Next.js serta arsitektur perangkat lunak yang terstruktur.",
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
  skills: [
    {
      id: "frontend",
      label: "Frontend & UI",
      items: [
        { name: "Next.js (App Router)" },
        { name: "React" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" },
        { name: "shadcn/ui" },
      ],
    },
    {
      id: "graphics",
      label: "Grafis & Interaksi",
      items: [
        { name: "Three.js / WebGL" },
        { name: "HTML5 Canvas" },
        { name: "CSS Animations" },
      ],
    },
    {
      id: "workflow",
      label: "Alur Kerja & Perkakas",
      items: [
        { name: "Git" },
        { name: "Node.js & npm" },
        { name: "ESLint & TypeScript Strict" },
      ],
    },
  ],
  projects: [
    {
      id: "portfolio-cyberpunk",
      title: "Web Portofolio Akademik Cyberpunk",
      summary:
        "Situs portofolio akademik bertema HUD cyberpunk dengan preloader Katakana dan shader WebGL.",
      description:
        "Dibangun untuk mata kuliah portofolio menggunakan Next.js App Router, TypeScript strict, Tailwind CSS v4, shadcn/ui, preloader Neon Katakana, serta latar shader Three.js yang patuh pada aksesibilitas dan prefers-reduced-motion.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "shadcn/ui"],
    },
    {
      id: "slot-02",
      title: "Proyek 02 — belum diisi",
      summary: "Slot proyek kedua (TODO(user): tambahkan proyek akademik atau magang).",
      description:
        "Slot ini menunggu detail proyek kedua dari pemilik (judul, deskripsi, stack, tautan repo/demo, serta konfirmasi jika ingin memasukkan proyek seperti SIMMAGANG).",
      stack: ["TODO(user)"],
      pending: true,
    },
    {
      id: "slot-03",
      title: "Proyek 03 — belum diisi",
      summary: "Slot proyek ketiga (TODO(user): tambahkan proyek akademik atau pribadi).",
      description:
        "Slot ini menunggu detail proyek ketiga dari pemilik. Tidak ada proyek atau metrik karangan yang ditampilkan.",
      stack: ["TODO(user)"],
      pending: true,
    },
  ],
  contact: {
    email: "alfimuiz5@gmail.com",
    github: "", // TODO(user): GitHub URL
    linkedin: "", // TODO(user): LinkedIn URL
    cvUrl: "", // TODO(user): link/file CV
    hostingTarget: "Vercel",
  },
}
