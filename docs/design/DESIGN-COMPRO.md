# DESIGN-COMPRO.md — Sistem Desain & Arah Visual Visco (v2.0)

Sumber tunggal desain antarmuka untuk `visco-compro`. Pasangan wajib: [PRD-compro.md](../specs/PRD-compro.md), [BRAND-GUIDELINES.md](../brand/BRAND-GUIDELINES.md), dan [design-tokens.css](./design-tokens.css) (disalin ke `src/styles/tokens.css` saat implementasi).

---

## 1. Arah Visual ("Modern Builder / Craft Tech")

Dirumuskan ulang dalam **Opsi C Hybrid (Anti-Slop)** berdasarkan inspeksi langsung situs referensi aktif & katalog `DESIGN.md`:
- **Kanvas & Grid Blueprint (`Tailwind CSS` + `Stripe`):** Latar putih bersih (`#FFFFFF`) dan tint lembut (`#F8FAFF`) dibingkai garis kolom `1px` edge-to-edge dan arsiran margin desktop super tipis. Label seksi memakai tipografi mono terstruktur (`01 · PENDEKATAN BELAJAR`) agar tidak penuh pengulangan pil ungu/lilac.
- **Tactile Campus Hero (`Cal.com` + `Expo`):** Headline terpusat dengan token UI inline nyata (chip `4 Path`, status rekrutmen live, & avatar inisial Pengurus) + jalur cepat 4 Path horizontal di bagian bawah Hero—menggantikan ilustrasi lingkaran berputar generik.
- **Pinned Storytelling Tanpa Kartu Kembar (`Expo` + `Cal.com` + GSAP):** `#cara-belajar` memakai pola *Pinned Chapters* 2 kolom (*Fondasi → Praktik → Akselerasi AI*) dan `#cara-gabung` memakai daftar bernomor + kartu prasyarat & tombol `Daftar Anggota` terhubung Google Form eksternal.
- **Eksplorasi 4 Path Interaktif (`Astro.build` + `Clerk`):** 4 tab interaktif (`2×2` mobile) lengkap dengan *Light Card Preview* dan link opsional `Masuk LMS`.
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
- **Sistem Motion (`GSAP + ScrollTrigger` selektif & CSS):** Memakai token gerak dari `design-tokens.css` untuk transisi UI CSS (`.t-panel-reveal`, `.t-accordion-panel`), ditambah `gsap` + `ScrollTrigger` yang dimuat dinamis khusus desktop (`≥ 1024px`) dengan `gsap.matchMedia()` & guard `prefers-reduced-motion` untuk animasi Hero entrance & *Pinned Chapters* `#cara-belajar`. Tanpa Lenis/scroll-jacking; scroll mobile tetap 100% native (`≤ 55 KB` total built JS gzip).

---

## 3. Susunan Beranda (8 Seksi) & Halaman Terpisah

Urutan tetap di halaman `/`:
1. **Navbar (Sticky):** Tinggi `68px–72px`, latar putih transparan (`backdrop-blur`), border bawah `1px` hairline, kiri mark logo V + wordmark `VISCO`, tengah tautan navigasi (`Cara Belajar`, `Path`, `Cara Gabung`, `Pengurus` → `/pengurus`, `FAQ`), kanan avatar inisial Pengurus (`desktop`) + tombol primer `Daftar Anggota` (atau `"Pantau Oprec @visco.tup"` saat tutup). Di layar `< 768px` menjadi menu mobile penuh (*Panel reveal*) dengan target sentuh ≥ `44px`.
2. **Hero:** `min-height: 100svh`, **tanpa preloader**; H1 terpusat bergaya *Tactile Campus Builder* dengan token UI inline (`4 Path`, status oprec/inisial), subjudul `≤ 62ch`, dua tombol CTA (`Daftar Anggota`/fallback + `Jelajahi 4 Path`), serta jalur cepat 4 Path horizontal berbatas `1px` di bagian bawah.
3. **Pendekatan Belajar (`#cara-belajar`):** Pola *Pinned Chapters* 2 kolom (kiri: narasi `01 Fondasi`, `02 Praktik Terarah`, `03 Akselerasi AI & Karya` + Visi & Misi; kanan: kartu stage ter-*pin* di desktop via GSAP `ScrollTrigger` tanpa mengulang grid 3 kartu).
4. **Eksplorasi 4 Path (`#path`):** Tab switcher 4 Path (desktop 4 tab sejajar, mobile `2×2`) lengkap dengan *Light Card Preview*, 3 lapis materi, *Hasil akhir*, *Tools & Skill Dasar*, link ke `/path/<slug>`, serta tautan `Masuk LMS` bila `registrationOpen = true`.
5. **Showcase Karya (`#karya`, Opsional):** Grid 2–3 kartu proyek nyata anggota. **Tidak dirender sama sekali bila koleksi `projects` kosong.**
6. **Cara Bergabung (`#cara-gabung`):** Daftar langkah bernomor dengan garis tipis `1px` di kiri + kartu prasyarat ringkas & tombol `Daftar Anggota` (Google Form eksternal saat dibuka / `@visco.tup`) + link opsional `Masuk LMS` di kanan.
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
