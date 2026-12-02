# COMPONENTS

| Nama | Author | URL | Lisensi | Dependensi | Status | File hasil |
| --- | --- | --- | --- | --- | --- | --- |
| Neon Katakana Preloader | 21st.dev / kedhareswer | https://21st.dev/@kedhareswer/components/neon-katakana-preloader | MIT | react saja | adapted (disalin dari `reference/`, 3 ref sync dipindah ke `useEffect`) | `components/ui/neon-katakana-preloader.tsx` |
| CyberpunkTerminalHero | 21st.dev / dhileepkumargm | https://21st.dev/@dhileepkumargm/components/cyberpunk-terminal-hero | — (private, akses ditolak) | — | dropped (diganti komponen orisinal sesuai token DESIGN.md) | `components/sections/hero.tsx` |
| Cyberpunk Profile Card | 21st.dev / dev.yadhakim | https://21st.dev/@dev.yadhakim/components/cyberpunk-profile-card | — (`[Component not found]` di registry) | — | dropped (diganti kartu profil orisinal sesuai token DESIGN.md) | `components/sections/about.tsx` |
| Cyberpunk Neon Folder | 21st.dev / spydiecy | https://21st.dev/@spydiecy/components/cyberpunk-neon-folder | — (`[Marketplace membership required]`) | `lucide-react` | dropped (diganti kartu folder neon orisinal + shadcn `Dialog`) | `components/sections/projects.tsx`, `components/ui/dialog.tsx` |
| Cybernetic Grid shader | 21st.dev / dhileepkumargm | https://21st.dev/@dhileepkumargm/components/cybernetic-grid-shader | tidak tercantum di registry (unknown) | `three`, `@types/three` | adapted (di-scope ke `#hero`, diwarnai ulang ke token `THEME`, tambah fallback CSS + `prefers-reduced-motion`) | `components/cybernetic-grid-shader.tsx` |
| Neon Flow | 21st.dev / kumail_ali_r | https://21st.dev/@kumail_ali_r/components/neon-flow | unknown | belum diketahui | planned (P1) | — |
| Interactive Tech Stack Bento Grid (hover effects) | shadcn Card + Tag + lucide-react | — (dibangun langsung per aturan bagian 5 / kuota P1) | MIT / Apache-2.0 (shadcn + lucide) | `lucide-react` | adapted (dibangun dari shadcn Card + Tag + lucide-react, tanpa logo URL luar) | `components/sections/skills.tsx` |
| NeoGlitch | 21st.dev / ruixen.ui | https://21st.dev/@ruixen.ui/components/neo-glitch | — | — | dropped (diganti `.title-glitch-hover` CSS khusus `h1` hero, hanya `@media (hover: hover) and (pointer: fine)` + nonaktif saat `prefers-reduced-motion`) | `app/globals.css`, `components/sections/hero.tsx` |
| GlitchCursor | 21st.dev / dhileepkumargm | https://21st.dev/@dhileepkumargm/components/glitch-cursor | — | — | dropped (opsional P2, tidak dipasang agar ringan & fokus keterbacaan) | — |

Catatan: komponen 21st.dev yang membawa warna sendiri wajib diwarnai ulang ke token bagian 3 sebelum dipakai. Batas install akun gratis ~2/hari per Desember 2026 — pasang P0 dulu; kalau habis, catat di `BLOCKERS.md` dan buat versi orisinal.

Kredit wajib dicantumkan di README dan footer kecil.
