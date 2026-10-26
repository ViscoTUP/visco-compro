# DESIGN.md — Visco Design System (Draft 0.1)

Dipakai bersama oleh **Company Profile** dan **LMS** agar tampilan konsisten.

> Legenda: **[Sumber]** = berasal dari aset yang diberikan owner (logo, palette Color Hunt). **[Usulan]** = rekomendasi desain, belum disetujui. **[Verifikasi]** = perlu dicek ke file aset asli.

---

## 1. Brand Foundation

### Identitas visual [Sumber: logo]
- Logo: huruf **V** bergradasi biru, orbit tipis biru muda yang melingkari, dan bintang 4 sudut (sparkle) pink lilac.
- Wordmark **VISCO** berwarna biru tua, tebal, huruf kapital geometris; di bawahnya pil lilac berisi "TELKOM UNIVERSITY PURWOKERTO" huruf kapital dengan jarak antarhuruf lebar.
- Kesan: modern, teknologi, ramah, sedikit "ruang angkasa/eksplorasi" (orbit + sparkle).

### Kepribadian brand [Usulan, perlu persetujuan pengurus]
Ramah, antusias, modern, dan mudah didekati. Bukan korporat kaku, bukan terlalu playful.

### Motif visual [Usulan, diturunkan dari logo]
- **Orbit**: garis lengkung tipis sebagai dekorasi latar dan pembatas seksi
- **Sparkle**: ikon bintang 4 sudut sebagai aksen kecil (penanda "baru", highlight, empty state)
- **Gradasi biru**: untuk hero, kartu unggulan, dan tombol utama

---

## 2. Color Tokens

### Palette inti [Sumber: Color Hunt 1B4EF5 · 3874FF · 5996FF · F4CEFF]
| Token | Hex | Peran |
|---|---|---|
| `--color-primary-700` | `#1B4EF5` | Warna utama: tombol primer, link, elemen aktif |
| `--color-primary-500` | `#3874FF` | Hover, gradasi, ikon |
| `--color-primary-300` | `#5996FF` | Aksen, ilustrasi, border highlight |
| `--color-accent-200` | `#F4CEFF` | Aksen lembut: badge, pil, latar highlight, sparkle |

### Warna turunan [Usulan]
| Token | Hex | Peran |
|---|---|---|
| `--color-navy-900` | `#10247A` | Teks judul, wordmark; **[Verifikasi]** ambil nilai asli dari file logo, ini perkiraan visual |
| `--color-primary-50` | `#EEF3FF` | Latar seksi, hover lembut |
| `--color-primary-100` | `#D9E5FF` | Border, divider biru |
| `--color-ink-900` | `#0F172A` | Teks utama |
| `--color-ink-600` | `#475569` | Teks sekunder |
| `--color-ink-300` | `#CBD5E1` | Border netral |
| `--color-surface` | `#FFFFFF` | Latar kartu/halaman |
| `--color-surface-alt` | `#F8FAFF` | Latar halaman alternatif |

### Warna semantik [Usulan]
| Token | Hex | Peran |
|---|---|---|
| `--color-success` | `#16A34A` | Materi selesai, berhasil |
| `--color-warning` | `#D97706` | Peringatan |
| `--color-danger` | `#DC2626` | Error, hapus |
| `--color-info` | `#3874FF` | Informasi (memakai primary-500) |

### Aturan kontras (hasil perhitungan, WCAG)
| Kombinasi | Rasio perkiraan | Boleh dipakai untuk |
|---|---|---|
| Putih di atas `#1B4EF5` | ±6.1:1 | Teks tombol primer (lolos AA) |
| Putih di atas `#3874FF` | ±4.1:1 | Hanya teks besar (≥18px tebal/24px) atau ikon |
| Putih di atas `#5996FF` | ±2.9:1 | **Tidak untuk teks**; dekoratif saja |
| Teks `ink-900`/`navy-900` di atas `#F4CEFF` | Tinggi | Badge dan pil lilac |

Rekomendasi: tombol primer memakai `#1B4EF5`, hover `#3874FF` hanya jika teks tetap terbaca (gunakan underline/shadow sebagai penegas). Jangan menaruh teks putih pada `#5996FF` atau `#F4CEFF`. Cek ulang dengan alat kontras sebelum rilis.

### Gradasi [Usulan]
- `--gradient-brand`: `linear-gradient(135deg, #1B4EF5 0%, #3874FF 55%, #5996FF 100%)`
- `--gradient-soft`: `linear-gradient(180deg, #EEF3FF 0%, #FFFFFF 100%)`

### Dark mode [TBD]
Belum diputuskan. Token disusun sebagai CSS variables sehingga dark mode bisa ditambahkan tanpa mengubah komponen.

---

## 3. Typography

Wordmark pada logo tampak mirip **Montserrat** (geometris, tebal) **[Verifikasi]**.

| Peran | Font [Usulan] | Alasan |
|---|---|---|
| Heading | Montserrat (600-800) | Selaras dengan wordmark |
| Body & UI | Inter (400-600) | Sangat terbaca untuk teks panjang materi |
| Kode | JetBrains Mono / ui-monospace | Materi vibe coding akan banyak berisi kode |

Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`. Muat font lewat self-hosting/subset agar cepat.

### Skala tipografi [Usulan]
| Token | Ukuran / line-height | Pemakaian |
|---|---|---|
| `display` | 48-56 / 1.1 | Hero compro |
| `h1` | 36 / 1.2 | Judul halaman |
| `h2` | 28 / 1.25 | Judul seksi |
| `h3` | 22 / 1.3 | Sub-seksi, judul kartu |
| `body-lg` | 18 / 1.6 | Paragraf utama |
| `body` | 16 / 1.6 | Teks standar (minimum untuk konten materi) |
| `small` | 14 / 1.5 | Meta, label |
| `caption` | 12 / 1.4 | Hanya untuk keterangan non-kritis |

Label pil seperti pada logo ("TELKOM UNIVERSITY PURWOKERTO"): huruf kapital, letter-spacing lebar (`0.12em`), bobot 600.

---

## 4. Spacing, Radius, Elevation [Usulan]

- Skala spacing basis 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96
- Radius: `sm 8px` (input), `md 12px` (kartu), `lg 20px` (kartu hero), `pill 999px` (badge, tombol, mengikuti pil pada logo)
- Elevation: `shadow-sm` `0 1px 2px rgba(16,36,122,.06)`, `shadow-md` `0 8px 24px rgba(27,78,245,.10)` (bayangan bernuansa biru, bukan abu murni)
- Lebar konten maksimum: 1200px (compro), 1280px (LMS), area baca materi 720px

### Breakpoint
`sm 640` · `md 768` · `lg 1024` · `xl 1280`. Mobile-first.

---

## 5. Komponen Inti [Usulan]

| Komponen | Spesifikasi ringkas |
|---|---|
| Button primary | Bg `primary-700`, teks putih, radius pill, tinggi 44px (target sentuh minimum), focus ring 3px `primary-300` |
| Button secondary | Border `primary-700`, teks `primary-700`, bg transparan |
| Button ghost | Tanpa border, teks `primary-700`, hover bg `primary-50` |
| Badge/pil | Bg `accent-200`, teks `navy-900`, uppercase kecil |
| Card | Bg putih, radius 12-20, border `primary-100`, hover naik sedikit + `shadow-md` |
| Input | Tinggi 44px, radius 8, border `ink-300`, focus border `primary-700` + ring |
| Navbar | Sticky, latar putih/blur, logo kiri, CTA kanan; di mobile jadi menu hamburger |
| Progress bar | Track `primary-100`, fill `gradient-brand`, label persentase di samping |
| Sidebar modul (LMS) | Daftar modul/materi, ikon status: belum, sedang, selesai (success) |
| Empty state | Ilustrasi sparkle + teks singkat + aksi |
| Toast/alert | Warna semantik, ikon + teks (jangan hanya warna) |

### Ikon
Satu set konsisten bergaya outline, mis. Lucide [Usulan].

---

## 6. Layout per Produk

### 6.1 Company Profile (wireframe teks) [Usulan]
```
[Navbar: Logo | Tentang | Bootcamp | Tim | FAQ | Kontak | (Masuk LMS)]
[Hero: judul besar + subjudul + 2 CTA (Lihat Bootcamp / Masuk LMS)
       ilustrasi V + orbit di kanan, latar gradient-soft]
[Seksi: Apa itu Visco? 3 poin nilai]
[Seksi: 4 Path Bootcamp, grid kartu (UI/UX, Web Development, Mobile Development, AI)]
[Seksi: Cara bergabung, 3 langkah]
[Seksi: Tim / Pengurus]
[FAQ accordion]
[CTA akhir + Footer: kontak, sosmed, "Telkom University Purwokerto"]
```

### 6.2 LMS (wireframe teks) [Usulan]
```
Peserta
- Login: kartu tengah, logo, tombol masuk
- Dashboard: sapaan, "Lanjutkan belajar" (kartu bootcamp terakhir + progress), bootcamp diikuti
- Katalog: grid 4 path + filter/pencarian sederhana
- Detail bootcamp: deskripsi, daftar modul, tombol Gabung
- Belajar: kiri sidebar modul, tengah konten materi (max 720px),
           bawah tombol "Tandai selesai" + Sebelumnya/Berikutnya

Mentor
- Dashboard bootcamp yang diampu
- Editor modul/materi (urut, draft/publish)
- Daftar peserta dan progres [TBD]

Admin
- Dashboard ringkasan
- Manajemen pengguna dan peran
- Manajemen bootcamp dan penugasan mentor
```
Layout aplikasi LMS: sidebar kiri (desktop) / bottom bar atau drawer (mobile), konten utama di kanan.

---

## 7. Motion [Usulan]
- Durasi 150-250ms, easing `ease-out`
- Dekorasi orbit boleh bergerak sangat pelan di hero compro; hormati `prefers-reduced-motion`
- Tanpa animasi pada konten bacaan LMS

## 8. Aksesibilitas
- Target WCAG 2.1 AA
- Focus state terlihat di semua elemen interaktif
- Informasi tidak hanya lewat warna
- Gambar punya teks alternatif, tombol ikon punya label
- Tinggi target sentuh minimal 44px

## 9. Implementasi Token (contoh CSS) [Usulan]
```css
:root {
  --color-primary-700: #1B4EF5;
  --color-primary-500: #3874FF;
  --color-primary-300: #5996FF;
  --color-accent-200:  #F4CEFF;
  --color-navy-900:    #10247A;
  --color-primary-50:  #EEF3FF;
  --color-primary-100: #D9E5FF;
  --color-ink-900:     #0F172A;
  --color-ink-600:     #475569;
  --color-ink-300:     #CBD5E1;
  --color-surface:     #FFFFFF;
  --radius-md: 12px;
  --radius-pill: 999px;
  --font-heading: "Montserrat", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
}
```
Jika LMS memakai Tailwind, token yang sama dipetakan ke `theme.extend`. Compro dan LMS mengambil nilai dari sumber token yang sama.

## 10. Referensi Visual [TBD, perlu keputusan owner]
Belum ada referensi. Rekomendasi cara menetapkannya cepat:
1. Kumpulkan 2-3 contoh landing komunitas/bootcamp yang disukai tim (untuk compro).
2. Kumpulkan 2-3 contoh antarmuka belajar online (untuk LMS), fokus pada halaman belajar dan dashboard progres.
3. Tandai apa yang disukai dari tiap referensi (tata letak, warna, tipografi). Hasilnya jadi dasar revisi `DESIGN.md` v0.2.

## 11. Open Questions
1. Apakah file logo vektor (SVG) tersedia, dan berapa nilai warna asli wordmark?
2. Apakah ada pedoman branding dari kampus/HMIF yang harus diikuti?
3. Dark mode perlu di MVP?
4. Font Montserrat + Inter disetujui?
5. Referensi desain yang disukai tim (lihat bagian 10)?
6. Tone bahasa antarmuka: "kamu" santai atau lebih formal?

## 12. Warna Tema per Path (v1.0)
| Path | Tema | Token |
|---|---|---|
| UI/UX | Lilac | `ACCENT_200` (`#F4CEFF`) |
| Web Development | Biru utama | `PRIMARY_700` (`#1B4EF5`) |
| Mobile Development | Biru sedang | `PRIMARY_500` (`#3874FF`) |
| AI | Biru muda | `PRIMARY_300` (`#5996FF`) |
Ilustrasi kartu memakai latar pastel turunan token ini. Teks di atas `ACCENT_200`/`PRIMARY_300` memakai warna gelap (`ink-900`/`navy-900`), bukan putih. Tanpa dark mode.
