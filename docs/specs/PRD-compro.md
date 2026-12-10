# PRD & Spesifikasi Teknis — Company Profile Visco (`visco-compro`, v2.0)

| Item | Isi |
|---|---|
| Versi | **2.0** (hasil konsolidasi `/grill-with-docs` + riset 11 website) |
| Owner | Galang (Kepala Tim Teknikal Visco) |
| Pelaksana Compro | Galang, Khotir (desain Hi-Fi Figma dikerjakan sebelum pemecahan tiket `/to-tickets`) |
| Dokumen Pasangan | [GLOSSARY.md](../../GLOSSARY.md) · [DESIGN-COMPRO.md](../design/DESIGN-COMPRO.md) · [BRAND-GUIDELINES.md](../brand/BRAND-GUIDELINES.md) · [CONTENT-STRATEGY.md](../brand/CONTENT-STRATEGY.md) · [STANDAR-KODE.md](./STANDAR-KODE.md) |
| Dokumen LMS | Terpisah di repo `visco-lms` |

> Agen tidak boleh menambah fitur, halaman, atau klaim di luar spesifikasi ini. Ketidakjelasan dilaporkan sebagai `SPEC-GAP`.

---

## 1. Problem Statement
Mahasiswa Prodi S1 Teknik Informatika Telkom University Purwokerto masih banyak yang awam terhadap literasi dan potensi AI—atau memakai AI secara asal tanpa memahami fondasi desain dan rekayasa perangkat lunak. Saat ini **Visco** belum memiliki situs **Compro** publik yang jelas, terpercaya, dan bebas dari pola desain "AI slop" untuk menjelaskan filosofi belajar, memetakan keempat **Path**, menampilkan **Pengurus** dan **Karya** nyata, serta mengarahkan mahasiswa ke **LMS**.

## 2. Solution
Membangun **Compro** statis berkecepatan tinggi (`visco-compro`) menggunakan Astro 6 + Tailwind CSS 4 di Cloudflare Workers Static Assets dengan desain "Modern Builder / Craft Tech", copywriting Bahasa Indonesia *"kamu"* yang lugas, 4 **Path** terstruktur (*Fondasi → Praktik → Akselerasi AI & Karya*), showcase **Karya** opsional, serta kontrol status pendaftaran (`registrationOpen`) agar pengalaman pengunjung tetap utuh baik saat **LMS** sudah siap maupun saat **Batch** sedang tutup.

---

## 3. User Stories

1. Sebagai calon **Peserta** (mahasiswa Teknik Informatika TUP), saya ingin langsung memahami pendekatan "Fondasi dulu, lalu akselerasi AI" di halaman utama, sehingga saya tahu Visco bukan sekadar tempat copy-paste prompt.
2. Sebagai calon **Peserta**, saya ingin membandingkan keempat **Path** (`UI/UX`, `Web Development`, `Mobile Development`, `AI`) secara interaktif di beranda dan membaca rincian silabus 3 lapis + hasil akhir + prasyarat di halaman detailnya, sehingga saya bisa memilih **Path** yang tepat.
3. Sebagai calon **Peserta**, saya ingin melihat alur cara bergabung beserta aturan persetujuan **Batch** dan kebolehan mengikuti lebih dari satu **Path**, sehingga saya tidak bingung saat mendaftar.
4. Sebagai mahasiswa yang datang dari bio Instagram `@visco.tup` di ponsel (`390px`), saya ingin situs terasa mulus seperti aplikasi mobile (tanpa zoom tak sengaja, tanpa hover nyangkut, tanpa teks terpotong), sehingga nyaman dibaca dalam satu genggaman.
5. Sebagai pengunjung atau calon mitra, saya ingin melihat **Karya** nyata anggota (jika sudah tersedia) dan daftar **Pengurus** beserta status kejelasan bahwa Visco adalah komunitas mahasiswa (bukan situs resmi institusi kampus), sehingga saya percaya dengan kredibilitas Visco.
6. Sebagai **Pengurus** atau pengelola konten, saya ingin mengubah data situs, keempat **Path**, daftar **Pengurus**, **Karya**, dan **FAQ** lewat berkas konten tervalidasi skema di `src/content/` melalui GitHub PR, sehingga situs aman tanpa mengelola server CMS atau database.
7. Sebagai pengunjung yang memperhatikan privasi, saya ingin yakin bahwa Compro tidak memasang formulir pengumpul data maupun cookie pelacak, sehingga saya bisa menjelajah dengan aman.

---

## 4. Struktur Rute & Yang Tidak Ada di Compro

### Rute Situs
```text
/                       Beranda (8 seksi: Navbar, Hero, Pendekatan, 4 Path Tabs, Karya [opsional], Cara Gabung, FAQ, CTA + Footer)
/pengurus               Halaman Pengurus & Mentor dengan filter divisi/Path
/path/ui-ux             Halaman detail Path UI/UX Design
/path/web-development   Halaman detail Path Web Development
/path/mobile-development Halaman detail Path Mobile Development
/path/ai                Halaman detail Path Applied AI Engineering
/kebijakan-privasi      Pernyataan privasi statis dan penjelasan pemrosesan data /daftar
/daftar                 Halaman pendaftaran Anggota/Peserta & Pengurus (dual-mode: closed | peserta | pengurus)
/404                    Halaman tidak ditemukan yang ramah
/sitemap.xml            Peta situs publik otomatis
/robots.txt             Mengizinkan indeks semua halaman publik
```

### Out of Scope (Dilarang di `visco-compro`)
Login/akun, materi belajar, atau progres modul (itu di `visco-lms`); runtime SSR Keystatic (`/keystatic`); blog; halaman event; penyimpanan database atau cookie pelacak pengunjung di Compro (hanya halaman `/daftar` yang meneruskan kiriman pendaftaran ke Google Drive & Google Sheets privat Pengurus lewat Worker `POST /api/daftar` + Turnstile); multi-bahasa; dark mode; harga, durasi kaku, level angka, kuota; testimoni atau statistik karangan; dan klaim sebagai situs resmi kampus atau memakai SSO kampus.

---

## 5. Kriteria Penerimaan (Acceptance Criteria)

### Navigasi & Footer
| ID | Kriteria |
|---|---|
| `AC-CP-NAV-01` | Navbar sticky berisi mark logo Visco, tautan navigasi (`Cara Belajar`, `Path`, `Cara Gabung`, `FAQ`, dan `/pengurus`), avatar inisial ringkas Pengurus di desktop, serta tombol utama `Daftar Anggota` (menuju Google Form resmi saat `memberRecruitmentOpen = true`, atau `"Pantau Oprec @visco.tup"` saat `false`). Tautan `Masuk LMS` (`LMS_URL` + UTM saat `registrationOpen = true`) tersedia di seksi `#path`, `#cara-gabung`, dan `/path/<slug>`. |
| `AC-CP-NAV-02` | Di layar `< 768px`, navbar menjadi menu mobile dengan target sentuh ≥ `44×44 px`, dapat dibuka/tutup dengan keyboard (`Escape`/tombol), dan otomatis menutup saat tautan dipilih. |
| `AC-CP-NAV-03` | Tautan seksi menggulir halus (mematuhi `prefers-reduced-motion`) dan memindahkan fokus secara aksesibel ke seksi tujuan. |
| `AC-CP-NAV-04` | Footer menampilkan logo, deskripsi singkat komunitas (*"Komunitas belajar & berkarya mahasiswa S1 Teknik Informatika—dari fondasi engineering hingga akselerasi AI."*), kolom `Navigasi`, `Program Path`, `Komunitas & Legal` (`@visco.tup`, email, `bif-visco.pwt.ac.id`, `/kebijakan-privasi`), baris hak cipta `© 2026 Visco TUP. All rights reserved.`, dan keterangan afiliasi `S1 Teknik Informatika · Telkom University Purwokerto`. |

### Beranda & Halaman Path
| ID | Kriteria |
|---|---|
| `AC-CP-HOME-01` | **Hero:** pil `S1 TEKNIK INFORMATIKA · TELKOM UNIVERSITY PURWOKERTO`, H1 *two-tone* terpusat bergaya *Tactile Campus Builder* dengan token inline UI asli (chip `4 Path` & status oprec/inisial Pengurus tanpa foto stok/statistik palsu), subjudul `≤ 62ch`, dua CTA (`Daftar Anggota`/fallback & `Jelajahi 4 Path`), strip 4 Path blueprint, serta animasi masuk GSAP selektif bebas preloader agar LCP langsung tampil. |
| `AC-CP-HOME-02` | **Pendekatan Belajar:** tata letak *Pinned Chapters* 2 kolom (kiri: narasi 3 tahap `01 Fondasi dulu`, `02 Praktik terarah`, `03 Akselerasi AI & Karya` + visi & misi; kanan: pratinjau stage UI sinkron ter-*pin* di desktop via GSAP `ScrollTrigger`, dan list statis rapi di mobile / `prefers-reduced-motion`). |
| `AC-CP-HOME-03` | **Eksplorasi 4 Path:** tab interaktif 4 Path urut `order` (4 tab sejajar desktop, grid `2×2` mobile) dengan pola `role="tablist"`/`tab`/`tabpanel` aksesibel keyboard; menampilkan ringkasan `≤ 140` karakter, 3 lapis kurikulum, hasil akhir, prasyarat ringkas, dan link ke `/path/<slug>`. |
| `AC-CP-HOME-04` | **Showcase Karya (opsional):** merender kartu **Karya** nyata hanya jika koleksi `projects` memiliki ≥ 1 item valid; bila kosong, seluruh seksi tidak dirender. |
| `AC-CP-HOME-05` | **Cara Bergabung:** daftar bernomor 3 langkah dengan pemisah garis tipis + kartu prasyarat ringkas (khusus mahasiswa aktif S1 Teknik Informatika TUP, gratis, boleh > 1 Path) berisi tombol `Daftar Anggota` (Google Form saat dibuka / fallback `@visco.tup`) serta tautan opsional `Masuk LMS` ketika `registrationOpen = true`. |
| `AC-CP-HOME-06` | **FAQ:** accordion semantik (`button` + `aria-expanded` + panel), dapat dioperasikan keyboard, mendukung satu atau banyak terbuka sekaligus. |
| `AC-CP-HOME-07` | **CTA Akhir:** blok berlatar `--gradient-brand-dark` (`#1135A7` → `#1B4EF5`) dengan teks putih kontras ≥ `4,5:1` dan CTA utama. |
| `AC-CP-TEAM-01` | **Halaman `/pengurus`:** menampilkan susunan **Pengurus** & **Mentor** berdasarkan peran dan divisi dengan filter kategori (`Semua`, `Inti`, `UI/UX`, `Web Dev`, `Mobile Dev`, `Applied AI`, `Partnership`, `Media Creative`, `Funding`): (1) 3 Lead bidang utama (urutan: Administrasi & Funding, Partnership & Media Creative, Teknikal), (2) Sekretaris & Bendahara, (3) Divisi Teknikal 4 Path (Manager & Staff sebagai perancang kurikulum + Mentor), (4) Divisi Partnership, Media Creative, & Funding (masing-masing Manager & Staff). Ditautkan dari Navbar & Footer. |
| `AC-CP-TEAM-02` | Kartu pada `/pengurus` tampil ringkas: menampilkan nama, jabatan (`role`), serta divisi/Path (cakupan bidang singkat `scope?` opsional pada kartu Lead tanpa paragraf jobdesk panjang). Foto tampil **hanya** bila `consent = true`; selain itu menampilkan inisial dalam lingkaran berlatar kontras aman. |
| `AC-CP-PATH-01` | 4 halaman statis dibangun dari koleksi `paths` (`ui-ux`, `web-development`, `mobile-development`, `ai`). Slug tak dikenal menampilkan `/404`. |
| `AC-CP-PATH-02` | Setiap halaman Path memuat pengantar Path, blok preview **"Yang Akan Kamu Bangun"** tepat di bawah deskripsi (cuplikan mockup/screenshot antarmuka proyek nyata Path tanpa foto stok), rincian 3 lapis (*Fondasi*, *Praktik*, *Akselerasi AI*), *Hasil Akhir*, *Tools yang Dipakai*, *Skill Dasar Minimal*, catatan *"Jadwal Batch diumumkan di LMS"*, dan CTA utama. Tanpa harga, kuota, atau testimoni karangan. |

### Privasi, SEO, Performa, Aksesibilitas, Mobile-Native, Keamanan & Konten
| ID | Kriteria |
|---|---|
| `AC-CP-PRV-01` | `/kebijakan-privasi` menyatakan Compro tidak menyimpan data di database internal maupun cookie pelacak; hanya halaman `/daftar` yang meneruskan data pendaftaran resmi (identitas, berkas KTM, bukti follow IG, dan CV Pengurus) melalui Cloudflare Worker + Turnstile ke Google Drive & Google Sheets privat Pengurus Visco. |
| `AC-CP-REG-01` | `/daftar` menyesuaikan form berdasarkan `recruitmentMode` (`closed \| peserta \| pengurus`), memvalidasi email `@student.telkomuniversity.ac.id`, NIM `8–15` digit, Angkatan `2022–2026`, foto KTM + screenshot follow `@visco.tup` (`JPG/PNG/WebP`, `≤ 2 MB`), serta khusus mode `pengurus` mewajibkan Divisi, Motivasi (`≤ 300` huruf), CV (`PDF`, `≤ 2 MB`, nama `cv_<nama lengkap>.pdf`), dan Portofolio opsional. |
| `AC-CP-REG-02` | Pengiriman `/daftar` melewati seam `RegistrationGateway` ke `POST /api/daftar` + verifikasi Turnstile, menolak duplikat NIM/email, mengunggah berkas ke Google Drive privat, dan menulis baris berstatus `Pending` ke tab `Pendaftar Peserta` atau `Pendaftar Pengurus` tanpa mengalihkan pelamar ke Google Sheets. |
| `AC-CP-SEO-01` | Setiap halaman punya `<title>` dan `<meta name="description">` unik, `<html lang="id">`, canonical URL dari `SITE_URL`, Open Graph, dan Twitter Card. |
| `AC-CP-SEO-02` | `sitemap.xml` memuat seluruh rute publik; `robots.txt` mengizinkan indeks halaman publik. |
| `AC-CP-SEO-03` | JSON-LD `Organization` di beranda; tepat satu `<h1>` per halaman dengan urutan heading valid. |
| `AC-CP-PERF-01` | Total JS klien `≤ 55 KB` gzip dengan pemuatan dinamis GSAP + `ScrollTrigger` hanya di desktop (`≥ 1024px`) dan guard `prefers-reduced-motion` (tanpa Lenis); gambar memakai `astro:assets` (WebP/AVIF, lazy kecuali LCP); font `Plus Jakarta Sans`, `Inter`, dan `JetBrains Mono` di-host sendiri (subset Latin, `font-display: swap`). |
| `AC-CP-A11Y-01` | Kontras teks ≥ `4,5:1` (teks besar ≥ `3:1`); teks putih hanya di atas `#1B4EF5`/`#1135A7`/`#0F172A` atau lebih gelap. |
| `AC-CP-A11Y-02` | Seluruh interaktivitas berjalan lewat keyboard dengan fokus terlihat (`--focus-ring`), tautan "Lompat ke konten", gambar bermakna punya `alt`, ikon dekoratif `aria-hidden="true"`. |
| `AC-CP-A11Y-03` | Memenuhi baseline `mobile-native`: hero `min-height: 100svh`, `:hover` di `@media (hover: hover) and (pointer: fine)`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, target sentuh ≥ `44×44 px`, `prefers-reduced-motion` aktif, dan nol horizontal scroll pada `390px`, `768px`, dan `1440px`. |
| `AC-CP-SEC-01` | Header respons (`public/_headers` untuk Workers Static Assets): HSTS, CSP ketat tanpa `unsafe-inline` untuk script, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`. |
| `AC-CP-UI-01` | Warna, tipografi, radius, bayangan, dan motion tokens (`transitions.dev` CSS `.t-*` tier Free + guard `prefers-reduced-motion`) hanya berasal dari `src/styles/tokens.css` (`design-tokens.css` v2.0); tanpa dark mode; bebas pola AI-slop terlarang di `BRAND-GUIDELINES.md`. |
| `AC-CP-CNT-01` | Seluruh konten dikelola di `src/content/` dengan validasi skema Zod di `src/content.config.ts` (Astro 6 Content Layer), mencakup `site`, `paths`, `team`, `faq`, dan `projects` (opsional). |
| `AC-CP-ANL-01` | Beacon Cloudflare Web Analytics hanya dimuat di produksi bila `PUBLIC_ANALYTICS_TOKEN` terisi; pelacakan klik ke LMS memakai parameter URL (`?utm_source=visco-compro`) agar kompatibel dengan CSP ketat tanpa inline script. |
| `AC-CP-REL-01` | Build produksi gagal bila konten masih mengandung penanda `[ISI]` (`check:placeholders`), bila tautan internal rusak, atau bila `pnpm verify` (format, lint, typecheck, `astro check`, unit test Vitest, `knip`, build, Lighthouse CI) gagal. |

---

## 6. Model Konten (`src/content/` + `src/content.config.ts`)

| Koleksi | Jenis | Field Utama & Validasi Zod |
|---|---|---|
| `site` | JSON/YAML tunggal | `heroBadge`, `heroTitlePrimary`, `heroTitleAccent`, `heroSubtitle`, `heroMicrocopy`, `learningSteps[3]{stepNumber,title,text}`, `aboutVision`, `aboutMission`, `joinSteps[3]{stepNumber,title,text}`, `joinNote`, `recruitmentMode` (`closed\|peserta\|pengurus`), `memberRecruitmentOpen` (boolean), `memberFormLabel`, `memberClosedLabel`, `memberFormUrl?`, `registrationOpen` (boolean), `fallbackCtaLabel`, `fallbackCtaUrl`, `contactEmail`, `socials{instagram,linkedin?,github?}`, `footerDisclaimer` |
| `paths` | 4 entri wajib | `slug` (enum: `ui-ux`, `web-development`, `mobile-development`, `ai`), `name`, `order`, `summary` (≤140 char), `iconKey`, `themeToken`, `intro`, `previewTitle?`, `foundations[]`, `practice[]`, `aiAcceleration[]`, `outputs[]`, `tools[]`, `prerequisites[]` |
| `projects` | 0..N entri (opsional) | `title`, `pathSlug`, `builders`, `cohortLabel`, `summary` (≤140 char), `demoUrl?`, `repoUrl?`, `verified` (boolean), `order` |
| `team` | 1..N entri | `name`, `role`, `scope?`, `division` (enum: `lead`, `inti`, `ui-ux`, `web-development`, `mobile-development`, `ai`, `partnership`, `media-creative`, `funding`), `rank` (enum: `lead`, `officer`, `manager`, `staff`), `photo?`, `consent` (boolean), `order` |
| `faq` | 1..N entri | `question`, `answer`, `order` |

Variabel lingkungan (`.env.example`): `SITE_URL` (target produksi: `https://bif-visco.pwt.ac.id`), `LMS_URL`, `PUBLIC_ANALYTICS_TOKEN`, serta rahasia CI Cloudflare (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`). Tidak ada rahasia OAuth CMS di repo atau produksi.

---

## 7. Keputusan Arsitektur & Pengujian (Testing Decisions)

- **Arsitektur:** Astro 6 statis murni (`output: 'static'`) di Cloudflare Workers Static Assets (lihat [ADR 0001](../adr/0001-static-astro-cloudflare-assets.md)). Halaman (`src/pages/`) memuat data melalui modul murni di `src/lib/` dan meneruskannya lewat props ke komponen presentasi (`src/components/`, ≤ 150 baris).
- **Pengujian:** Setiap kriteria `AC-CP-*` yang melibatkan logika loader konten, validasi skema, aturan `consent=true`, penyembunyian seksi `projects` kosong, fallback `registrationOpen`, SEO/JSON-LD, dan pengecekan `[ISI]` wajib memiliki unit test di `tests/` atau `src/lib/*.test.ts` (Vitest) dengan nama tes memuat ID `AC-CP-*`. UI dan responsivitas (`390px`/`768px`/`1440px`) diverifikasi lewat build Astro + Lighthouse CI.

---

## 8. Anggaran Kualitas & Prasyarat Rilis

- **Lighthouse Mobile (Beranda & 1 Halaman Path):** Performance ≥ 90 · Accessibility ≥ 95 · Best Practices ≥ 95 · SEO ≥ 95 · LCP ≤ 2,5 detik · CLS ≤ 0,1 · Total aset JS klien ≤ 55 KB gzip (GSAP + ScrollTrigger hanya di-load kondisional di desktop ≥ 1024px).
- **Prasyarat sebelum rilis publik:**
  1. Ekspor ulang aset logo V+orbit + wordmark di `Visco TUP/` ke format **SVG** bersih.
  2. Konfirmasi akses DNS/hosting untuk domain target `https://bif-visco.pwt.ac.id/` dan token Cloudflare CI (`Galang`).
  3. Desain Hi-Fi baru di Figma disetujui bersama sebelum pemecahan tiket `/to-tickets`.
  4. Konten final bebas `[ISI]`, penetapan nama jabatan 3 Lead utama, serta daftar `team` + izin foto (`consent`) disahkan.
  5. Nilai `LMS_URL` produksi atau `registrationOpen = false` terpasang dengan benar.
