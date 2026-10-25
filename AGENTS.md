# AGENTS.md — visco-compro

Aturan untuk AI agent (dan manusia) yang bekerja di repo **visco-compro**. Berlaku untuk semua alat agen yang membaca `AGENTS.md`.

## 1. Baca sebelum bekerja (urutan wajib)
1. `docs/spec/STANDAR-KODE.md` — **aturan anti-spageti, wajib dan ditegakkan CI** (bagian 11 untuk Astro)
2. `docs/spec/PRD-compro.md` — kebutuhan, model konten, kriteria penerimaan (AC-xx)
3. `docs/spec/DESIGN.md` — token desain (warna, tipografi, komponen)
4. `docs/spec/BRIEF-STITCH-COMPRO.md` — brief tampilan
5. Kartu tugas yang diberikan (`docs/spec/TASK-CARDS-COMPRO.md`, ID `C#-#`)

Spesifikasi adalah **sumber kebenaran**. Jangan mengandalkan asumsi atau ingatan.

## 2. Stack (dipatok; jangan diganti)
Node.js 24 LTS · pnpm · TypeScript strict · Astro 6.x (konten statis; hanya rute admin CMS yang server-rendered) · Tailwind CSS 4 · Keystatic (mode GitHub) · deploy Cloudflare (Workers Static Assets) · Cloudflare Web Analytics.
**Verifikasi dokumentasi resmi versi yang dipakai** (terutama kompatibilitas Astro, `@keystatic/astro`, dan adapter Cloudflare) sebelum implementasi.

## 3. Struktur (ringkas; lengkap di STANDAR-KODE bagian 11)
`src/pages` (rute tipis) · `src/components` (≤150 baris, tanpa logika data) · `src/layouts` · `src/content` (koleksi dari CMS) · `src/lib` (fungsi murni + tes) · `src/styles` (token).
Komponen tidak mengambil data sendiri; halaman memuat konten lewat `lib/` dan meneruskan lewat props.

## 4. Larangan keras
- Tidak ada pengambilan data di komponen; tidak ada formulir yang menyimpan data pengunjung.
- Tidak ada JavaScript klien tanpa pembenaran di PR (anggaran ≤ 30 KB gzip untuk halaman publik).
- Tidak ada `any`, `@ts-ignore`, `eslint-disable` (tanpa alasan dan ID spesifikasi), `console.log`, kode dikomentari, TODO tanpa ID.
- Tidak ada berkas `utils/helpers/common/misc`; tidak ada berkas > 250 baris, fungsi > 50 baris, kompleksitas > 10.
- Tidak ada dependensi baru tanpa verifikasi dan alasan; tidak ada `@latest`; versi dipatok pasti.
- Tidak ada rahasia, NIM/email asli, atau PII di kode, log, atau fixture.
- Jangan melonggarkan lint, tipe, batas modul, atau ambang cakupan agar lolos CI.
- Jangan mengerjakan hal di luar kartu tugas. Jangan merapikan kode lain di PR yang sama.

## 5. Cara kerja
1. Tulis rencana singkat (berkas, tes, risiko) di awal deskripsi PR.
2. Implementasikan **satu kartu per PR** (≤ 400 baris berubah).
3. Tulis tes yang namanya memuat ID AC. Tambahkan tes negatif otorisasi bila relevan.
4. Jalankan `pnpm verify` sampai hijau. Lampirkan ringkasannya.
5. **Ambiguitas atau pertentangan spesifikasi:** berhenti, tulis `SPEC-GAP` di PR (kutipan, pertentangan, usulan). **Jangan menebak** dan jangan mengarang aturan bisnis, endpoint, atau kolom.
6. Laporkan jujur apa yang selesai, tidak selesai, dan tidak diuji.
7. Perubahan pada konfigurasi CMS, akses editor, header keamanan, atau analitik ditandai untuk review manusia kedua.

## 6. Perintah
```
pnpm install --frozen-lockfile
pnpm dev
pnpm verify     # lint, typecheck, astro check, test lib/, check:placeholders, build, Lighthouse CI
```

## 7. Bahasa
Kode, nama berkas, komentar "mengapa", dan commit dalam **Bahasa Inggris**. Teks situs dalam **Bahasa Indonesia** (nada "kamu" santai), dikelola lewat CMS. Dokumen spesifikasi dalam Bahasa Indonesia.

## 8. Definition of Done
Lihat `STANDAR-KODE.md` bagian 9 (daftar periksa PR) dan kartu tugas.