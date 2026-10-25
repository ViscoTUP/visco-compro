# Kartu Tugas — Company Profile Visco

Versi 1.0 (siap-agen). Satu kartu = satu PR kecil (≤ 400 baris). Dihasilkan dari sumber data yang sama dengan backlog.

## Cara Memakai Kartu
1. Baca `AGENTS.md` di repo `visco-compro`, `STANDAR-KODE.md`, dan bagian `PRD-compro.md`/dokumen yang dirujuk kartu.
2. Tulis rencana singkat di awal PR (berkas, tes, risiko). Kerjakan **hanya** kartu ini.
3. Bila ada ambiguitas/pertentangan: **berhenti** dan tulis `SPEC-GAP` di PR. Jangan menebak.
4. Jalankan `pnpm verify` sampai hijau. Lampirkan ringkasan.
5. Tandai jalur panas (autentikasi, otorisasi, kunci modul, impor roster, penghapusan data, CMS/akses editor) untuk review manusia kedua.

## Templat Kartu (untuk kartu tambahan)
```
### <ID> — <judul>
Pemilik · Rilis · Ukuran · Jadwal
Dependensi · Rujukan spesifikasi (AC/BR/API)
Area kode · Kerjakan (3-5 poin) · Tes wajib · Selesai bila
```

---

### C0-1 — Repo Astro, struktur, TypeScript strict, lint, format, knip, CI `verify`, konteks agen
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S0
- **Dependensi:** —
- **Rujukan spesifikasi:** STANDAR-KODE 10,11; AGENTS.md
- **Area kode:** `repo root; src/{pages,components,layouts,content,lib,styles}`
- **Kerjakan:**
  - Inisialisasi Astro 6.x dengan pnpm, Node 24; patok versi
  - Pasang AGENTS.md dan GEMINI.md dari `repo-templates/compro`; salin docs/spec
  - Gerbang `pnpm verify` dan CI
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C0-2 — Token desain Tailwind 4, font Montserrat+Inter, komponen dasar (Button, Badge, Card, Container, Section)
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S0
- **Dependensi:** C0-1
- **Rujukan spesifikasi:** AC-CP-UI-01..03; DESIGN.md
- **Area kode:** `src/styles; src/components/ui`
- **Kerjakan:**
  - Terjemahkan token DESIGN.md; tanpa dark mode
  - Font di-host sendiri/subset dengan fallback; anggaran JS ≤30 KB gzip
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C0-3 — Skema konten Keystatic (paths, team, faq, site), data awal berpenanda placeholder, validasi
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S0–S1
- **Dependensi:** C0-1
- **Rujukan spesifikasi:** PRD-compro 6
- **Area kode:** `src/content; keystatic.config.ts`
- **Kerjakan:**
  - Koleksi sesuai PRD-compro bagian 6.1 dengan validasi tipe
  - Data awal berisi penanda `[ISI]` untuk dicek skrip
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C0-4 — Skrip `check:placeholders` dan Lighthouse CI di gerbang `verify`
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** S (≈4.5 jam) · **Jadwal indikatif:** S1
- **Dependensi:** C0-3
- **Rujukan spesifikasi:** AC-CP-REL-01,02
- **Area kode:** `scripts/; CI`
- **Kerjakan:**
  - Build produksi gagal bila ada `[ISI]` di konten
  - Lighthouse CI dengan ambang PRD-compro bagian 8
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C1-1 — Layout dasar, Navbar sticky, menu mobile, footer
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S1
- **Dependensi:** C0-2
- **Rujukan spesifikasi:** AC-CP-NAV-01..04
- **Area kode:** `src/layouts; src/components`
- **Kerjakan:**
  - Navbar dengan tautan seksi dan tombol Masuk LMS (dari `LMS_URL`)
  - Menu hamburger yang dapat diakses keyboard
  - Footer dari konten situs
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C1-2 — Seksi Hero (judul bergradasi, dua CTA, visual V+orbit SVG)
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S1
- **Dependensi:** C1-1, C0-3
- **Rujukan spesifikasi:** AC-CP-HOME-01
- **Area kode:** `src/components/home`
- **Kerjakan:**
  - SVG dekoratif ringan; `prefers-reduced-motion`
  - Teks dari konten situs
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C1-3 — Seksi Tentang, 4 kartu Path, Cara Bergabung (+ aturan pendaftaran), Tim, FAQ, CTA akhir
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** L (≈30 jam) · **Jadwal indikatif:** S1–S2
- **Dependensi:** C1-1, C0-3
- **Rujukan spesifikasi:** AC-CP-HOME-02..08
- **Area kode:** `src/components/home`
- **Kerjakan:**
  - Seksi sesuai PRD-compro 5
  - FAQ accordion semantik dan dapat dioperasikan keyboard
  - Foto tim dioptimasi; tampil hanya bila `consent=true`
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C2-1 — Templat halaman path dan 4 halaman dari konten
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S2
- **Dependensi:** C1-1, C0-3
- **Rujukan spesifikasi:** AC-CP-PATH-01..04
- **Area kode:** `src/pages/path/[slug].astro`
- **Kerjakan:**
  - Empat halaman statis dari koleksi `paths`
  - Tombol Masuk LMS; tanpa harga, durasi, atau level
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C2-2 — Halaman 404 dan kebijakan privasi compro (statis)
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** S (≈4.5 jam) · **Jadwal indikatif:** S1
- **Dependensi:** C1-1
- **Rujukan spesifikasi:** AC-CP-PRV-01
- **Area kode:** `src/pages`
- **Kerjakan:**
  - Halaman 404 ramah; halaman privasi: tanpa data pribadi, analitik tanpa cookie
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C3-1 — SEO: metadata, Open Graph, sitemap, robots, JSON-LD Organization
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S1
- **Dependensi:** C1-1
- **Rujukan spesifikasi:** AC-CP-SEO-01..03
- **Area kode:** `src/lib/seo; src/pages`
- **Kerjakan:**
  - Judul/deskripsi unik per halaman; OG image statis
  - `sitemap.xml` dan `robots.txt`
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C3-2 — Performa: optimasi gambar, anggaran JS, pemuatan font
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** S (≈4.5 jam) · **Jadwal indikatif:** S2
- **Dependensi:** C1-3
- **Rujukan spesifikasi:** AC-CP-PERF-01
- **Area kode:** `src/components; astro.config`
- **Kerjakan:**
  - Gambar via astro:assets (WebP/AVIF, ukuran responsif, lazy)
  - Periksa anggaran JS dan LCP
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C3-3 — Aksesibilitas: kontras, fokus, struktur heading, reduced motion + uji
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S3
- **Dependensi:** C1-3, C2-1
- **Rujukan spesifikasi:** AC-CP-A11Y-01..03
- **Area kode:** `src/components`
- **Kerjakan:**
  - Audit axe/Lighthouse; perbaiki sampai ≥95
  - Uji keyboard penuh
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C3-4 — Header keamanan (`_headers`) dan CSP
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** S (≈4.5 jam) · **Jadwal indikatif:** S2
- **Dependensi:** C1-1
- **Rujukan spesifikasi:** AC-CP-SEC-01
- **Area kode:** `public/_headers`
- **Kerjakan:**
  - HSTS, CSP, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C4-1 — Keystatic mode GitHub + adapter Cloudflare (hanya rute admin server-rendered) + akses editor + alur branch/PR
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** L (≈30 jam) · **Jadwal indikatif:** S3–S4
- **Dependensi:** C0-3
- **Rujukan spesifikasi:** AC-CP-CMS-01..04
- **Area kode:** `astro.config; keystatic.config.ts; src/pages/keystatic`
- **Kerjakan:**
  - Verifikasi dokumentasi Keystatic/Astro/Cloudflare versi terpasang
  - Halaman publik tetap prerender; admin dilindungi login GitHub
  - Perubahan konten masuk cabang `content/*` dan digabung lewat PR
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C4-2 — Panduan CMS untuk PIC konten
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** S (≈4.5 jam) · **Jadwal indikatif:** S4
- **Dependensi:** C4-1
- **Rujukan spesifikasi:** AC-CP-CMS-05
- **Area kode:** `docs/panduan-cms.md`
- **Kerjakan:**
  - Langkah mengubah teks, FAQ, tim, foto; alur PR; cara menandai selesai
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C4-3 — Analitik Cloudflare Web Analytics (hanya produksi), tanpa banner cookie
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** S (≈4.5 jam) · **Jadwal indikatif:** S4
- **Dependensi:** C5-1
- **Rujukan spesifikasi:** AC-CP-ANL-01
- **Area kode:** `src/layouts`
- **Kerjakan:**
  - Sisipkan beacon hanya saat `PUBLIC_ANALYTICS_TOKEN` ada dan produksi
  - Dokumentasikan metrik: kunjungan, halaman, klik Masuk LMS
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C5-1 — Domain, DNS, proyek Cloudflare (Workers Static Assets), HTTPS, deploy otomatis dari main
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S4
- **Dependensi:** C0-1
- **Rujukan spesifikasi:** AC-CP-REL-03
- **Area kode:** `deploy/; CI`
- **Kerjakan:**
  - Domain atas nama organisasi; dua orang punya akses
  - Deploy otomatis dari `main` setelah `verify` hijau; verifikasi produk hosting terbaru
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C5-2 — Isi konten final oleh PIC (visi, misi, path, tim+izin foto, FAQ, kontak)
- **Pemilik:** Galang · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S4
- **Dependensi:** C4-2, C2-1
- **Rujukan spesifikasi:** AC-CP-REL-01
- **Area kode:** `src/content`
- **Kerjakan:**
  - Koordinasi PIC per path dan PIC compro; hapus semua `[ISI]`
  - Catat izin foto tim
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi

### C5-3 — UAT oleh pengurus dan tim, perbaikan, rilis
- **Pemilik:** Khotir · **Rilis:** R1 (Must) · **Ukuran:** M (≈15 jam) · **Jadwal indikatif:** S4
- **Dependensi:** C3-3, C5-1, C5-2, C4-3, C3-4, C3-2, C3-1, C4-1, C0-4, C2-2
- **Rujukan spesifikasi:** AC-CP-REL-01..05
- **Area kode:** `-`
- **Kerjakan:**
  - Jalankan semua AC; perbaiki blocker
  - Rilis dan periksa tautan Masuk LMS
- **Tes wajib:** nama tes memuat ID AC yang dirujuk; tes negatif otorisasi bila menyentuh data pengguna
- **Selesai bila:** `pnpm verify` hijau; PR ≤ 400 baris; daftar periksa `STANDAR-KODE.md` bagian 9 terisi
