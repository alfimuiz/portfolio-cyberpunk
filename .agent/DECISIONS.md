# DECISIONS

Format: tanggal — keputusan — alasan.

## 2026-12-03

- **Lokasi proyek `C:/Users/AlfiMuiz/portfolio-cyberpunk`** — folder sudah ada (dibuat user) berisi `DESIGN.md` + `reference/` + `API_KEY_21ST.txt`; dipakai apa adanya, tidak dipindah.
- **`API_KEY_21ST` dipindahkan dari `API_KEY_21ST.txt` ke `.env.local`** — brief mewajibkan key hanya dibaca dari env dan tidak boleh berada di file yang ter-track git. Isi file asli dibiarkan ada tapi masuk `.gitignore` (`API_KEY_21ST.txt`), jadi tidak ikut ter-commit.
- **`node -v` = v26.13.1** — memenuhi syarat Node 20.9+ (LTS). `npm` 11.20.0, `git` 2.56.1.
- **Palet preloader memakai DEFAULT_PALETTE komponen** (`#040306`/`#22c8ff`/`#cdf6ff`/`#ff2742`/`#5c0820`) — nilainya identik dengan token bagian 3 prompt dan DESIGN.md, jadi tidak perlu override.
- **Kunci scroll di dalam `.nkp-dest`** (bukan `window`) — konsekuensi arsitektur yang harus ditangani di Fase 3: scroll listener, scroll-spy, progress bar, navigasi anchor (`scrollIntoView`), `scroll-behavior: smooth` pada `.nkp-dest`, serta uji elemen sticky/fixed. Bila (a)–(d) bermasalah, alternatif: render konten di luar komponen setelah `onComplete` — keputusan diambil saat Fase 3.
- **`reference/` tidak diubah** — DESIGN.md dan master prompt menyatakan preloader dipakai apa adanya tanpa mengubah timeline internal.

## 2026-12-03 — Fase 1

- **Scaffold di folder scratch lalu dipindah** — folder proyek tidak kosong (`.agent/`, `reference/`, `DESIGN.md`, `.env.local`), jadi `create-next-app` dijalankan di `AppData/Local/hermes/cache/scratch/portfolio-scaffold` lalu isinya dipindah ke root. Isi proyek lama tidak ditimpa.
- **Tanpa `src/`** — `--no-src-dir`, alias `@/*` → `./*` sesuai konvensi shadcn dan instruksi brief.
- **`reference/` di-exclude dari tsconfig + eslint** — file demo 21st.dev mengimpor `@/components/ui/neon-katakana-preloader` yang belum ada (TS2307) dan memicu 3 error `react-hooks/refs`. Kode vendored bukan app code; akan disalin ke `components/ui/` pada Fase 3 dan saat itu aturan berlaku untuk salinan tersebut.
- **shadcn `init` tanpa interaktif** — `-t next -b radix --css-variables --defaults` (style `radix-nova`). Versi shadcn terbaru memakai paket `cn` untuk `cn()` dan `radix-ui` sebagai satu paket; bukan versi `shadcn/ui` klasik. Token shadcn yang digenerate akan ditimpa total oleh token tema di Fase 2.
- **`lang="id"`** — isi situs Bahasa Indonesia (DESIGN.md / brief bagian 3).
- **Next.js 16.5.0 memakai Cache Components** (`cacheComponents: true`, `partialPrefetching: true`) — scaffold default; Components harus client-side bila interaktif.
- **README bawaan create-next-app dihapus** — akan ditulis ulang di Fase 9.

## 2026-12-03 — Fase 2

- **`Noto_Sans_JP` memakai `subsets: ["latin"]` + `preload: false`** — Google Fonts CSS untuk Noto Sans JP membagi CJK ke 124 slice `unicode-range`; di `next/font/google` tipe `subsets` hanya menerima `latin`/`cyrillic`/`vietnamese` namun seluruh `@font-face` slice CJK tetap dibundle otomatis oleh Next.js, dan `preload: false` mencegah browser mem-preload ratusan file woff2 pada initial load.
- **Mode gelap saja** — blok `.dark` di `app/globals.css` dihapus; `:root` langsung mengikat token cyberpunk DESIGN.md.
- **Varian komponen tema** — `button.tsx` direwrite ke token (radius 2px, label HUD uppercase tracking `0.24em`, min-h-11 / 44px touch target); ditambah `card.tsx`, `tag.tsx`, dan `components/theme/hud.tsx`.

## 2026-12-03 — Fase 3

- **Scroll di dalam `.nkp-dest` dipertahankan (tidak pakai fallback luar preloader)** — `SiteShell` (`components/site-shell.tsx`) menyediakan `useSiteScroll()` yang mengikat listener `scroll`, `progress`, `activeId` (scroll-spy), dan `scrollToId` (`scrollIntoView`) langsung ke `.nkp-dest`, plus `scroll-behavior: smooth` di CSS (dimatikan saat `prefers-reduced-motion: reduce`). Uji produksi membuktikan `sticky top-0` header dan `scrollIntoView` bekerja mulus (`headerTop: 0`, `projectsTop: 80`, `scrollTop: 1112`, `gate: open · 80%`).
- **Perbaikan lint React 19 pada `neon-katakana-preloader.tsx`** — 3 assignment ref saat render (`phaseRef`, `progressRef`, `onCompleteRef`) dipindahkan ke `React.useEffect` dan `eslint-disable-next-line` usang di baris 1003 dihapus agar lolos `eslint` tanpa mengubah logika timeline/canvas.
- **Catatan `prefers-reduced-motion` pada `neon-katakana-preloader.tsx`** — `.nkp-root` sudah menonaktifkan animasi grain/roll/haze/glitch, dan `.nkp-dest` mematikan `scroll-behavior: smooth`; durasi phase timeline bawaan (~3s, skip via tap/Enter/Space di akhir boot/lock) dipertahankan sesuai kode referensi.

## 2026-12-03 — Fase 4

- **`CyberpunkTerminalHero` di-drop, diganti hero orisinal (`components/sections/hero.tsx`)** — `npx shadcn@latest add "https://21st.dev/r/dhileepkumargm/cyberpunk-terminal-hero?api_key=$API_KEY_21ST"` gagal dengan `[This component is private]` (bukan akun berbayar / akses terbatas). Sesuai aturan bagian 5, dibuat hero terminal orisinal yang membaca langsung `SITE_CONTENT` dan mematuhi token DESIGN.md.
- **`CyberneticGridShader` di-scope ke `#hero` dan diwarnai ulang ke token** — versi registry bawaan memakai `position: fixed; width: 100vw; height: 100vh` dan warna magenta `vec3(1.0, 0.2, 0.8)` hardcoded; diadaptasi menjadi `absolute inset-0`, uniform warna diambil dari `THEME` (`background`, `primary`, `accent`, `foreground`), dan otomatis fallback ke `.haze-layer` + `.grid-layer` CSS bila WebGL gagal atau `prefers-reduced-motion: reduce`.
- **`@types/three` ditambahkan ke `devDependencies`** — diperlukan untuk TypeScript strict pada `components/cybernetic-grid-shader.tsx` (`three` sudah diizinkan di bagian 2).

## 2026-12-03 — Fase 5

- **`Cyberpunk Profile Card` di-drop, diganti kartu profil orisinal (`components/sections/about.tsx`)** — `npx shadcn@latest add "https://21st.dev/r/dev.yadhakim/cyberpunk-profile-card?api_key=$API_KEY_21ST"` gagal dengan `[Component not found]`; dibuat komponen orisinal yang membaca `SITE_CONTENT.identity` dan menampilkan `"belum diisi"` / `TODO(user)` untuk field kosong.
- **`SkillsSection` dibangun sebagai Bento Grid dari shadcn `Card` + `Tag` + `lucide-react` (`components/sections/skills.tsx`)** — tidak memuat gambar logo dari URL eksternal sesuai DESIGN.md, dan menampilkan state kosong `TODO(user)` ketika `SITE_CONTENT.skills` masih kosong.

## 2026-12-03 — Fase 6

- **`Cyberpunk Neon Folder` di-drop, diganti kartu folder neon orisinal (`components/sections/projects.tsx`)** — `npx shadcn@latest add "https://21st.dev/r/spydiecy/cyberpunk-neon-folder?api_key=$API_KEY_21ST"` gagal dengan `[Marketplace membership required]`. Dibuat `ProjectFolderCard` berbasis `<button>` native agar dapat diakses penuh lewat keyboard (Tab/Enter/Space) dan sentuh.
- **Detail proyek menggunakan shadcn `Dialog` (`components/ui/dialog.tsx`)** — diinstall lewat `npx shadcn@latest add dialog` dan diwarnai ulang ke token `DESIGN.md` (`bg-background/80`, `bg-surface`, `border-primary/40`, `glow-panel`, radius `rounded-md`, tombol tutup `44x44`); perubahan otomatis shadcn pada `components/ui/button.tsx` dikembalikan ke versi bertoken.
- **3 slot placeholder `TODO(user)` saat `SITE_CONTENT.projects` kosong** — memenuhi syarat tampilan minimal 3 proyek yang dapat dibuka tanpa mengarang data fiktif. Gambar proyek memakai `next/image` khusus path lokal `/projects/...` (tanpa hotlink).

## 2026-12-03 — Fase 7

- **Contact tanpa backend & tanpa tautan mati (`components/sections/contact.tsx`)** — ketika `email`, `github`, `linkedin`, atau `cvUrl` masih kosong (`TODO(user)`), dirender sebagai `Card` non-tautan bertanda `"belum diisi"` (bukan `href="#"`). Ikon `Github`/`Linkedin` tidak ada di `lucide-react@^1.86.0`, diganti `GitBranch` & `Globe`.
- **Aksen glitch khusus judul utama (`app/globals.css` `.title-glitch-hover`)** — `NeoGlitch` dan `GlitchCursor` (P2) di-drop agar tidak menambah bobot/mengganggu keterbacaan; sebagai gantinya judul `h1` hero memakai keyframe CSS ringan `@media (hover: hover) and (pointer: fine)` (nonaktif di sentuh dan `prefers-reduced-motion: reduce`).
