# DESIGN-COMPRO.md — Sistem Desain & Arah Visual Visco (v2.0)

Sumber tunggal desain antarmuka untuk `visco-compro`. Pasangan wajib: [PRD-compro.md](../specs/PRD-compro.md), [BRAND-GUIDELINES.md](../brand/BRAND-GUIDELINES.md), dan [design-tokens.css](./design-tokens.css) (disalin ke `src/styles/tokens.css` saat implementasi).

---

## 1. Arah Visual ("Modern Builder / Craft Tech")

Terang, bersih, teknis tapi hangat, bebas dari pola template AI generik ("AI slop"). Dirumuskan dari riset 6+ situs referensi aktif:
- **Kanvas & Grid Arsitektural (`Dub.co` + `Stripe` + `MLH`):** Latar putih bersih (`#FFFFFF`) dan biru sangat lembut (`#F8FAFF`) dengan garis kolom/grid tipis `1px` (`--border-hairline` / `primary-100`) yang memudar di tepi.
- **Hirarki Hero Two-Tone (`Stripe` + `MLH`):** H1 berpadu dua nada warna (`ink-900` untuk pernyataan inti + `ink-600` atau `primary-700` untuk kelanjutannya) disertai pil kampus, dua CTA jelas, dan visual V+orbit atau cuplikan nyata komunitas (bukan terminal CLI palsu).
- **Stepper Fondasi-Dulu (`Dicoding` + `Cursor`):** Menyajikan cara belajar Visco sebagai alur 3 langkah terhubung (*Fondasi → Praktik Terarah → Akselerasi AI & Karya*), bukan sekadar 3 kartu ikon abstrak.
- **Eksplorasi 4 Path Interaktif (`Clerk` + `roadmap.sh`):** 4 tab interaktif (`UI/UX`, `Web Dev`, `Mobile Dev`, `AI`) yang otomatis menyusun diri menjadi grid `2×2` di layar mobile `390px`, menampilkan silabus 3 lapis + hasil akhir + prasyarat + tautan langsung ke `/path/<slug>`.
- **Bukti Nyata Komunitas (`Hack Club` + `MLH`):** Slot opsional **Karya** anggota dan foto asli **Pengurus** (`consent = true`). Jika belum ada aset nyata, tampilkan inisial atau sembunyikan bagian opsional.

Tanpa dark mode di rilis Compro v2.0.

---

## 2. Warna, Tipografi, & Token

Seluruh nilai warna dan skala huruf diambil dari [design-tokens.css](./design-tokens.css) dan dirinci aturan kontrasnya di [BRAND-GUIDELINES.md](../brand/BRAND-GUIDELINES.md):
- **Heading:** `Plus Jakarta Sans` (bobot 600–700, tracking rapat `-0.015em` s.d. `-0.025em`).
- **Body & UI:** `Inter` (bobot 400–600, min `16px` untuk isi).
- **Monospace Tag/Meta:** `JetBrains Mono` (bobot 500–600, untuk nomor langkah `01–03`, label Path, dan status Batch).
- **Pemuatan font:** Self-hosted subset Latin dengan `font-display: swap`.
- **Aturan kontras:** Teks putih hanya di atas `primary-700` (`#1B4EF5`), `navy-900` (`#1135A7`), `ink-900` (`#0F172A`), atau `--gradient-brand-dark`. Di atas `accent-200` (`#EDB3FD`) atau tint pastel, wajib memakai teks gelap (`navy-900` / `ink-900`).
- **Sistem Motion (`transitions.dev`):** Memakai token gerak (`--duration-*`, `--ease-*`, `--blur-*`, `--scale-*`) dan resep CSS `.t-*` tier Free dari `transitions.dev` + vanilla JS minimal hanya untuk toggle state, lengkap dengan guard `prefers-reduced-motion`. **Tidak** memakai GSAP, ScrollTrigger, maupun Lenis agar bundel JS tetap `≤ 30 KB` gzip, LCP cepat, dan scroll mobile tetap native.

---

## 3. Susunan Beranda (8 Seksi) & Halaman Terpisah

Urutan tetap di halaman `/`:
1. **Navbar (Sticky):** Tinggi `68px–72px`, latar putih transparan (`backdrop-blur`), border bawah `1px` hairline, kiri mark logo V + wordmark `VISCO`, tengah tautan navigasi (`Cara Belajar`, `Path`, `Cara Gabung`, `Pengurus` → `/pengurus`, `FAQ`), kanan tombol primer `Masuk LMS` (atau CTA fallback `@visco.tup`). Di layar `< 768px` menjadi menu mobile penuh (*Panel reveal*) dengan target sentuh ≥ `44px`.
2. **Hero:** `min-height: 100svh` (atau proporsional agar seluruh H1 + CTA tampil di layar HP `390×844` tanpa kepotong bar browser), **tanpa preloader**; memakai pendekatan **Minimal Hero Reveal + Bold Typography Reveal** (*Texts reveal* cepat ~`300ms` berbasis CSS `transitions.dev` saat load), pil `S1 TEKNIK INFORMATIKA · TELKOM UNIVERSITY PURWOKERTO`, H1 *two-tone*, subjudul `≤ 62ch`, dua tombol CTA, microcopy keanggotaan, dan sisi kanan visual SVG V+orbit dengan gerak orbital CSS halus.
3. **Pendekatan Belajar (`#cara-belajar`):** Stepper 3 tahap (`01 Fondasi`, `02 Praktik Terarah`, `03 Akselerasi AI & Karya`) + blok ringkas Visi & Misi Visco.
4. **Eksplorasi 4 Path (`#path`):** Tab switcher 4 Path (desktop 4 tab sejajar, mobile `2×2`) dengan indikator halus *Tabs sliding* dari `transitions.dev`, panel preview aktif berisi **3 lapis materi**, **Hasil akhir**, **Tools & Skill Dasar**, dan link spesifik ke `/path/<slug>`. Tetap berfungsi tanpa JS berat (`< 2 KB` JS, keyboard-accessible `role="tablist"`/`role="tab"`/`role="tabpanel"`).
5. **Showcase Karya (`#karya`, Opsional):** Grid 2–3 kartu proyek nyata anggota. **Tidak dirender sama sekali bila koleksi `projects` kosong.**
6. **Cara Bergabung (`#cara-gabung`):** 3 langkah bernomor monospace (`01`, `02`, `03`) + kotak catatan aturan pendaftaran (persetujuan mentor, boleh > 1 Path, info Batch di LMS & `@visco.tup`).
7. **FAQ (`#faq`):** Accordion semantik (`<button aria-expanded>` + panel menggunakan resep *Accordion expand* `transitions.dev`), dilengkapi eyebrow pill yang konsisten dengan seksi lain, lebar maksimal `760px`, batas bawah `ink-200`, jarak bawah minimal `64px` sebelum blok CTA.
8. **CTA Akhir & Footer:** Blok kontras `--gradient-brand-dark` + tombol putih teks `primary-700` dengan ruang napas vertikal yang tegas (`paddingBottom: 88px` desktop / `56px` mobile) agar **tidak pernah menempel** ke Footer. Diikuti Footer gelap (`ink-900`) standar industri berisi 4 kolom desktop (`Brand + deskripsi singkat`, `Navigasi`, `Program Path`, `Komunitas & Legal` yang tersusun rapi di mobile menjadi grid `2 kolom` di bawah brand) serta baris bawah terpisah garis `#1E293B`: `© 2026 Visco TUP. All rights reserved.` di kiri dan `S1 Teknik Informatika · Telkom University Purwokerto` di kanan.

### Halaman Pengurus (`/pengurus`)
- Header halaman (`← Kembali ke Beranda`, eyebrow `TIM VISCO`, H1 `Pengurus & Mentor Visco`, subjudul lugas tanpa istilah kaku).
- Filter kategori bergaya pill/tab interaktif: `Semua`, `Inti`, `UI/UX`, `Web Dev`, `Mobile Dev`, `Applied AI`, `Partnership`, `Media Creative`, `Funding`.
- Tata letak tipografi ringkas tanpa paragraf jobdesk di dalam kartu (peran divisi dijelaskan sekali di subjudul seksi; hindari penumpukan badge/pill):
  1. **Pengurus Inti:** baris 3 kartu sejajar untuk 3 Lead bidang utama (kiri→kanan: Administrasi & Funding, Partnership & Media Creative, Teknikal; masing-masing cukup 1 baris cakupan bidang dan placeholder jabatan sementara) diikuti 2 kartu sejajar `Sekretaris` & `Bendahara`.
  2. **Divisi Teknikal (4 Path):** grid `2×2` di desktop (bertumpuk di mobile) untuk `UI/UX Design`, `Web Development`, `Mobile Development`, dan `Applied AI`, menampilkan **Manager** dan **Staff** (tanpa paragraf jobdesk per individu).
  3. **Divisi Partnership, Media Creative, & Funding:** grid `3 kolom` sejajar di desktop (bertumpuk di mobile) untuk `Divisi Partnership`, `Divisi Media Creative`, dan `Divisi Funding`, masing-masing berisi **Manager** dan **Staff**.
- Foto WebP/AVIF 1:1 hanya bila `consent = true`; jika tidak, tampilkan inisial di atas tint lembut.

### Halaman Path (`/path/[slug]`)
- **Header Ringkas:** Breadcrumb kembali ke beranda, badge Path, nama Path, dan ringkasan `≤ 140` karakter.
- **Blok `"Yang Akan Kamu Bangun"` (Opsi B — Tepat di Bawah Header/Deskripsi):** Menampilkan cuplikan antarmuka proyek nyata yang akan dihasilkan peserta di Path tersebut (mis. kanvas Figma untuk UI/UX, jendela browser web app + API untuk Web Dev, layar aplikasi HP Flutter untuk Mobile Dev, atau antarmuka Q&A dokumen RAG untuk Applied AI — tanpa foto stok). Di masa depan dapat diisi screenshot proyek asli anggota (`consent = true`).
- Rincian 3 lapis (*Fondasi*, *Praktik*, *Akselerasi AI*) di kolom utama serta kartu samping berisi *Hasil Akhir*, **`Tools yang Dipakai`**, **`Skill Dasar Minimal`** (tanpa kalimat bias), catatan *"Jadwal Batch diumumkan di LMS"*, dan CTA `Masuk LMS` (atau fallback saat pendaftaran belum aktif).

---

## 4. Aturan Wajib `mobile-native` (Layar HP 390px)

Mayoritas mahasiswa mengakses situs dari tautan Instagram/WhatsApp di ponsel:
- **Viewport Hero:** Gunakan `min-height: 100svh` (bukan `100vh` atau `100dvh` untuk hero marketing) agar layout tidak melompat saat address bar muncul/hilang.
- **Hover Gated:** Bungkus semua efek `:hover` di dalam `@media (hover: hover) and (pointer: fine)` agar state hover kartu/tab tidak nyangkut setelah di-tap di layar sentuh.
- **Tap Feedback & Delay:** Terapkan `-webkit-tap-highlight-color: transparent` pada `html`, `touch-action: manipulation` pada `button, a, [role="button"], [role="tab"]`, dan berikan feedback `:active` (`transform: scale(0.98)` atau perubahan latar 100–150ms `ease-out`).
- **Kontrol vs Teks:** Berikan `user-select: none` hanya pada tombol/tab kontrol, **jangan** pada `body` agar pengunjung tetap bisa menyalin email/info FAQ.
- **Target Sentuh & Safe Area:** Semua tombol, tautan nav mobile, dan tab FAQ minimal `44×44 px`; header sticky dan menu mobile penuh memperhitungkan `env(safe-area-inset-*)` dengan `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />`.
- **Zero Horizontal Overflow:** Uji pada `390px`, `768px`, dan `1440px`.

---

## 5. Larangan Desain
Dark mode; warna atau font di luar `design-tokens.css`; teks putih di atas `#EDB3FD`/`#77AEFD`/`#3874FF` ukuran kecil; terminal/CLI palsu; angka statistik atau testimoni karangan; foto stok; formulir input data pengunjung.
