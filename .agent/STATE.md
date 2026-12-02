# STATE

- **Fase aktif:** Fase 0 — Preflight, memori, dan data konten (selesai; konten menunggu user)
- **Waktu update terakhir:** 2026-12-03 04:45 SEAST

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
- [ ] `create-next-app` (TS, Tailwind, ESLint, App Router, alias `@/*`)
- [ ] `npx shadcn@latest init`
- [ ] `npm run dev` jalan, `npm run build` sukses, commit

### Fase 2 — Fondasi desain
- [ ] `lib/theme.ts` + CSS variables `app/globals.css`
- [ ] Font via `next/font/google`
- [ ] Utilitas glow / scanline / hud-label / varian button, card, tag, nav
- [ ] `content/site-content.ts`
- [ ] Halaman uji + grep warna kosong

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

1. User mengirim data konten → catat di `content/site-content.ts` (Fase 2) dan buka `TODO(user)` yang terjawab di `BLOCKERS.md`.
2. Mulai **Fase 1**: `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir=false --import-alias "@/*" --use-npm --no-turbopack --yes` di `C:/Users/AlfiMuiz/portfolio-cyberpunk`; bila menolak folder tidak kosong, scaffold di `C:/Users/AlfiMuiz/AppData/Local/hermes/cache/scratch/portfolio-scaffold` lalu pindahkan isi (skip `.agent/`, `reference/`, `DESIGN.md`, `.gitignore`, `.env.local`).
3. `npx shadcn@latest init` dengan base color neutral/`zinc`, css variables aktif, alias `@/components`.
4. Update STATE + LOG, commit `phase-1: <ringkasan>`, tag `phase-1-done`, lalu lapor dan berhenti.

## Status git

- Repo: `C:/Users/AlfiMuiz/portfolio-cyberpunk` (`git init` di Fase 0)
- Branch: `main`
- Commit terakhir: `552fe34 phase-0: preflight, project memory, env setup`
- Tidak ada `git push` tanpa permintaan user.
