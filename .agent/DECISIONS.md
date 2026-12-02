# DECISIONS

Format: tanggal — keputusan — alasan.

## 2026-12-03

- **Lokasi proyek `C:/Users/AlfiMuiz/portfolio-cyberpunk`** — folder sudah ada (dibuat user) berisi `DESIGN.md` + `reference/` + `API_KEY_21ST.txt`; dipakai apa adanya, tidak dipindah.
- **`API_KEY_21ST` dipindahkan dari `API_KEY_21ST.txt` ke `.env.local`** — brief mewajibkan key hanya dibaca dari env dan tidak boleh berada di file yang ter-track git. Isi file asli dibiarkan ada tapi masuk `.gitignore` (`API_KEY_21ST.txt`), jadi tidak ikut ter-commit.
- **`node -v` = v26.13.1** — memenuhi syarat Node 20.9+ (LTS). `npm` 11.20.0, `git` 2.56.1.
- **Palet preloader memakai DEFAULT_PALETTE komponen** (`#040306`/`#22c8ff`/`#cdf6ff`/`#ff2742`/`#5c0820`) — nilainya identik dengan token bagian 3 prompt dan DESIGN.md, jadi tidak perlu override.
- **Kunci scroll di dalam `.nkp-dest`** (bukan `window`) — konsekuensi arsitektur yang harus ditangani di Fase 3: scroll listener, scroll-spy, progress bar, navigasi anchor (`scrollIntoView`), `scroll-behavior: smooth` pada `.nkp-dest`, serta uji elemen sticky/fixed. Bila (a)–(d) bermasalah, alternatif: render konten di luar komponen setelah `onComplete` — keputusan diambil saat Fase 3.
- **`reference/` tidak diubah** — DESIGN.md dan master prompt menyatakan preloader dipakai apa adanya tanpa mengubah timeline internal.
