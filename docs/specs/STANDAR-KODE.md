# Standar Kode & Aturan Anti-Spageti — Visco (LMS dan Compro)

Versi 1.0. **Wajib** dipatuhi manusia dan **AI agent**. Aturan di sini **ditegakkan oleh alat** (lint, uji batas modul, CI), bukan hanya himbauan: pelanggaran membuat CI gagal dan PR ditolak.

> Prinsip: kode yang mudah dibaca, satu tanggung jawab per bagian, arah dependensi satu arah, dan setiap perilaku punya tes. Bila aturan dan kenyamanan bertentangan, **aturan menang**.

---

## 1. Arsitektur Wajib (LMS)

### 1.1 Modular monolith berlapis
```
src/
  app/                      # Next.js: routing tipis (page, layout, route handler). TANPA logika bisnis
  modules/
    <modul>/                # auth, catalog, batches, enrollments, learning, content, admin, media, audit, privacy
      domain/               # tipe, aturan bisnis murni (tanpa I/O, tanpa framework, tanpa Prisma)
      application/          # use case (service) + port (interface) untuk I/O
      infrastructure/       # implementasi port: repository Prisma, email, Redis, penyimpanan berkas
      presentation/         # handler HTTP (validasi Zod, panggil use case) dan komponen UI modul
      index.ts              # SATU-SATUNYA pintu publik modul
  shared/                   # lintas modul: config, errors, logger, result, clock, policy, ids
  ui/                       # sistem komponen desain (tidak tahu apa pun soal domain)
  tests/                    # util tes, factory data, fixture
```

### 1.2 Arah dependensi (ditegakkan alat)
| Dari | Boleh mengimpor | DILARANG mengimpor |
|---|---|---|
| `domain` | `shared` (tipe murni) | `application`, `infrastructure`, `presentation`, Prisma, Next.js, React, Redis |
| `application` | `domain`, `shared` | `infrastructure`, `presentation`, Prisma, Next.js, React |
| `infrastructure` | `domain`, `application` (port), `shared`, Prisma, pustaka I/O | `presentation` |
| `presentation` | `application`, `domain` (tipe), `shared`, `ui` | `infrastructure` langsung |
| `app/` | `presentation` dan `index.ts` modul | `domain`, `application`, `infrastructure` langsung |
| Modul A | `index.ts` modul B (publik) | isi dalam modul B (`modules/B/**` selain `index.ts`) |
| `ui` | `shared` (tipe umum) | modul mana pun |

- **Prisma hanya boleh diimpor di `infrastructure/`** (dan skrip migrasi/seed). Tidak ada query database di komponen, handler, atau use case.
- **Komposisi** (menyambung port ke implementasi) dilakukan di satu tempat per modul: `modules/<modul>/index.ts` atau `shared/container.ts`.
- **Tidak ada siklus impor.** Satu siklus = CI gagal.

### 1.3 Pembagian tanggung jawab
| Lapisan | Tugas | Bukan tugasnya |
|---|---|---|
| Route handler / page | Parse permintaan, panggil satu use case, ubah hasil menjadi respons | Aturan bisnis, query, perulangan logika |
| Use case (application) | Mengatur alur satu skenario, memeriksa otorisasi lewat `policy`, memanggil repository | Detail HTTP, SQL, JSX |
| Domain | Aturan bisnis murni (mis. `isModuleUnlocked`, `computeBatchPhase`) | I/O apa pun |
| Repository | Menerjemahkan antara model domain dan database | Aturan bisnis |
| Komponen UI | Menampilkan data dan menangkap interaksi | Memanggil database, aturan bisnis, mengatur otorisasi |

---

## 2. Batas Kuantitatif (ditegakkan lint dan CI)
| Aturan | Batas | Alat |
|---|---|---|
| Panjang berkas | **≤ 250 baris** (kecuali tes, hasil generate, migrasi) | ESLint `max-lines` |
| Panjang fungsi | **≤ 50 baris** | ESLint `max-lines-per-function` |
| Kompleksitas siklomatik | **≤ 10** per fungsi | ESLint `complexity` |
| Kedalaman blok bersarang | **≤ 3** | ESLint `max-depth` |
| Parameter fungsi | **≤ 4**; lebih dari itu pakai satu objek bernama | ESLint `max-params` |
| Panjang komponen React | **≤ 150 baris** | ESLint `max-lines-per-function` (override komponen) |
| Jumlah ekspor per berkas | **≤ 8** | ESLint kustom/`import/max-exports` setara |
| Tipe `any` | **0** (`@typescript-eslint/no-explicit-any` = error) | ESLint |
| Non-null assertion `!` | **0** tanpa komentar bersyarat rujukan spesifikasi | ESLint |
| `eslint-disable`/`@ts-ignore` | **0** kecuali dengan alasan dan ID spesifikasi di komentar | ESLint `no-warning-comments` + review |
| Impor siklik | **0** | dependency-cruiser |
| Pelanggaran arah dependensi | **0** | eslint-plugin-boundaries dan dependency-cruiser |
| Kode mati/ekspor tak terpakai | **0** | knip |
| Ukuran PR | **≤ 400 baris berubah** (tidak termasuk lockfile, hasil generate, tes) | CI (cek ukuran diff) |
| Cakupan tes | `domain` + `application` **≥ 85%** baris; keseluruhan **≥ 70%** | Vitest coverage |
| Dependensi baru per PR | **0** kecuali dibenarkan di deskripsi PR | Review + CI (cek `package.json`) |

Satu PR = satu story/kartu tugas. PR yang melampaui batas harus dipecah.

---

## 3. Gaya dan Konvensi
- **TypeScript `strict`** (termasuk `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`). Tidak ada `any`; gunakan `unknown` lalu persempit dengan Zod.
- **Penamaan:** berkas `kebab-case.ts`; tipe/komponen `PascalCase`; fungsi/variabel `camelCase`; konstanta `UPPER_SNAKE_CASE`; enum nilai `UPPER_SNAKE_CASE`. Nama menjelaskan niat (`approveEnrollment`, bukan `handle`/`doIt`/`data2`).
- **Ekspor:** ekspor bernama. Ekspor default hanya untuk berkas yang diwajibkan Next.js (`page.tsx`, `layout.tsx`, `route.ts`, dsb.).
- **Impor:** alias `@/` ke `src/`; urutan impor otomatis (Prettier/ESLint). Tidak ada impor relatif yang naik lebih dari dua tingkat (`../../..` dilarang).
- **Satu tanggung jawab per berkas.** Berkas bernama `utils.ts`, `helpers.ts`, `common.ts`, `misc.ts` **dilarang**. Beri nama sesuai isinya (`slugify.ts`, `batch-phase.ts`).
- **Tidak ada duplikasi ketiga.** Boleh menyalin dua kali; pada kemunculan ketiga, ekstrak ke fungsi/komponen dengan nama jelas di lapisan yang tepat.
- **Tidak ada komentar yang menjelaskan "apa"**; komentar hanya untuk "mengapa" dan rujukan spesifikasi (`// BR-04`). Tidak ada kode yang dikomentari.
- **Tidak ada magic number/string.** Konstanta bernama di `shared/constants` atau di modulnya; batas bisnis diambil dari konfigurasi.
- **Formatter:** Prettier. **Lint:** ESLint (typescript-eslint strict + aturan di atas). Dijalankan otomatis (pre-commit dan CI).
- **Commit:** Conventional Commits (`feat(enrollments): ...`). Satu perubahan logis per commit.

---

## 4. Penanganan Kesalahan, Validasi, dan Logging
- **Validasi di batas sistem** dengan Zod: semua input HTTP, berkas CSV, variabel lingkungan (divalidasi saat aplikasi mulai; gagal cepat bila salah).
- **Kesalahan domain** berupa objek bertipe (`AppError` dengan `code` dari katalog di `API-CONTRACT-LMS.md`), bukan string bebas. Use case mengembalikan `Result<T, AppError>` atau melempar `AppError`; tidak melempar `Error` mentah ke lapisan presentasi.
- **Tidak menelan kesalahan.** `catch` kosong dilarang. Setiap `catch` mencatat atau mengubah kesalahan menjadi `AppError`.
- **Format respons kesalahan seragam** (lihat kontrak API). Pesan untuk pengguna dalam Bahasa Indonesia, tanpa detail internal.
- **Logging terstruktur** (pino), tingkat `debug/info/warn/error`. **Dilarang** mencatat password, token, cookie, isi email, NIM penuh, atau email lengkap (gunakan ID pengguna atau hash/penyamaran).
- **Waktu dan acak** diambil dari `Clock`/`IdGenerator` yang dapat disuntik agar dapat diuji. Tidak memanggil `Date.now()`/`Math.random()` langsung di domain.

---

## 5. Keamanan dalam Kode
- **Otorisasi di use case** lewat fungsi `policy` murni di `shared/policy` (`can(actor, action, resource)`), bukan di komponen atau di klien. Setiap use case yang membaca/mengubah data pengguna memanggil policy.
- **Deny by default:** tindakan tanpa aturan eksplisit ditolak.
- **Query berparameter saja.** SQL mentah hanya di berkas migrasi; tidak ada penyusunan SQL dari input.
- **Rahasia hanya dari variabel lingkungan** (divalidasi Zod). Tidak ada rahasia di repo, log, atau prompt ke agen.
- **Output Markdown wajib disanitasi** sebelum dirender. Tidak ada `dangerouslySetInnerHTML` kecuali pada keluaran sanitizer yang sudah teruji.
- **Cek kepemilikan data** (mencegah IDOR): akses ke objek milik pengguna lain harus lolos policy, bukan hanya ID benar.
- **Jalur panas** (autentikasi, otorisasi/RBAC, kunci modul, impor roster, penghapusan data) **wajib direview manusia kedua** dan punya tes negatif.

---

## 6. Pengujian
- **Piramida tes:** banyak tes unit (domain, application), tes integrasi (repository dengan PostgreSQL uji; handler dengan use case nyata), sedikit tes E2E (Playwright) untuk alur utama.
- **Setiap kriteria penerimaan (AC) di PRD punya minimal satu tes** dengan nama yang memuat ID AC (`it('AC-ENR-03: menolak pengajuan ... ')`).
- **Tes negatif wajib** untuk otorisasi: tiap endpoint diuji untuk peran yang tidak berhak.
- **Tes deterministik:** tidak bergantung waktu nyata atau urutan; memakai `Clock` palsu dan factory data.
- **Tidak ada tes yang dinonaktifkan** (`skip`/`only` dilarang di `main`).
- **Gerbang CI** (`pnpm verify`): `lint` → `typecheck` → `test` (+ coverage) → `check:boundaries` → `check:cycles` → `check:unused` → `build`. Gagal satu = PR ditolak.

---

## 7. Dependensi dan Rantai Pasokan
- **Versi dipatok pasti** (tanpa `^`/`~`, tanpa `@latest`) dan `pnpm-lock.yaml` di-commit. Versi mayor yang dipakai tertulis di `ARCHITECTURE-ADR-LMS.md`.
- **Sebelum menambah dependensi:** (1) pastikan paket **benar-benar ada** dan namanya tepat (hindari salah ketik dan paket yang dikarang), (2) periksa terakhir dirilis, pemelihara, jumlah unduhan, dan lisensi (**MIT/Apache-2.0/BSD/ISC saja**), (3) catat alasan dan alternatif di deskripsi PR. Utamakan pustaka standar dan dependensi yang sudah ada.
- **Verifikasi dokumentasi versi terkait** sebelum memakai API suatu pustaka (agen tidak boleh mengandalkan ingatan untuk API yang sering berubah, mis. Next.js, Prisma, Better Auth, Keystatic).
- **Pindai kerentanan** (`pnpm audit` di CI) dan **pemindaian rahasia** (mis. gitleaks) di CI; temuan tingkat tinggi memblokir.

---

## 8. Aturan Khusus untuk AI Agent
1. **Baca dulu:** `AGENTS.md`, kartu tugas, bagian PRD dan AC yang dirujuk, `STANDAR-KODE.md`, `ERD-DATA-MODEL-LMS.md`, `API-CONTRACT-LMS.md`.
2. **Rencanakan sebelum menulis:** tulis rencana singkat (berkas yang akan dibuat/diubah, tes, risiko) di awal deskripsi PR.
3. **Kerjakan hanya kartu tugas.** Jangan mengubah berkas atau perilaku di luar cakupan. Jangan "merapikan" kode lain dalam PR yang sama.
4. **Satu kartu = satu PR kecil** (≤ 400 baris). Bila lebih besar, pecah dan beri tahu.
5. **Spesifikasi adalah sumber kebenaran.** Bila ada **ambiguitas atau pertentangan**, **berhenti**: tulis `SPEC-GAP` (kutipan, pertentangan, usulan) di deskripsi PR dan jangan menebak. Jangan mengarang aturan bisnis, nama endpoint, atau kolom.
6. **Jangan melonggarkan aturan** (lint, tipe, batas modul, ambang cakupan) demi lulus CI. Perbaiki kodenya.
7. **Tes dulu atau bersamaan:** setiap perilaku baru datang dengan tes yang menyebut ID AC. Jangan menulis tes yang hanya memeriksa implementasi internal.
8. **Jalankan `pnpm verify` sampai hijau** sebelum menyatakan selesai, dan lampirkan ringkasan hasilnya.
9. **Jangan menambah dependensi** tanpa alasan dan verifikasi (bagian 7). Jangan memakai `@latest`.
10. **Jangan menyentuh rahasia, data nyata, atau server produksi.** Gunakan data dummy dan lingkungan lokal.
11. **Jangan menghapus atau melewati tes/penjaga keamanan** demi menyelesaikan tugas.
12. **Perubahan di jalur panas** (bagian 5) harus ditandai di PR agar direview manusia kedua.
13. **Laporkan jujur:** apa yang selesai, apa yang tidak, dan apa yang tidak diuji. Jangan menyatakan "sudah diuji" bila tidak dijalankan.
14. **Jaga struktur:** berkas baru ditempatkan sesuai lapisan (bagian 1). Tidak ada berkas "serba guna".

---

## 9. Daftar Periksa PR (diisi di deskripsi PR)
- [ ] Mengerjakan satu kartu tugas; ID kartu dan AC disebut
- [ ] Tidak ada perubahan di luar cakupan
- [ ] Arah dependensi dan batas modul lolos (`check:boundaries`, `check:cycles`)
- [ ] Batas ukuran (berkas, fungsi, kompleksitas) lolos
- [ ] Tes untuk tiap AC, termasuk tes negatif otorisasi bila relevan
- [ ] `pnpm verify` hijau; cakupan memenuhi ambang
- [ ] Tidak ada `any`, `eslint-disable`, `@ts-ignore`, kode dikomentari, TODO tanpa ID
- [ ] Tidak ada dependensi baru (atau dibenarkan dan diverifikasi)
- [ ] Tidak ada rahasia/PII di kode, log, atau fixture
- [ ] Jalur panas ditandai untuk review manusia kedua
- [ ] Dokumen terkait diperbarui bila perilaku berubah
- [ ] `SPEC-GAP` dilaporkan bila ada ambiguitas

---

## 10. Konfigurasi Penegak (disiapkan pada Sprint 0, kartu E0-5)
Dihasilkan satu kali dan di-commit; agen tidak boleh mengubah ambang tanpa persetujuan owner.
- `eslint.config.mjs` dengan aturan bagian 2 dan 3, `eslint-plugin-boundaries` dengan matriks bagian 1.2
- `.dependency-cruiser.cjs` (siklus, arah dependensi, larangan impor dalam modul)
- `knip.json`
- `vitest.config.ts` dengan ambang cakupan
- `tsconfig.json` strict
- `package.json` skrip: `lint`, `typecheck`, `test`, `check:boundaries`, `check:cycles`, `check:unused`, `build`, `verify`
- Husky + lint-staged (pre-commit) dan alur CI yang menjalankan `pnpm verify`

## 11. Compro (Astro)
Prinsip yang sama berlaku dengan struktur yang disesuaikan untuk Astro 6 statis penuh:
```
src/
  pages/          # rute tipis (memuat konten lewat lib/, meneruskan ke komponen via props)
  components/     # komponen presentasi (≤150 baris), tanpa pengambilan data
  layouts/        # shell HTML, SEO head, baseline mobile-native
  content/        # koleksi konten statis (dikelola via PR GitHub)
  content.config.ts # definisi Content Layer Astro 6 + skema validasi Zod
  lib/            # fungsi murni (pemuat konten, filter consent, seo, validasi) dengan tes Vitest
  styles/         # token desain (salinan dari docs/design/design-tokens.css)
```
- Komponen tidak mengambil data sendiri; halaman memuat konten lewat `lib/` dan meneruskan sebagai props.
- Batas ukuran bagian 2 berlaku. Tidak ada JavaScript klien kecuali dibenarkan di PR (anggaran ≤ 30 KB gzip untuk halaman publik).
- Aturan `mobile-native` wajib (`min-height: 100svh` pada hero, `:hover` dalam `@media (hover: hover) and (pointer: fine)`, `touch-action: manipulation`, `-webkit-tap-highlight-color: transparent`, target sentuh ≥ 44 px).
- Gerbang CI compro: `format:check` (pastikan LF via `.gitattributes` agar lolos lintas OS), `lint`, `typecheck`, `astro check`, tes `lib/` (Vitest menyebut ID AC), `check:unused` (`knip`), cek placeholder `[ISI]`, `build`, dan Lighthouse CI (lihat `PRD-compro.md`).
