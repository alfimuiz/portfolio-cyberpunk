# STATE

- **Fase aktif:** Fase 1 — Scaffold (selesai)
- **Waktu update terakhir:** 2026-12-03 05:10 SEAST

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

1. **Fase 2 — Fondasi desain:**
   - `lib/theme.ts`: konstanta `background/surface/foreground/muted/primary/accent/haze` (hex dari DESIGN.md) + `CHAKRA_PETCH`, `JETBRAINS_MONO`, `NOTO_SANS_JP`.
   - `app/globals.css`: ganti blok `:root`/`.dark` shadcn dengan token tema (hanya mode gelap), petakan `--background/--foreground/--card/--primary/--accent/--muted/--border/--ring/--radius` (radius kecil ≤4px), hapus blok `.dark`.
   - `app/layout.tsx`: ganti Geist → `Chakra_Petch` (400,500,600,700), `JetBrains_Mono` (400,500), `Noto_Sans_JP` (700) via `next/font/google`; metadata id-ID + OG.
   - `components/theme/*`: utilitas `glow`, `scanline overlay`, `hud-label`, plus varian `button/card/tag/nav` (rewrite `components/ui/button.tsx` ke token: `rounded-sm`, label HUD, focus ring cyan).
   - `content/site-content.ts`: seluruh teks situs; string data yang belum ada dari user dibiarkan kosong + `TODO(user)`.
   - Halaman uji sementara di `app/page.tsx` menampilkan palet, tipografi, tombol, kartu.
   - Grep warna: `grep -rInE "#[0-9a-fA-F]{3,8}|rgb\(|oklch\(" app components content lib --include="*.tsx" --include="*.ts" --include="*.css"` → hanya boleh muncul di `lib/theme.ts` dan `app/globals.css`.
2. Commit `phase-2: <ringkasan>`, tag `phase-2-done`, update STATE + LOG, lapor, berhenti.

## Status git

- Repo: `C:/Users/AlfiMuiz/portfolio-cyberpunk` (`git init` di Fase 0)
- Branch: `main`
- Commit terakhir: lihat `git log --oneline` (Fase 0: `552fe34`, `f6c5cc8`; Fase 1 menyusul)
- Tidak ada `git push` tanpa permintaan user.
