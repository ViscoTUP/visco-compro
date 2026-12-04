# Pembagian Tugas & Alur Kerja Tim — Visco (v2.0)

Dokumen ini mengatur pembagian peran, aturan kerja GitHub Issues + Pull Request, serta gerbang CI/CD untuk **`visco-compro`** (dan ringkasan koordinasi lintas-repo dengan `visco-lms`).

---

## 1. Tim `visco-compro`

| Peran | Pemilik | Tanggung Jawab Utama |
|---|---|---|
| **Tech Lead & Platform** | **Galang** | Keputusan produk/arsitektur, setup CI/CD & GitHub Issues/Projects, SEO, header keamanan, analitik, domain `bif-visco.pwt.ac.id` & deploy Cloudflare, koordinasi konten, review PR |
| **Fullstack / Frontend** | **Khotir** | Setup token & font, layout & komponen Astro, tab interaktif 4 Path, halaman `/path/[slug]`, aksesibilitas & uji `mobile-native`, review silang PR |
| **Desain Hi-Fi (Figma)** | **Tim internal + AI** | Penyusunan Hi-Fi desktop (`1440px`) dan mobile (`390px`) mengacu pada `DESIGN-COMPRO.md` v2.0 & `BRAND-GUIDELINES.md` v2.0 sebelum pemecahan tiket implementasi |

*(Catatan: Tidak ada desainer terpisah bernama Dzaky pada pengerjaan `visco-compro` versi ini.)*

---

## 2. Alur Eksekusi Berbasis Tiket (GitHub Issues + CI/CD)

1. **Kunci Desain Hi-Fi terlebih dahulu:** Setelah dokumen spec & brand v2.0 selesai, tim menyusun & menyetujui Hi-Fi di Figma.
2. **Pecah Spec ke Tiket (`/to-tickets`):** Setelah Hi-Fi disetujui, [PRD-compro.md](./PRD-compro.md) dipecah menjadi tiket **vertical slice** di **GitHub Issues** (memakai template `.github/ISSUE_TEMPLATE/task-card.yml`) dan dipantau di **GitHub Projects**.
3. **1 Tiket = 1 Branch = 1 PR Kecil:**
   - Setiap tiket punya daftar **Blocked by** yang jelas; kontributor hanya mengambil tiket yang semua blocker-nya selesai.
   - Ukuran PR dijaga `≤ 400` baris perubahan (di luar lockfile/tes) dan wajib menautkan Issue (`Closes #<nomor>`) serta mencantumkan ID `AC-CP-*`.
4. **Wajib Unit Test & CI Gate:**
   - Setiap perilaku bisnis/loader/validasi/SEO wajib disertai **unit test Vitest** yang memuat ID `AC-CP-*` pada nama tesnya.
   - **GitHub Actions** menjalankan `pnpm verify` (`format:check`, `lint`, `typecheck`, `check:astro`, `test`, `check:unused`, `check:placeholders`, `build`, dan Lighthouse CI). PR tidak boleh digabung sebelum CI hijau dan direview minimal satu rekan (`Galang ↔ Khotir`).
5. **CD Otomatis:** Deploy ke Cloudflare Workers Static Assets hanya berjalan otomatis saat merge ke `main`/`master`.

### Pembagian Jalur Paralel Compro (setelah Hi-Fi disetujui)
- **Jalur A (Platform & Hygiene):** Perbaikan Prettier CRLF (`.gitattributes`), integrasi Tailwind 4 + `tokens.css` + font self-hosted, skrip `check:placeholders`, SEO/JSON-LD, `public/_headers`, analitik, dan deploy Cloudflare.
- **Jalur B (Konten & Antarmuka):** Skema `src/content.config.ts` + loader `src/lib/`, Layout & Navbar `mobile-native`, seksi Beranda (Hero, Stepper, 4 Path Tabs, Showcase Karya opsional, Cara Gabung, Pengurus, FAQ, Footer), serta halaman `/path/[slug]` dan `/kebijakan-privasi`.

---

## 3. Koordinasi untuk `visco-lms` (Repo Terpisah)

Untuk pengembangan `visco-lms` oleh tim LMS (**Faiz**, **Aflah**, **Nanda** + Galang):
- Terapkan pola **GitHub Issues + GitHub Projects** yang sama: pecah per **vertical slice** atau modul (`Auth/RBAC`, `Katalog/Batch/Enrollment`, `Learning/Progress`, `Editor Konten`).
- **Kontrak lebih dulu:** API contract (skema request/response Zod) disepakati sebelum paralel antara backend & frontend, sehingga frontend bisa jalan dengan mock terketat sesuai kontrak.
- **Gerbang Unit Test Wajib:** Setiap tiket LMS wajib menyertakan unit test domain/application + tes negatif otorisasi yang diverifikasi otomatis di GitHub Actions (beserta coverage gate sesuai `STANDAR-KODE.md`).
