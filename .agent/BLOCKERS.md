# BLOCKERS

## Jawab user (Fase 0, 2026-12-03)

- ✅ Palet & tipografi DESIGN.md dipakai apa adanya (cyan `#22c8ff` + merah `#ff2742`, Chakra Petch / JetBrains Mono / Noto Sans JP).
- ✅ Kata preloader default: word `ポートフォリオ`, label `portfolio`, caption `open`, kicker `アルフィ / alfi-os`.
- ✅ Hosting: **Vercel** (deploy hanya bila user meminta; tanpa `git push`).
- ⏭️ Data konten (nama, bio, proyek, kontak, skill) — user memilih "Skip dulu".

## TODO(user) — masih menunggu

- [x] Nama panggilan + nama lengkap (`ALFI MUIZ`), prodi (`Informatika (Semester 7)`), fakultas (`Fakultas Sains dan Teknologi`), universitas (`Universitas Islam Negeri Sultan Maulana Hasanuddin Banten`)
- [x] Tagline & bio singkat (disesuaikan dari data akademik user)
- [x] Daftar skill (stack nyata yang dipakai di proyek) & Proyek 01 (`Web Portofolio Akademik Cyberpunk`)
- [ ] Proyek 02–03+: menunggu proyek tambahan / konfirmasi `SIMMAGANG` + screenshot lokal `public/projects/`
- [x] Kontak email (`alfimuiz5@gmail.com`)
- [ ] Kontak GitHub URL, LinkedIn URL, dan CV (`public/cv.pdf` / URL) — masih kosong agar tidak mengarang tautan

**Perilaku sampai data masuk:** teks placeholder di `content/site-content.ts` ditandai `TODO(user)` per item dan terdaftar di sini. Tidak ada lorem ipsum dan tidak ada data karangan (nama orang, email, repo, URL proyek) — string data yang belum ada dibiarkan kosong dan ditampilkan sebagai "belum diisi" di UI, bukan diisi tebakan.

## Hambatan teknis

_(kosong — tidak ada hambatan saat Fase 0)_

## Catatan

- `API_KEY_21ST` dipindah ke `.env.local` (di-`gitignore`). Batas install harian akun 21st.dev gratis reportedly ~2/hari per Desember 2026 — cek saat Fase 4/5, kalau habis catat di sini.
- Proyek `portofolio-tata-surya` yang sudah ada (Vite + React + three) **bukan** bagian dari proyek ini; hanya relevan sebagai referensi gaya, tidak boleh dipakai ulang diam-diam tanpa izin user.
