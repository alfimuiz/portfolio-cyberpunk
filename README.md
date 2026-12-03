# Portofolio Akademik Cyberpunk — Alfi

Web portofolio akademik bertema **Cyberpunk HUD** (dark-only, cyan `#22c8ff` & merah `#ff2742`) untuk tugas mata kuliah portofolio mahasiswa Informatika, Fakultas Sains, UIN Sultan Maulana Hasanuddin Banten.

## Cara Menjalankan

Prasyarat: Node.js `20.9+` dan `npm`.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

Perintah produksi & pemeriksaan:

```bash
npx tsc --noEmit   # cek tipe TypeScript strict
npm run lint       # ESLint
npm run build      # build produksi Next.js
npm run start      # jalankan hasil build produksi
```

## Struktur Folder

- `app/` — Root layout (`lang="id"`), font lokal (`next/font/google`), `globals.css` (CSS variables & utilitas HUD), dan `page.tsx`
- `components/sections/` — Section utama: `navbar.tsx`, `hero.tsx`, `about.tsx`, `skills.tsx`, `projects.tsx`, `contact.tsx`, `footer.tsx`
- `components/ui/` — Primitif UI bertoken (`button.tsx`, `card.tsx`, `tag.tsx`, `dialog.tsx`, `neon-katakana-preloader.tsx`)
- `components/theme/hud.tsx` — Utilitas `HudLabel`, `NavLink`, `ScanlineOverlay`
- `components/site-shell.tsx` — Wrapper `NeonKatakanaPreloader` + context scroll `.nkp-dest` (`useSiteScroll`)
- `components/cybernetic-grid-shader.tsx` — Latar Three.js khusus section `#hero` dengan fallback CSS
- `content/site-content.ts` — Sumber tunggal seluruh teks, profil, skill, proyek, dan tautan kontak
- `lib/theme.ts` — Konstanta token warna sesuai `DESIGN.md`
- `public/projects/` — Tempat menyimpan gambar proyek lokal (tanpa URL gambar eksternal)
- `reference/` — File referensi preloader asli (dikecualikan dari `tsc` & `eslint`)
- `.agent/` — Memori proyek per fase (`BRIEF.md`, `STATE.md`, `DECISIONS.md`, `COMPONENTS.md`, `BLOCKERS.md`, `LOG.md`)

## Cara Mengedit Konten (`content/site-content.ts`)

Seluruh data situs berada di `content/site-content.ts` pada objek `SITE_CONTENT`. Saat ini item berikut masih bertanda `TODO(user)` dan ditampilkan sebagai `"belum diisi"` di UI:

1. `identity.fullName` — nama lengkap
2. `identity.tagline` — tagline 1 kalimat di hero
3. `identity.bio` — ringkasan bio 2–4 kalimat
4. `skills` — daftar skill & kategori (jika kosong, UI menampilkan status `TODO(user)`)
5. `projects` — daftar 3–5 proyek (`title`, `summary`, `stack`, `year`, `role`, `repoUrl`, `demoUrl`, `image` path lokal di `public/projects/`, serta konfirmasi apakah proyek `SIMMAGANG` dimasukkan)
6. `contact` — `email`, `github`, `linkedin`, `cvUrl`

Setelah mengubah `content/site-content.ts`, jalankan `npx tsc --noEmit && npm run build` untuk memastikan tidak ada galat tipe atau build.

## Kredit & Lisensi Komponen

| Komponen | Sumber / Author | Status & Catatan |
| --- | --- | --- |
| `NeonKatakanaPreloader` | `21st.dev` / `@kedhareswer` (`https://21st.dev/@kedhareswer/components/neon-katakana-preloader`) | Diadaptasi dari `reference/neon-katakana-preloader.tsx`, warna disuntik dari `THEME` |
| `CyberneticGridShader` | `21st.dev` / `@dhileepkumargm` (`https://21st.dev/@dhileepkumargm/components/cybernetic-grid-shader`) | Diinstall via `shadcn`, di-scope `absolute inset-0` khusus `#hero`, warna dari `THEME` + fallback CSS |
| Primitif UI (`Button`, `Card`, `Tag`, `Dialog`) | `shadcn/ui` (`https://ui.shadcn.com`) | MIT, diwarnai ulang ke token `DESIGN.md` |
| Ikon | `lucide-react` (`https://lucide.dev`) | ISC |
| Section `Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Contact`, `Footer` | Implementasi orisinal | Dibangun langsung memakai token `DESIGN.md` karena komponen 21st.dev lain berstatus private/not-found/marketplace |

## Batasan yang Diketahui

- **Lighthouse / Playwright:** belum dijalankan karena tidak terpasang di lingkungan lokal.
- **Data pribadi (`TODO(user)`):** konten profil, skill, proyek, dan kontak belum diisi oleh pemilik proyek.
- **Deployment:** target hosting adalah **Vercel**, namun belum di-push atau di-deploy.
- **Kredensial:** `API_KEY_21ST` hanya disimpan di `.env.local` (diabaikan oleh `.gitignore`) dan tidak pernah di-commit.
