# visco-compro — Company Profile Visco (Vibecoding Informatics)

Situs profil publik komunitas mahasiswa **Visco (Vibecoding Informatics)** — Prodi S1 Teknik Informatika, Telkom University Purwokerto (`https://bif-visco.pwt.ac.id/`, Instagram `@visco.tup`).

> **Status saat ini:** Paket spesifikasi & brand v2.0 serta **desain Hi-Fi di Figma** sudah disetujui ([buka Hi-Fi Figma](https://www.figma.com/design/cpU73zZ0lePw1j9mvilIV1/Untitled?node-id=0-1)), dan spesifikasi sudah dipecah menjadi 8 tiket kerja *vertical slice* (siap dibuat di GitHub Issues).

---

## Peta Dokumen (Sumber Kebenaran)

| Dokumen | Fungsi |
|---|---|
| [AGENTS.md](./AGENTS.md) | Aturan wajib kontributor manusia & AI agent |
| [GLOSSARY.md](./GLOSSARY.md) | Kamus istilah domain baku (`Path`, `Batch`, `Anggota`, `Peserta`, `Pengurus`, `Mentor`, `Karya`, dll.) |
| [PRD-compro.md](./docs/specs/PRD-compro.md) | Kebutuhan produk, struktur rute, model konten, dan kriteria penerimaan (`AC-CP-*`) |
| [STANDAR-KODE.md](./docs/specs/STANDAR-KODE.md) | Standar kode anti-spageti, batas ukuran, dan aturan pengujian |
| [PEMBAGIAN-TUGAS.md](./docs/specs/PEMBAGIAN-TUGAS.md) | Peran tim (`Galang` & `Khotir`), alur GitHub Issues, PR, unit test wajib, dan CI/CD |
| [DESIGN-COMPRO.md](./docs/design/DESIGN-COMPRO.md) | Arah visual, susunan 8 seksi beranda, `/pengurus`, halaman Path, motion `transitions.dev`, dan `mobile-native` |
| [design-tokens.css](./docs/design/design-tokens.css) | Token CSS Tailwind 4 + motion tokens `transitions.dev` (warna asli logo `#1135A7`, `#EDB3FD`, `#77AEFD`, CTA `#1B4EF5`, font) |
| [BRAND-GUIDELINES.md](./docs/brand/BRAND-GUIDELINES.md) | Palet, tipografi, aturan logo, *brand voice*, dan daftar anti-AI-slop |
| [CONTENT-STRATEGY.md](./docs/brand/CONTENT-STRATEGY.md) | Pilar konten, kurikulum 3 lapis + tools & skill dasar 4 Path, dan draf copywriting siap pakai |
| [docs/adr/](./docs/adr) | Keputusan arsitektur (Astro statis penuh, sistem visual, GitHub Issues + unit test gate) |

---

## Ringkasan Tech Stack
- **Framework:** Astro 6 (`output: 'static'`, Content Layer `src/content.config.ts` + Zod)
- **Styling & Motion:** Tailwind CSS 4 + token di `src/styles/tokens.css` + CSS transitions `transitions.dev` (tanpa GSAP/Lenis)
- **Bahasa & Kualitas:** TypeScript strict · ESLint · Prettier · Knip · Vitest
- **Hosting & Analitik:** Cloudflare Workers Static Assets · Cloudflare Web Analytics (tanpa cookie)

## Perintah Lokal
```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm run verify
```

### Catatan Hygiene Repo Saat Ini
- `pnpm run format:check` saat ini gagal di lingkungan Windows karena perbedaan line ending CRLF vs LF pada file awal repo (belum ada `.gitattributes`). Perbaikan ini masuk ke tiket hygiene repo awal saat eksekusi tiket dimulai.
- Aset di folder `Visco TUP/` masih berformat PNG; ekspor ulang logo V+orbit dan wordmark ke **SVG** menjadi prasyarat rilis produksi.
