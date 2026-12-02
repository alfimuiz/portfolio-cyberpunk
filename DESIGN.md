---
version: alpha
name: Cyberpunk Portfolio
description: Tema cyberpunk gelap bergaya HUD neon (cyan dan merah) untuk web portofolio mahasiswa Informatika.
colors:
  background: "#040306"
  surface: "#0b0a12"
  foreground: "#cdf6ff"
  muted: "#8fb4c0"
  primary: "#22c8ff"
  accent: "#ff2742"
  haze: "#5c0820"
typography:
  display:
    fontFamily: Chakra Petch
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Chakra Petch
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Chakra Petch
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.2
  body-md:
    fontFamily: Chakra Petch
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Chakra Petch
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.24em
  code:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.6
  jp-accent:
    fontFamily: Noto Sans JP
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.2
rounded:
  none: 0px
  sm: 2px
  md: 4px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 96px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 12px 20px
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 12px 20px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 24px
  tag:
    backgroundColor: transparent
    textColor: "{colors.muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  nav:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.label-md}"
    padding: 16px 24px
---

# DESIGN.md: Cyberpunk Portfolio

File ini adalah sumber kebenaran visual untuk web portofolio. Nilai di YAML bersifat normatif; teks di bawahnya menjelaskan cara memakainya. Jika ada hal yang tidak diatur di sini, pilih yang paling sesuai dengan suasana di bagian Overview, lalu catat keputusannya di `.agent/DECISIONS.md`.

## Overview

Suasananya seperti layar terminal di kota hujan malam hari: latar hampir hitam, garis tipis bercahaya, label HUD kecil berspasi, dan sentuhan huruf katakana. Kesan yang dituju: teknis, presisi, sedikit berbahaya, tapi tetap rapi dan mudah dibaca. Ini portofolio akademik, jadi keterbacaan dan isi lebih penting daripada efek.

Referensi utama: komponen Neon Katakana Preloader. Palet situs sama persis dengan palet bawaan komponen itu.

## Colors

- **background** `#040306`: latar semua halaman. Hanya mode gelap, tidak ada mode terang.
- **surface** `#0b0a12`: kartu, panel, navbar.
- **foreground** `#cdf6ff`: teks utama dan judul.
- **muted** `#8fb4c0`: teks sekunder, label, tag.
- **primary** `#22c8ff` (cyan): link, fokus, tombol utama, garis aktif, glow. Ini satu-satunya aksen dominan.
- **accent** `#ff2742` (merah): label kecil, penanda status, ghost glitch, garis pemisah tertentu. Hemat; jangan dipakai untuk paragraf.
- **haze** `#5c0820`: gradien merah gelap di dasar layar atau di belakang hero. Hanya sebagai latar, tidak untuk teks.

Proporsi kasar per layar: sekitar 85% netral gelap, 10% cyan, 5% merah. Hanya dua hue aksen (cyan dan merah). Tidak ada ungu, magenta, hijau neon, atau gradien pelangi. Border memakai primary dengan alpha 20-30%.

Kontras terhadap background (hitungan WCAG kasar, verifikasi ulang dengan tool): foreground dan muted di atas 9:1, primary sekitar 10:1, accent sekitar 5.5:1. Teks berukuran kecil jangan memakai accent kalau di atas surface yang lebih terang.

## Typography

- **Chakra Petch** untuk heading dan body (heading 600/700, body 400/500).
- **JetBrains Mono** untuk label HUD, tag, kode, dan angka. Label selalu huruf kapital dengan letter-spacing lebar (`label-md`).
- **Noto Sans JP** (700) hanya untuk kata katakana atau aksen kecil, bukan untuk teks isi.
- Semua font dimuat lewat `next/font/google` dengan fallback stack. Jangan memuat font dari tag link eksternal.
- Skala: `display` hanya untuk hero, `headline-lg` untuk judul section, `headline-md` untuk judul kartu, `body-md` untuk isi, `body-sm` untuk keterangan.
- Jangan membuat heading berukuran sangat besar di layar kecil; batasi dengan `clamp()`.

## Layout

- Satu halaman, mobile-first, mulai dari lebar 360px. Lebar konten maksimum sekitar 72rem, di tengah.
- Spasi memakai kelipatan 4px dari skala `spacing`. Jarak antar section `section` (96px, dikurangi di layar kecil).
- Urutan section: Hero, About, Skills, Projects, Contact, Footer.
- Grid kartu: 1 kolom di mobile, 2 di tablet, 3 di desktop. Jangan menaruh lebih dari satu elemen animasi berat dalam satu viewport.
- Target sentuh minimal 44px.

## Elevation & Depth

Kedalaman dibuat dengan cahaya, bukan bayangan jatuh. Tidak ada `box-shadow` gelap bergaya material.

- Glow hanya untuk elemen primer atau interaktif: judul section, tombol, kartu saat hover atau fokus. Paragraf dan teks panjang tidak boleh glow.
- Lapisan latar yang boleh: haze merah di dasar, grid atau partikel pada hero (maksimal satu canvas atau WebGL berat dalam satu viewport), overlay scanline dan grain sangat tipis (opasitas 0.06 ke bawah).
- Garis 1px dengan warna primary beralpha membedakan panel dari latar.

## Shapes

- Sudut tegas: radius 0-4px (`rounded`). Tidak ada bentuk pil atau lingkaran besar, kecuali avatar atau indikator kecil.
- Garis tipis 1px. Boleh memakai pojok bersiku atau bracket (`[ ]`) sebagai hiasan HUD, dibuat dengan CSS, bukan gambar.

## Motion

- Masuk halaman: fade atau slide pendek (200-400ms, easing keluar yang halus). Glitch hanya muncul singkat dan jarang, bukan loop terus-menerus.
- Maksimal satu animasi tak berhenti per section.
- Hormati `prefers-reduced-motion`: matikan glitch, kursor kustom, partikel, dan animasi non-esensial; ganti dengan keadaan statis.
- Preloader memakai komponen referensi apa adanya; jangan mengubah timeline internalnya.

## Components

- **button-primary**: latar cyan, teks gelap, label HUD. Hover: glow cyan. Fokus: ring cyan 2px yang jelas.
- **button-ghost**: transparan, teks dan border 1px cyan beralpha. Hover: isi cyan beralpha rendah.
- **card**: surface, border 1px primary beralpha, padding 24px. Hover atau fokus: border menguat dan glow tipis. Judul kartu memakai `headline-md`.
- **tag**: kotak kecil tanpa isi, teks muted, border 1px. Dipakai untuk stack teknologi.
- **nav**: menempel di atas, latar background, label HUD, link aktif ditandai garis cyan di bawahnya. Tanpa ikon logo dari gambar luar.
- **hud-label**: teks `label-md` kapital berspasi, warna muted atau accent, dipakai untuk penanda seperti nomor section atau status.
- Ikon dari `lucide-react`. Jangan memuat gambar atau logo dari URL luar; simpan aset di `public/`.

## Do's and Don'ts

Do:
- Ambil semua warna dari token (`lib/theme.ts` dan CSS variables di `globals.css`).
- Warnai ulang komponen pihak ketiga (21st.dev dan lainnya) ke token di atas sebelum dipakai.
- Pertahankan kontras dan fokus keyboard yang jelas.
- Gunakan teks Bahasa Indonesia untuk isi situs dan data asli dari user.

Don't:
- Menulis hex, rgb, atau kelas warna Tailwind bawaan (mis. `purple-500`) langsung di komponen.
- Menambah hue ketiga, mode terang, atau gradien pelangi.
- Memberi glow pada paragraf, atau menumpuk beberapa efek berat di satu layar.
- Memakai lorem ipsum atau konten karangan.
- Mengubah palet, font, atau gaya tanpa persetujuan user.

## Catatan implementasi untuk agent

- Sumber token di kode: `lib/theme.ts` (konstanta) dan `app/globals.css` (CSS variables). Keduanya harus identik dengan YAML di atas; jika ada selisih, YAML menang.
- Pemeriksaan wajib akhir tiap fase: grep untuk hex, rgb, dan kelas warna Tailwind bawaan di luar dua file token. Hasilnya harus kosong.
- Komponen Neon Katakana Preloader menerima warna sebagai string literal (bukan CSS variable), jadi ambil nilainya dari `lib/theme.ts`.
