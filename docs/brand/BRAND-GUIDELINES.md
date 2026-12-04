# Brand Guidelines v2.0 — Visco (Vibecoding Informatics)

Panduan resmi identitas visual, suara brand, dan aturan copywriting untuk situs **Compro** (`visco-compro`) serta acuan konsistensi bagi **LMS** (`visco-lms`) dan materi sosial media (`@visco.tup`).

## Quick Reference
- **Primary Color:** `#1B4EF5` (Electric Blue — CTA primer, tautan aktif)
- **Wordmark Navy:** `#1135A7` (diambil langsung dari piksel aset [Logo.png](../../Visco%20TUP/Logo.png))
- **Secondary Accent:** `#EDB3FD` (Lilac Sparkle — pil, badge, highlight, dekorasi)
- **Orbit Accent:** `#77AEFD` (Orbit Blue — garis lengkung orbit, aksen halus)
- **Typography:** `Plus Jakarta Sans` (Heading) · `Inter` (Body & UI) · `JetBrains Mono` (Tag teknis, label batch, metadata)
- **Voice:** Builder Kampus yang Lugas, Hangat, dan Jujur (Bahasa Indonesia *"kamu"*, bebas AI slop)

---

## 1. Color Palette

### Primary & Brand Colors
| Token | Hex | RGB | Sumber & Peran |
|---|---|---|---|
| `--color-primary-700` | `#1B4EF5` | `rgb(27, 78, 245)` | Tombol primer, tautan aktif, fokus interaktif |
| `--color-primary-500` | `#3874FF` | `rgb(56, 116, 255)` | Hover tombol (dengan penegas visual), ikon, garis aksen |
| `--color-navy-900` | `#1135A7` | `rgb(17, 53, 167)` | Warna asli wordmark **VISCO**, teks di atas permukaan lilac |
| `--color-orbit-300` | `#77AEFD` | `rgb(119, 174, 253)` | Warna asli orbit logo; dekorasi lengkung & border aksen |
| `--color-accent-200` | `#EDB3FD` | `rgb(237, 179, 253)` | Warna asli sparkle & pil logo; badge, highlight, pill |
| `--color-accent-100` | `#FAE6FF` | `rgb(250, 230, 255)` | Latar tint lembut untuk badge/ikon |

### Neutral & Surface Palette (Light Mode Only)
| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--color-surface` | `#FFFFFF` | `rgb(255, 255, 255)` | Latar utama kartu & kanvas |
| `--color-surface-alt` | `#F8FAFF` | `rgb(248, 250, 255)` | Latar seksi alternatif & hero lembut |
| `--color-ink-900` | `#0F172A` | `rgb(15, 23, 42)` | Heading & teks utama |
| `--color-ink-600` | `#475569` | `rgb(71, 85, 105)` | Subjudul, deskripsi sekunder |
| `--color-ink-300` | `#CBD5E1` | `rgb(203, 213, 225)` | Border netral & garis grid arsitektural |
| `--color-ink-200` | `#E2E8F0` | `rgb(226, 232, 240)` | Pembatas daftar & accordion |

### Path Theme Accents
| Path | Warna Aksen (Ikon/Dot/Tab Aktif) | Tint Latar Kartu/Ikon |
|---|---|---|
| `UI/UX Design` | `#EDB3FD` (`accent-200`) | `#FAE6FF` |
| `Web Development` | `#1B4EF5` (`primary-700`) | `#EEF3FF` |
| `Mobile Development` | `#3874FF` (`primary-500`) | `#DCE8FF` |
| `AI (Applied AI Engineering)` | `#1135A7` (`navy-900`) | `#E8EEFF` |

### Accessibility & Contrast Rules (WCAG 2.1 AA)
- **Teks putih (`#FFFFFF`)** hanya boleh berada di atas `#1B4EF5` (rasio ~6.1:1), `#1135A7` (rasio >9:1), `#1236B0`, `#0F172A`, atau `--gradient-brand-dark`.
- **Dilarang keras** menaruh teks putih di atas `#EDB3FD` (lilac), `#77AEFD` (orbit), atau `#5996FF`. Gunakan `#0F172A` atau `#1135A7` di atas permukaan lilac/pastel.
- Jangan bergantung pada warna saja untuk membedakan keempat **Path**; selalu sertai nama **Path**, nomor/tag monospace, dan ikon yang berbeda.

---

## 2. Typography

### Font Stack (Self-hosted & Subset Latin)
```css
--font-heading: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
--font-body: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
```

### Type Scale
| Element | Font | Weight | Desktop / Mobile | Line Height | Tracking |
|---|---|---|---|---|---|
| `display` (Hero H1) | Plus Jakarta Sans | 700 | `52px / 34px` | `1.12` | `-0.025em` |
| `h1` (Halaman Path/Privasi) | Plus Jakarta Sans | 700 | `40px / 30px` | `1.18` | `-0.02em` |
| `h2` (Judul Seksi) | Plus Jakarta Sans | 700 | `32px / 24px` | `1.22` | `-0.015em` |
| `h3` (Judul Kartu/Subseksi) | Plus Jakarta Sans | 600 | `20px / 18px` | `1.3` | `-0.01em` |
| `body-lg` (Lead Hero/Intro) | Inter | 400 | `18px / 16px` | `1.6` | `0` |
| `body` (Teks Standar) | Inter | 400–500 | `16px / 16px` | `1.6` | `0` |
| `small` (Meta/Nav) | Inter | 500 | `14px / 14px` | `1.5` | `0` |
| `mono-tag` (Label Path/Batch) | JetBrains Mono | 500–600 | `12px / 12px` | `1.4` | `0.06em` |

**Aturan Tipografi:**
- Panjang baris ideal untuk paragraf deskriptif adalah **55–65 karakter** (`max-w-[62ch]`).
- Di perangkat mobile (`< 768px`), elemen `<input>`, `<textarea>`, atau `<select>` (bila ada di masa depan) wajib minimal `16px` agar browser iOS tidak melakukan zoom otomatis.

---

## 3. Logo Usage

Aset saat ini berada di [Visco TUP](../../Visco%20TUP) dalam format PNG (`Logo.png` lockup penuh, `Logo Visco.png` ikon V).

### Variants & Kebutuhan Ekspor
- **Primary Lockup:** Huruf V + orbit + sparkle + wordmark `VISCO` + pil `TELKOM UNIVERSITY PURWOKERTO` (untuk hero/dokumen brand).
- **Mark Only:** Huruf V + orbit + sparkle (untuk navbar, favicon, dan ikon kompak agar teks `TELKOM UNIVERSITY PURWOKERTO` tidak terlalu kecil di layar HP).
- **Prasyarat Rilis:** Ekspor ulang dari file master vektor menjadi **SVG** yang bersih dan teroptimasi (`< 15 KB`) sebelum deploy produksi.

### Clear Space & Don'ts
- Jarak aman minimum di sekeliling logo = tinggi sparkle atau `0.5x` tinggi huruf **V**.
- **Dilarang:** memutar/memiringkan logo, mengganti warna gradasi atau pil di luar palet resmi, menambah efek drop-shadow/glow AI, atau menaruh wordmark `#1135A7` di atas latar gelap tanpa varian putih yang disetujui pengurus.

---

## 4. Voice & Tone

### Kepribadian Brand
1. **Lugas, bukan bombastis:** Jelaskan apa yang dipelajari dan dibangun secara konkret; hindari klaim abstrak.
2. **Hangat & setara, bukan birokratis:** Gaya ngobrol sesama mahasiswa Informatika (*"kamu"*, bukan *"Anda"* yang terlalu korporat atau *"gue/lo"* yang terlalu slang untuk situs resmi komunitas).
3. **Engineering-first, bukan hype AI:** Tegaskan bahwa AI adalah akselerator di atas fondasi yang kuat—bukan jalan pintas tanpa berpikir.

### Voice Chart
| Trait | Kami Seperti Ini (Do) | Kami Tidak Seperti Ini (Don't) |
|---|---|---|
| **Lugas** | "Pahami fondasinya dulu, lalu pakai AI buat ngerjain proyek lebih cepat." | "Transformasikan masa depanmu dalam ekosistem revolusioner." |
| **Jujur** | "Komunitas mahasiswa Teknik Informatika Telkom University Purwokerto." | "Platform resmi kampus dengan teknologi agent tercanggih." |
| **Konkret** | "Hasil akhir: 1 aplikasi web live dengan API dan unit test." | "Menguasai teknologi masa depan kelas dunia." |

### Tone by Context
| Context | Tone | Contoh |
|---|---|---|
| Hero & Path | Tegas, optimis, jelas | "Kuasai fondasi engineering. Percepat karyamu dengan AI." |
| Cara Bergabung | Instruksional, tenang | "Daftar lewat LMS, pilih Path, lalu tunggu persetujuan Mentor." |
| Error / 404 | Membantu, tanpa lelucon berlebihan | "Halaman tidak ditemukan. Kembali ke beranda atau lihat 4 Path." |
| Privasi / Aturan | Eksplisit, transparan | "Situs ini tidak memasang formulir dan tidak mengumpulkan data pribadi." |

### Daftar Kata & Pola "AI Slop" yang Dilarang
- Pola klise: *"Bukan sekadar X, ini tentang Y"*, *"Di era digital yang serba cepat"*, *"Revolusioner"*, *"Mengubah dunia"*, *"Tanpa batas"*, *"Progresif"*, *"World-class"*.
- Klaim palsu yang melanggar fakta: `visco-agent-v2.0`, `SSO Telkom University`, `Visco Demo Day` (sebelum benar-benar diadakan), angka peserta/proyek karangan, atau kata `"Resmi"` yang mengesankan situs milik institusi kampus.
- Tombol generik: `"Pelajari Lebih Lanjut"` berulang tanpa konteks, `"Klik di sini"`, `"Mulai Sekarang!"` dengan tanda seru berlebihan. Gunakan kata kerja spesifik: `"Lihat 4 Path"`, `"Masuk LMS"`, `"Lihat silabus Web Dev"`.

---

## 5. Imagery & Iconography

- **Foto:** Hanya foto kegiatan nyata Visco atau foto asli **Pengurus**/**Mentor** dengan `consent = true` (rasio konsisten, WebP/AVIF, `alt` deskriptif). Dilarang memakai foto stok atau avatar AI palsu. Jika foto belum ada, tampilkan inisial nama atau fokus ke cuplikan **Karya** nyata.
- **Ikon:** Satu set konsisten **Lucide** (`stroke-width: 1.5px`, `20px–24px`).
- **Motif Dekoratif:** Garis grid arsitektural tipis (`1px`, memudar di tepi) dan aksen orbit/sparkle geometris ringan dalam SVG (`aria-hidden="true"`), tanpa animasi berat yang mengganggu bacaan.
