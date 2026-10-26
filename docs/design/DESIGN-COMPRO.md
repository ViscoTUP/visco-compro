# DESIGN.md — Company Profile Visco (v1.0)

Di repo `visco-compro` berkas ini ditaruh sebagai `docs/spec/DESIGN.md`. Token dari `spec/design-tokens.css` (disalin ke `src/styles/tokens.css`) adalah **sumber tunggal nilai**; token yang sama dipakai LMS. **Tidak ada keputusan desain yang terbuka.** Desainer: Dzaky. Pasangan: `PRD-compro.md`, `BRIEF-STITCH-COMPRO.md`. Versi lama: `arsip/v0.x/DESIGN.md`.

## 1. Arah Visual
Terang, ramah, modern, bernuansa teknologi. Dasar tata letak mengikuti **Calm Company Fund** (latar terang, satu warna biru, aksen pastel, label huruf kapital berjarak lebar, latar grid tipis, kartu bertumpuk dengan offset) dengan **unsur ids** (kata kunci judul bergradasi, seksi kartu bersudut membulat, daftar bergaris pemisah). **Hanya tata letak dan pola komponen yang diambil**; warna, font, dan ilustrasi selalu dari token Visco. Tanpa dark mode.

## 2. Warna dan Kontras
Pemakaian dan rasio kontras sama dengan `DESIGN-LMS.md` bagian 2 (token identik). Ringkasan aturan untuk compro:
| Aturan | Isi |
|---|---|
| Teks putih | Hanya di atas `primary-700` (6,08), `primary-800` (7,95), `primary-900` (9,63), atau gradasi `--gradient-brand-dark` |
| Dilarang | Teks putih di atas `primary-500` (4,11, hanya ≥24 px), `primary-300` (2,90), `accent-*` |
| Teks di atas `accent-100/200` | `ink-900` (15,16 / 12,85) atau `navy-900` (11,46 / 9,72) |
| Tautan dan aksen | `primary-700` di atas putih/`surface-alt` (6,08 / 5,82) |
| Gradasi | `--gradient-brand-dark` untuk blok bertulisan putih (hero gelap, CTA); `--gradient-brand-decor` hanya dekorasi tanpa teks putih; `--gradient-keyword` hanya kata kunci judul ≥ 24 px |
| Warna tema path | Kartu memakai tint (`path-*-tint`) dengan teks `ink-900`; solid hanya aksen/ikon. Path dibedakan juga oleh nama dan ikon |

## 3. Tipografi
Montserrat (heading), Inter (isi), tanpa JetBrains Mono kecuali ada kode. Skala: `display` 56 (hanya hero, turun ke 36 di mobile), `h1` 36, `h2` 28, `h3` 22, `body-lg` 18, `body` 16, `small` 14, `caption` 12. **Label pil**: huruf kapital, `letter-spacing: 0.12em`, bobot 600, `caption`/`small`, latar `accent-200`, teks `navy-900`. Font di-host sendiri, subset Latin, `font-display: swap`, maksimal dua keluarga dan empat bobot.

## 4. Grid, Spasi, Bentuk
- Kontainer 1200 px (padding samping 24; mobile 16). Grid 12 kolom desktop, 4 kolom mobile.
- Jarak antar seksi 96 px desktop / 64 px mobile; jarak internal kelipatan 4 px.
- Radius: kartu `md`/`lg`, tombol dan label `pill`. Bayangan `shadow-sm/md`.
- **Latar grid tipis:** garis `primary-100` 1 px, jarak 48 px, memudar ke tepi (mask gradasi); hanya di hero dan CTA, `aria-hidden`.
- **Kartu bertumpuk (offset):** kartu `surface` dengan batas 1,5 px `primary-700` dan bayangan solid `--shadow-offset` (8 px, `accent-200`). Dipakai untuk kartu path dan blok "Cara Bergabung"; di mobile offset 4 px.
- **Orbit:** garis lengkung 1,5 px `primary-300`, ujung bertitik kecil; **sparkle** 4 sudut `accent-200`. Hanya dekoratif.

## 5. Komponen
| Komponen | Spesifikasi |
|---|---|
| **Button** | Sama dengan LMS: `primary`, `secondary`, `ghost`; tinggi 52 (lg) untuk CTA hero dan 44 (md) lainnya; pill; fokus `--focus-ring` |
| **PillLabel** | Seperti bagian 3 |
| **Navbar** | Sticky, tinggi 72, latar putih 90% dengan blur halus, bayangan tipis saat tergulir; kiri logo, tengah/kanan tautan seksi (`body`, 500), kanan tombol "Masuk LMS" (primary md). Mobile: hamburger 44, panel layar penuh |
| **Hero** | Pil label, judul `display` dengan kata kunci gradasi, subjudul `body-lg` `ink-600` (maks 56 karakter per baris), dua tombol; sisi kanan: komposisi huruf V besar dengan orbit dan sparkle (SVG); latar `--gradient-soft` + grid tipis |
| **SectionHeader** | Pil label kecil, `h2`, deskripsi `body` `ink-600`, rata tengah (hero rata kiri) |
| **ValueCard** (Tentang) | Kartu `surface`, ikon 24 di lingkaran `accent-100`, judul `h3`, satu kalimat |
| **PathCard** | Kartu offset; area ilustrasi tint path; ikon Lucide; nama `h3`; ringkasan ≤ 140 karakter; tautan "Selengkapnya" (`primary-700`, panah); seluruh kartu dapat diklik |
| **StepCard** (Cara Bergabung) | Nomor 1-3 dalam lingkaran `primary-700` teks putih, judul, teks; garis penghubung bertitik antar langkah di desktop |
| **TeamCard** | Foto bulat 96 (atau inisial di atas `accent-100`), nama, jabatan, divisi |
| **FAQ Accordion** | `button` penuh lebar, ikon plus/minus, panel `body`; batas bawah `ink-200`; satu atau banyak terbuka |
| **CTA Block** | Latar `--gradient-brand-dark`, radius `lg`, teks putih, tombol putih (`surface` dengan teks `primary-700`) |
| **Footer** | Latar `ink-900`, teks `ink-100`/`ink-300` (kontras ≥ 4,5), kolom: logo + deskripsi, tautan seksi, kontak, sosial; baris bawah: "Komunitas mahasiswa Telkom University Purwokerto. Bukan situs resmi kampus." |
| **PathPage layout** | Hero kecil (nama path, ikon, ringkasan), bagian "Apa yang dipelajari" (daftar bercentang), "Hasil akhir", "Prasyarat", catatan "Jadwal batch diumumkan di LMS", CTA "Masuk LMS" |

## 6. Susunan Beranda (urutan tetap)
Navbar → Hero → Tentang (visi, misi, 3 ValueCard) → Path (4 PathCard, 2×2 di desktop, 1 kolom mobile) → Cara Bergabung (3 StepCard + catatan aturan) → Tim (grid 4 kolom desktop, 2 tablet, 1-2 mobile) → FAQ (lebar 760 px) → CTA Block → Footer.

## 7. Ikon dan Ilustrasi
Lucide outline 1,5 px; ilustrasi geometris (V, orbit, sparkle) dalam tint path; tanpa foto stok; foto tim asli (rasio 1:1, WebP/AVIF, `alt` = nama). Logo tidak diubah; jarak aman = tinggi huruf "V".

## 8. Gerak
150-250 ms `ease-out`; hover kartu naik 2 px; orbit hero boleh bergerak sangat pelan; semua dimatikan oleh `prefers-reduced-motion`. Tidak ada animasi yang memblokir bacaan atau menambah JS besar (anggaran JS ≤ 30 KB gzip).

## 9. Konten
Bahasa Indonesia nada "kamu", singkat dan hangat; tombol berupa kata kerja; tanpa klaim yang tidak ada di CMS; tanpa harga, durasi, level, testimoni, atau statistik karangan. Tanpa lorem ipsum (penanda `[ISI]` hanya di data awal dan menggagalkan build produksi).

## 10. Aksesibilitas dan Kinerja
Kontras sesuai bagian 2; fokus terlihat; semua fungsi dapat dioperasikan keyboard; satu `h1` per halaman dan heading berurutan; tautan "lompat ke konten"; gambar bermakna `alt`, dekoratif `aria-hidden`; target ≥ 44 px; tanpa scroll horizontal di 390/768/1440 px. Anggaran Lighthouse ada di `PRD-compro.md` bagian 8.

## 11. Responsif
Mobile-first, uji 390 / 768 / 1440 px. Navbar menjadi hamburger < 768 px; grid kartu 2×2 → 1 kolom; offset kartu mengecil; hero menumpuk (teks di atas visual).

## 12. Serah Terima
Komponen dan varian lengkap dengan state (default, hover, fokus, aktif, nonaktif), token sebagai variabel, nama komponen konsisten, ilustrasi diekspor sebagai SVG, aset bertautan lisensi jelas; lolos `CHECKLIST-REVIEW-UIUX.md` bagian compro.

## 13. Larangan
Dark mode; warna atau font di luar token; teks putih di atas `primary-500`/`primary-300`/`accent`; animasi berat; foto stok; aset atau ilustrasi yang meniru referensi; harga, rating, testimoni; formulir yang menyimpan data.
