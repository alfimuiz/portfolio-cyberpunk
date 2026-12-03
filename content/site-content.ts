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
    /** Phone / WhatsApp number */
    phone?: string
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
      id: "languages-web",
      label: "Pemrograman & Web",
      items: [
        { name: "TypeScript / JavaScript" },
        { name: "PHP" },
        { name: "Python" },
        { name: "HTML5 & CSS3" },
        { name: "Next.js & React" },
        { name: "Tailwind CSS" },
      ],
    },
    {
      id: "data-backend",
      label: "Basis Data & Sistem",
      items: [
        { name: "SQL / MySQL" },
        { name: "REST API" },
        { name: "Struktur Data & Algoritma" },
        { name: "Pemrograman Berorientasi Objek" },
        { name: "Sistem Operasi & Linux" },
      ],
    },
    {
      id: "ai-data",
      label: "Kecerdasan Buatan (AI)",
      items: [
        { name: "Machine Learning Dasar" },
        { name: "Prompt Engineering & LLM" },
        { name: "Integrasi AI API" },
        { name: "Python untuk Data & AI" },
        { name: "NLP & Computer Vision Dasar" },
      ],
    },
    {
      id: "graphics-tools",
      label: "Grafis & Perkakas",
      items: [
        { name: "Three.js / WebGL" },
        { name: "shadcn/ui" },
        { name: "Git & GitHub" },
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
      repoUrl: "https://github.com/alfimuiz/portfolio-cyberpunk",
    },
    {
      id: "simmagang-diskominfo",
      title: "SIMMAGANG Diskominfo",
      summary:
        "Sistem Informasi Magang Diskominfo berbasis Laravel Blade dari repositori GitHub pribadi.",
      description:
        "Aplikasi web Sistem Informasi Magang untuk Diskominfo pada repositori `simmagang-diskominfo` menggunakan template Blade dan PHP.",
      stack: ["Laravel", "Blade", "PHP"],
      repoUrl: "https://github.com/alfimuiz/simmagang-diskominfo",
    },
    {
      id: "prototype-simmagang-diskominfo",
      title: "Prototype SIMMAGANG Diskominfo",
      summary:
        "Purwarupa awal Sistem Informasi Magang Diskominfo berbasis PHP.",
      description:
        "Repositori purwarupa (`prototype-simmagang-diskominfo`) yang menjadi fondasi pengembangan sistem informasi magang menggunakan PHP.",
      stack: ["PHP", "Web"],
      repoUrl: "https://github.com/alfimuiz/prototype-simmagang-diskominfo",
    },
    {
      id: "uts-pemrograman",
      title: "Alfimuiz_231730001 — Projek UTS Pemrograman",
      summary:
        "Projek UTS Pemrograman berbasis PHP dari repositori GitHub pribadi.",
      description:
        "Repositori tugas Ujian Tengah Semester mata kuliah Pemrograman yang diimplementasikan menggunakan PHP dan dipublikasikan di GitHub.",
      stack: ["PHP", "Web"],
      repoUrl: "https://github.com/alfimuiz/Alfimuiz_231730001",
    },
    {
      id: "business-profile-alfimuiz",
      title: "Business Profile (alfimuiz)",
      summary:
        "Repositori profil bisnis di GitHub pribadi alfimuiz.",
      description:
        "Repositori GitHub `business-profile-alfimuiz` yang memuat pengembangan halaman profil bisnis.",
      stack: ["GitHub", "Web"],
      repoUrl: "https://github.com/alfimuiz/business-profile-alfimuiz",
    },
  ],
  contact: {
    email: "alfimuiz5@gmail.com",
    phone: "083107643110",
    github: "https://github.com/alfimuiz",
    linkedin: "https://www.linkedin.com/in/alfi-muiz",
    cvUrl: "", // TODO(user): link/file CV
    hostingTarget: "Vercel",
  },
}
