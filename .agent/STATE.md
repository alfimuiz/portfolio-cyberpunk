# STATE

- **Fase aktif:** Fase 2 — Fondasi desain (selesai)
- **Waktu update terakhir:** 2026-12-03 05:32 SEAST

## Checklist per fase

### Fase 0 — Preflight, memori, data konten
- [x] Cek environment (`node -v`, `npm -v`, `git --version`, keberadaan `API_KEY_21ST`)
- [x] Pastikan `reference/neon-katakana-preloader.tsx` + `.demo.tsx` ada
- [x] Pastikan `DESIGN.md` di root ada dan dibaca seluruhnya
- [x] `.agent/` dibuat (BRIEF, STATE, DECISIONS, COMPONENTS, BLOCKERS, LOG, MASTER_PROMPT)
- [x] `.gitignore` dibuat (`.env*`, `API_KEY_21ST.txt`, `node_modules/`, `.next/`)
- [x] `API_KEY_21ST` dipindah ke `.env.local` (tidak di-track git)
- [x] `git init` + commit awal
- [ ] Data konten lengkap dari user — user menjawab "Skip dulu" (2026-12-03); palet ✅, kata preloader ✅, hosting Vercel ✅

### Jawaban user (Fase 0)
- Palet & tipografi: DESIGN.md apa adanya ✅
- Kata preloader: `ポートフォリオ` / `portfolio` / `アルフィ / alfi-os` ✅
- Hosting: Vercel (deploy hanya bila diminta, tanpa `git push`) ✅
- Data konten: skip dulu → isi `content/site-content.ts` pakai placeholder `TODO(user)`, tanpa data karangan

### Fase 1 — Scaffold
- [x] `create-next-app` (TS, Tailwind, ESLint, App Router, alias `@/*`) — Next.js 16.5.0 + React 19.3.1 + Tailwind v4
- [x] `npx shadcn@latest init` (base radix, css variables) → `components/ui/button.tsx`, `lib/utils.ts`, `components.json`
- [x] `npm run dev` jalan (HTTP 200), `npm run build` sukses, `npm run lint` bersih
- [x] Commit awal fase dibuat

### Fase 2 — Fondasi desain
- [x] `lib/theme.ts` + CSS variables `app/globals.css` (mode gelap saja, radius ≤4px, identik DESIGN.md)
- [x] Font via `next/font/google`: `app/fonts.ts` (Chakra Petch 400/500/600/700, JetBrains Mono 400/500, Noto Sans JP 700 `preload: false`)
- [x] Utilitas `glow-primary`/`glow-accent`/`glow-panel`/`scanlines-overlay`/`hud-label`/`hud-corners`/`haze-layer`/`grid-layer` + varian `button`, `card`, `tag`, `NavLink`
- [x] `content/site-content.ts` (data terkonfirmasi + placeholder kosong `TODO(user)`, tanpa lorem ipsum)
- [x] Halaman uji di `app/page.tsx` + grep warna di luar token kosong + `tsc`/`lint`/`build` lolos

### Fase 3 — Preloader dan shell
- [ ] `components/ui/neon-katakana-preloader.tsx` dari `reference/`
- [ ] `components/site-shell.tsx` + handling scroll container `.nkp-dest`
- [ ] Tap-to-skip, keyboard, reduced motion
- [ ] DoD: preloader membuka ke halaman, scroll berfungsi

### Fase 4 — Navbar, Hero, latar
### Fase 5 — About dan Skills
### Fase 6 — Projects
### Fase 7 — Contact, Footer, aksen efek
### Fase 8 — QA dan polish
### Fase 9 — Dokumentasi dan serah terima

## Langkah berikutnya (spesifik)

1. **Fase 3 — Preloader dan shell:**
   - Salin `reference/neon-katakana-preloader.tsx` → `components/ui/neon-katakana-preloader.tsx` (perlu cek aturan ESLint React 19 `react-hooks/refs` — jangan ubah timeline internal; bila hanya ref sync ke `useEffect`, putuskan & catat di `DECISIONS.md`).
   - Buat `components/site-shell.tsx` (`'use client'`): `NeonKatakanaPreloader` membungkus seluruh situs (`loop={false}`, `height="100svh"`, word `ポートフォリオ`, label `portfolio`, caption `open`, kicker `アルフィ / alfi-os`, density 1 desktop / ~0.6 mobile, `interactive` hanya `(pointer: fine)`).
   - Tangani scroll container `.nkp-dest`: (a) scroll listener / scroll-spy / progress bar menempel ke `.nkp-dest`; (b) navigasi anchor pakai `scrollIntoView` bukan `window.scrollTo`; (c) `scroll-behavior: smooth` pada `.nkp-dest`; (d) uji sticky/fixed; kalau bermasalah, alternatif render konten di luar preloader setelah `onComplete` — catat di `DECISIONS.md`.
   - Uji: tap untuk skip, keyboard Enter/Space, `prefers-reduced-motion`, tanpa console error.
2. Update STATE + LOG, commit `phase-3: <ringkasan>`, tag `phase-3-done`, lapor, berhenti.

## Status git

- Repo: `C:/Users/AlfiMuiz/portfolio-cyberpunk` (`git init` di Fase 0)
- Branch: `main`
- Commit terakhir: lihat `git log --oneline` (Fase 0: `552fe34`, `f6c5cc8`; Fase 1 menyusul)
- Tidak ada `git push` tanpa permintaan user.
