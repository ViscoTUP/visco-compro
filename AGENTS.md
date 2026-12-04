# AGENTS.md — visco-compro

Aturan untuk AI agent (dan manusia) yang bekerja di repo **visco-compro**. Berlaku untuk semua alat agen yang membaca `AGENTS.md`.

## 1. Baca sebelum bekerja (urutan wajib)
1. `GLOSSARY.md` — **kamus istilah domain baku** (wajib dipakai di kode, skema konten, dan copy)
2. `docs/specs/STANDAR-KODE.md` — **aturan anti-spageti, wajib dan ditegakkan CI** (bagian 11 untuk Astro)
3. `docs/specs/PRD-compro.md` — kebutuhan, model konten, kriteria penerimaan (`AC-CP-*`)
4. `docs/design/DESIGN-COMPRO.md` & `docs/design/design-tokens.css` — sistem desain, token, dan aturan `mobile-native`
5. `docs/brand/BRAND-GUIDELINES.md` & `docs/brand/CONTENT-STRATEGY.md` — warna resmi, tipografi, brand voice, dan aturan anti-AI-slop
6. `docs/adr/` — catatan keputusan arsitektur yang mengikat
7. Tiket GitHub Issue yang ditugaskan

Spesifikasi adalah **sumber kebenaran**. Jangan mengandalkan asumsi atau ingatan.

## 2. Stack (dipatok; jangan diganti)
Node.js 24 LTS · pnpm · TypeScript strict · Astro 6.x (`output: 'static'`, tanpa SSR Worker atau Keystatic runtime) · Tailwind CSS 4 · konten statis `src/content/` + `src/content.config.ts` (Zod) dikelola lewat GitHub PR · deploy Cloudflare Workers Static Assets · Cloudflare Web Analytics.
**Verifikasi dokumentasi resmi versi yang dipakai** (terutama Astro 6 Content Layer & Tailwind 4) sebelum implementasi.

## 3. Struktur (ringkas; lengkap di STANDAR-KODE bagian 11)
`src/pages` (rute tipis) · `src/components` (≤ 150 baris, tanpa logika data) · `src/layouts` · `src/content` & `src/content.config.ts` · `src/lib` (fungsi murni + tes) · `src/styles` (token).
Komponen tidak mengambil data sendiri; halaman memuat konten lewat `lib/` dan meneruskan lewat props.

## 4. Larangan keras
- Tidak ada pengambilan data di komponen; tidak ada formulir yang menyimpan data pengunjung; tidak ada dark mode.
- Tidak ada JavaScript klien tanpa pembenaran di PR (anggaran ≤ 30 KB gzip untuk halaman publik).
- Tidak ada `any`, `@ts-ignore`, `eslint-disable` (tanpa alasan dan ID spesifikasi), `console.log`, kode dikomentari, TODO tanpa ID.
- Tidak ada berkas `utils/helpers/common/misc`; tidak ada berkas > 250 baris, fungsi > 50 baris, kompleksitas > 10.
- Tidak ada dependensi baru tanpa verifikasi dan alasan; tidak ada `@latest`; versi dipatok pasti.
- Tidak ada rahasia, NIM/email asli, foto tanpa `consent=true`, atau PII di kode, log, atau fixture.
- Tidak ada pola copy "AI slop" atau klaim fiktif yang melanggar `BRAND-GUIDELINES.md` & `PRD-compro.md`.
- Jangan melonggarkan lint, tipe, batas modul, atau ambang cakupan agar lolos CI.
- Jangan mengerjakan hal di luar tiket tugas. Jangan merapikan kode lain di PR yang sama.

## 5. Cara kerja
1. Tulis rencana singkat (berkas, tes, risiko) di awal deskripsi PR.
2. Implementasikan **satu tiket GitHub Issue per PR** (≤ 400 baris berubah di luar lockfile/tes), tautkan dengan `Closes #<issue>`.
3. Tulis unit test Vitest yang namanya memuat ID `AC-CP-*` untuk seluruh logika `lib/` dan validasi konten.
4. Jalankan `pnpm verify` sampai hijau. Lampirkan ringkasannya.
5. **Ambiguitas atau pertentangan spesifikasi:** berhenti, tulis `SPEC-GAP` di PR/komentar Issue (kutipan, pertentangan, usulan). **Jangan menebak** dan jangan mengarang aturan bisnis atau field konten.
6. Laporkan jujur apa yang selesai, tidak selesai, dan tidak diuji.
7. Perubahan pada header keamanan, analitik, konfigurasi CI/deploy, atau token desain ditandai untuk review manusia kedua.

## 6. Perintah
```
pnpm install --frozen-lockfile
pnpm dev
pnpm verify     # format:check, lint, typecheck, astro check, test, check:unused, check:placeholders, build
```

## 7. Bahasa
Kode, nama berkas, komentar "mengapa", dan commit dalam **Bahasa Inggris**. Teks situs dalam **Bahasa Indonesia** (nada "kamu" lugas dan hangat), sesuai `BRAND-GUIDELINES.md`. Dokumen spesifikasi dalam Bahasa Indonesia.

## 8. Definition of Done
Lihat `docs/specs/STANDAR-KODE.md` bagian 9 (daftar periksa PR) dan kriteria penerimaan pada tiket GitHub Issue.
