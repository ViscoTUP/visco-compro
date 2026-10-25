# PRD — Company Profile Visco (v1.0, siap-agen)

| Item | Isi |
|---|---|
| Versi | **1.0** — tidak ada keputusan produk atau teknis yang terbuka |
| Owner | Galang, Kepala Tim Teknikal Visco |
| Pelaksana | Khotir (fullstack), Galang. Desain: Dzaky |
| Dokumen wajib dibaca | `STANDAR-KODE.md` (bagian 11), `DESIGN.md`, `BRIEF-STITCH-COMPRO.md`, `TASK-CARDS-COMPRO.md`, `PRD-lms.md` (hanya untuk aturan pendaftaran) |
| Dokumen LMS | **Terpisah**: `PRD-lms.md`. PRD ini hanya membahas company profile |
| Versi lama | `arsip/v0.x/PRD-compro.md` |

> Agen **tidak boleh** menambah halaman, fitur, atau klaim di luar dokumen ini. Ketidakjelasan dilaporkan sebagai `SPEC-GAP`.

## 1. Tujuan
1. Memperkenalkan Visco (Vibecoding Informatics) kepada mahasiswa Prodi Teknik Informatika Telkom University Purwokerto.
2. Menjelaskan empat path bootcamp dan cara bergabung.
3. Mengarahkan pengunjung ke LMS lewat tombol **"Masuk LMS"**.
4. Menjadi kanal kredibilitas komunitas (tim dan kontak).

**Ukuran keberhasilan:** kunjungan unik per bulan, klik "Masuk LMS", Lighthouse (bagian 8), LCP ≤ 2,5 detik di 4G. Target angka ditetapkan pengurus setelah data bulan pertama.

## 2. Keputusan Final
| Area | Keputusan |
|---|---|
| Teknologi | **Astro 6.x** (halaman publik di-prerender), **Tailwind CSS 4**, TypeScript strict |
| Hosting | **Cloudflare**, memakai **Workers Static Assets** (penerus Pages untuk proyek baru; verifikasi dokumentasi Cloudflare terbaru). Adapter Cloudflare Astro hanya untuk rute admin CMS |
| CMS | **Keystatic**, mode **GitHub**; editor memakai akun GitHub dengan hak tulis; perubahan konten masuk **cabang `content/*`** dan digabung lewat PR oleh Galang atau Khotir |
| Analitik | **Cloudflare Web Analytics** (tanpa cookie pelacak), hanya di produksi |
| Domain | Domain sendiri atas nama organisasi; nilai disimpan di konfigurasi (`SITE_URL`) |
| Repo | Satu repo `visco-compro`, terpisah dari LMS |
| Audiens | Mahasiswa Prodi Teknik Informatika |
| Bahasa | Indonesia saja; nada "kamu" santai |
| Visual | Calm Company Fund + elemen ids; terang saja (tanpa dark mode); token di `DESIGN.md` |
| Halaman | Beranda, **4 halaman path**, kebijakan privasi, 404 |
| Path | **UI/UX, Web Development, Mobile Development, AI** |
| Foto tim | Foto asli dengan izin tiap orang |
| Branding kampus | Tidak ada pedoman; tampilkan bahwa Visco adalah **komunitas mahasiswa**, bukan situs resmi kampus |
| Konten | Disusun PIC per path (divisi path) dan PIC compro; dikelola lewat CMS |

## 3. Yang Tidak Ada di Compro
Login, pendaftaran akun, materi, enrollment (itu LMS); blog; galeri/halaman event; formulir yang menyimpan data pengunjung; multi-bahasa; dark mode; **harga, durasi, level, kuota**; testimoni dan angka statistik karangan; kolom komentar; kecuali dinyatakan lain oleh owner di versi berikutnya.

## 4. Struktur Situs
```
/                  Beranda (satu halaman panjang, urutan seksi bagian 5)
/path/ui-ux
/path/web-development
/path/mobile-development
/path/ai
/kebijakan-privasi
/404
/sitemap.xml  /robots.txt
/keystatic         Admin CMS (server-rendered, hanya untuk editor)
```

## 5. Seksi Beranda dan Kriteria Penerimaan
Urutan: Navbar → Hero → Tentang → Path → Cara Bergabung → Tim → FAQ → CTA akhir → Footer. Seluruh teks bersumber dari konten CMS.

| ID | Kriteria |
|---|---|
| AC-CP-NAV-01 | Navbar sticky berisi logo, tautan seksi (Tentang, Bootcamp, Tim, FAQ, Kontak), dan tombol "Masuk LMS" yang mengarah ke `LMS_URL` |
| AC-CP-NAV-02 | Di layar < 768 px navbar menjadi menu hamburger yang dapat dibuka/tutup dengan keyboard dan menutup saat tautan dipilih |
| AC-CP-NAV-03 | Tautan seksi menggulir halus (hormati `prefers-reduced-motion`) dan fokus berpindah ke seksi tujuan |
| AC-CP-NAV-04 | Footer berisi logo, tautan seksi, email kontak, tautan sosial media dari konten, tautan kebijakan privasi, dan teks "Komunitas mahasiswa Telkom University Purwokerto. Bukan situs resmi kampus." |
| AC-CP-HOME-01 | **Hero:** label pil "Telkom University Purwokerto", judul dengan kata kunci bergradasi biru→lilac, subjudul, dua tombol (Lihat Bootcamp → seksi Path; Masuk LMS → `LMS_URL`), visual V + orbit + sparkle (SVG dekoratif, `aria-hidden`) |
| AC-CP-HOME-02 | **Tentang:** visi, misi, dan tiga poin nilai (ikon, judul, satu kalimat) dari konten |
| AC-CP-HOME-03 | **Path:** empat kartu (urut `order`) dengan ilustrasi berlatar warna tema, nama, ringkasan ≤140 karakter, tautan ke halaman path. Tidak menampilkan harga/durasi/level |
| AC-CP-HOME-04 | **Cara Bergabung:** tiga langkah bernomor: (1) daftar akun LMS (khusus mahasiswa Teknik Informatika), (2) pilih bootcamp dan batch lalu ajukan pendaftaran, (3) setelah disetujui, belajar modul demi modul. Tombol "Masuk LMS" |
| AC-CP-HOME-05 | Di Cara Bergabung ada catatan aturan: pendaftaran perlu persetujuan; boleh mengikuti lebih dari satu bootcamp; jadwal batch diumumkan di LMS |
| AC-CP-HOME-06 | **Tim:** kartu per anggota (nama, jabatan, divisi). Foto tampil **hanya** bila `consent=true`; selain itu inisial dalam lingkaran |
| AC-CP-HOME-07 | **FAQ:** accordion semantik (`button` + region), dapat dibuka/tutup dengan keyboard, satu atau banyak terbuka sekaligus |
| AC-CP-HOME-08 | **CTA akhir:** blok berlatar gradasi biru `#1B4EF5` ke `#3874FF` dengan teks putih berkontras ≥ 4,5:1 dan tombol "Masuk LMS" |

### Halaman Path
| ID | Kriteria |
|---|---|
| AC-CP-PATH-01 | Empat halaman statis dibuat dari koleksi `paths` (slug: `ui-ux`, `web-development`, `mobile-development`, `ai`) |
| AC-CP-PATH-02 | Setiap halaman memuat: nama, pengantar, daftar "Apa yang dipelajari", "Hasil akhir", "Prasyarat", dan tombol "Masuk LMS" |
| AC-CP-PATH-03 | Tidak ada harga, durasi, level, atau kuota. Ada catatan "Jadwal batch diumumkan di LMS" |
| AC-CP-PATH-04 | Slug tidak dikenal menampilkan halaman 404 |

### Privasi, SEO, kinerja, aksesibilitas, keamanan
| ID | Kriteria |
|---|---|
| AC-CP-PRV-01 | Halaman kebijakan privasi compro menyatakan: situs tidak mengumpulkan data pribadi pengunjung, analitik tanpa cookie pelacak, kontak lewat email. Tidak ada formulir |
| AC-CP-SEO-01 | Setiap halaman punya `<title>` dan meta description unik, `lang="id"`, tag Open Graph dan Twitter Card |
| AC-CP-SEO-02 | `sitemap.xml` memuat semua halaman publik; `robots.txt` mengizinkan indeks dan melarang `/keystatic` |
| AC-CP-SEO-03 | JSON-LD `Organization` di beranda; struktur heading benar (satu `h1` per halaman) |
| AC-CP-PERF-01 | Anggaran: JS klien ≤ 30 KB gzip pada halaman publik; gambar WebP/AVIF responsif dan lazy-load (kecuali LCP); font di-host sendiri, subset, `font-display: swap` |
| AC-CP-A11Y-01 | Kontras teks ≥ 4,5:1 (teks besar ≥ 3:1) dengan token `DESIGN.md`; teks putih hanya di atas `#1B4EF5` atau lebih gelap |
| AC-CP-A11Y-02 | Seluruh fungsi dapat dioperasikan keyboard; fokus terlihat; gambar bermakna punya `alt`; ikon dekoratif `aria-hidden` |
| AC-CP-A11Y-03 | `prefers-reduced-motion` mematikan animasi dekoratif; target sentuh ≥ 44 px; tidak ada scroll horizontal pada 390/768/1440 px |
| AC-CP-SEC-01 | Header respons: HSTS, CSP ketat (tanpa `unsafe-inline`; hanya sumber sendiri dan beacon analitik), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'` |
| AC-CP-UI-01 | Warna, tipografi, radius, dan bayangan hanya dari token `DESIGN.md`; tanpa dark mode |
| AC-CP-UI-02 | Heading Montserrat, isi Inter; kata kunci hero bergradasi; motif grid tipis dan orbit hanya dekoratif |
| AC-CP-UI-03 | Semua teks Bahasa Indonesia nada "kamu"; tidak ada lorem ipsum |

### CMS (Keystatic)
| ID | Kriteria |
|---|---|
| AC-CP-CMS-01 | Admin di `/keystatic` memakai mode GitHub; hanya akun GitHub dengan hak tulis ke repo yang dapat masuk |
| AC-CP-CMS-02 | Halaman publik tetap **prerender**; hanya rute admin dan API-nya yang server-rendered |
| AC-CP-CMS-03 | Editor dapat mengubah: pengaturan situs, empat path, anggota tim (termasuk foto dan `consent`), FAQ. Perubahan tersimpan ke cabang `content/*` dan menunggu PR |
| AC-CP-CMS-04 | Validasi skema konten mencegah penyimpanan yang tidak valid (mis. ringkasan > 140 karakter, slug path tidak dikenal) |
| AC-CP-CMS-05 | Ada panduan tertulis untuk PIC konten (`docs/panduan-cms.md`) |

### Analitik
| ID | Kriteria |
|---|---|
| AC-CP-ANL-01 | Beacon Cloudflare Web Analytics hanya dimuat di produksi bila `PUBLIC_ANALYTICS_TOKEN` ada; tanpa banner cookie; mencatat kunjungan, halaman, dan klik "Masuk LMS" (lewat parameter tautan atau acara yang didukung layanan) |

### Rilis
| ID | Kriteria |
|---|---|
| AC-CP-REL-01 | Build produksi **gagal** bila konten mengandung penanda `[ISI]` |
| AC-CP-REL-02 | Lighthouse CI (mobile) memenuhi ambang bagian 8 |
| AC-CP-REL-03 | Deploy otomatis dari `main` setelah `pnpm verify` hijau; HTTPS aktif di domain sendiri |
| AC-CP-REL-04 | Semua tautan internal dan tautan "Masuk LMS" valid (cek tautan di CI) |
| AC-CP-REL-05 | UAT oleh pengurus dan tim tercatat; tidak ada blocker tersisa |

## 6. Model Konten (Keystatic)
### 6.1 Koleksi dan singleton
| Nama | Jenis | Field |
|---|---|---|
| `site` | singleton | `heroTitle`, `heroHighlight`, `heroSubtitle`, `aboutVision`, `aboutMission`, `values[3]{title,text}`, `joinSteps[3]{title,text}`, `joinNote`, `contactEmail`, `socials{instagram?,linkedin?,github?}`, `footerNote` |
| `paths` | koleksi (tepat 4) | `slug` (enum 4 nilai), `name`, `order`, `summary` (≤140), `iconKey`, `themeColor` (`PRIMARY_700/500/300`, `ACCENT_200`), `intro`, `learn[]`, `outputs[]`, `prerequisites[]` |
| `team` | koleksi | `name`, `role`, `division`, `photo?`, `consent` (boolean), `order` |
| `faq` | koleksi | `question`, `answer`, `order` |
`LMS_URL`, `SITE_URL`, dan token analitik adalah **variabel lingkungan**, bukan konten.

### 6.2 Data awal
Berkas konten awal berisi **teks placeholder bertanda `[ISI]`** dan struktur lengkap, agar halaman dapat dibangun dan dilihat. Build produksi gagal sampai semua penanda diganti (AC-CP-REL-01). Tema warna awal path: UI/UX `ACCENT_200`, Web Development `PRIMARY_700`, Mobile Development `PRIMARY_500`, AI `PRIMARY_300`.

## 7. Konfigurasi
| Variabel | Fungsi |
|---|---|
| `SITE_URL` | URL kanonik compro |
| `LMS_URL` | Tujuan tombol "Masuk LMS" |
| `PUBLIC_ANALYTICS_TOKEN` | Token beacon Cloudflare Web Analytics (hanya produksi) |
| `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | Akses Keystatic mode GitHub |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Deploy dari CI (rahasia CI) |
Nilai nyata tidak boleh masuk repo; sediakan `.env.example`.

## 8. Anggaran Kualitas
| Metrik (Lighthouse mobile, halaman beranda dan satu halaman path) | Ambang |
|---|---|
| Performance | ≥ 90 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |
| LCP | ≤ 2,5 detik |
| CLS | ≤ 0,1 |
| JS klien (gzip) | ≤ 30 KB |

## 9. Rilis dan Prasyarat (tindakan, bukan pertanyaan)
Rilis tunggal setelah semua AC lulus. Prasyarat:
| Prasyarat | Pemilik |
|---|---|
| Domain dibeli, DNS, proyek Cloudflare, akun registrar atas nama organisasi dengan dua pemegang akses | Galang |
| Aplikasi GitHub untuk Keystatic dibuat; akun editor PIC diundang | Galang, Khotir |
| Konten final (visi, misi, deskripsi empat path dari divisi path, tim + foto + izin, FAQ, kontak) | PIC compro dan divisi path |
| Aset logo vektor dan nilai warna asli wordmark | Pengurus Visco |
| Desain dirapikan (hero, kartu path, halaman path, tim) | Dzaky |
| URL LMS produksi untuk `LMS_URL` | Galang |
Perkiraan jadwal: `BACKLOG-COMPRO.md`.

## 10. Larangan Tambahan untuk Agen
- Jangan menambah pustaka UI besar, animasi berat, atau JavaScript klien tanpa pembenaran di PR (anggaran bagian 8).
- Jangan menulis konten klaim (statistik, testimoni, harga) yang tidak ada di CMS.
- Jangan menaruh rahasia atau token di repo.
- Jangan membuat formulir atau menyimpan data pengunjung.

## 11. Aturan Kode Wajib (anti-spageti, untuk manusia dan AI agent)
Rincian: `STANDAR-KODE.md` (bagian 11 untuk Astro). Ringkasnya:
- Struktur `pages` (tipis) · `components` (≤ 150 baris, tanpa pengambilan data) · `layouts` · `content` (dari CMS) · `lib` (fungsi murni dengan tes) · `styles` (token).
- Halaman memuat konten lewat `lib/` dan meneruskan lewat props; komponen tidak mengambil data sendiri.
- Batas ukuran, TypeScript strict tanpa `any`, tanpa kode dikomentari, tanpa berkas `utils/helpers/common/misc`.
- Satu kartu = satu PR kecil (≤ 400 baris); gerbang `pnpm verify` (lint, tipe, `astro check`, tes `lib/`, cek placeholder, build, Lighthouse CI) harus hijau.
- Ambiguitas = berhenti dan tulis `SPEC-GAP`; dependensi baru hanya dengan verifikasi dan alasan.

