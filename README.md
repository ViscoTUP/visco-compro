# Paket Spesifikasi Visco — Company Profile & LMS (v1.0, siap-agen)

Pemilik: Galang (Kepala Tim Teknikal). Paket ini ditulis agar **manusia dan AI agent** dapat membangun Company Profile dan LMS Visco tanpa menebak. **Tidak ada keputusan produk atau teknis yang terbuka**; hal yang bergantung pihak lain ditulis sebagai **prasyarat rilis** (tindakan, bukan pertanyaan).

## 1. Status
| Untuk | Siap? | Catatan |
|---|---|---|
| Mulai pengerjaan (Sprint 0 dan seterusnya) | **Ya** | Spesifikasi, model data, kontrak API, kartu tugas, dan aturan kode lengkap |
| Dikirim ke eksekutor (Faiz, Aflah, Nanda, Khotir) dan Dzaky | **Ya** | Salin dokumen sesuai bagian 4 |
| Dirilis ke pengguna | Setelah **prasyarat rilis** terpenuhi | `PRD-lms.md` bagian 13, `PRD-compro.md` bagian 9 |

## 2. Isi Paket
| Berkas | Isi | Untuk |
|---|---|---|
| `README.md` | Indeks ini | Semua |
| `00-ringkasan-pengurus.md` | Ringkasan non-teknis, jadwal, kebutuhan dari pengurus/kampus | Pengurus |
| `KEPUTUSAN-TERBUKA.md` | Catatan semua keputusan (tidak ada yang terbuka) dan aturan perubahan | Owner, tim |
| `PRD-lms.md` | Kebutuhan LMS: aturan bisnis, kriteria penerimaan (AC), mesin status, keamanan, konfigurasi, rilis | Semua, **agen** |
| `PRD-compro.md` | Kebutuhan compro: seksi, AC, model konten CMS, anggaran kualitas | Semua, **agen** |
| `ERD-DATA-MODEL-LMS.md` + `spec/schema.prisma` | Model data final, invarian, aturan domain, matriks akses | Backend, **agen** |
| `API-CONTRACT-LMS.md` | Endpoint, skema, kode kesalahan, rate limit | Semua, **agen** |
| `ARCHITECTURE-ADR-LMS.md` | Stack dan versi dipatok, topologi, infrastruktur, ADR | Backend, DevOps, **agen** |
| `STANDAR-KODE.md` | **Aturan anti-spageti** dan aturan khusus agen, ditegakkan CI | Semua, **agen** |
| `BACKLOG-LMS.md`, `BACKLOG-COMPRO.md` | Story, pemilik, ukuran, sprint, jadwal indikatif | Semua |
| `TASK-CARDS-LMS.md`, `TASK-CARDS-COMPRO.md` | Kartu tugas satu PR per kartu | **Agen** |
| `PEMBAGIAN-TUGAS.md` | Siapa mengerjakan apa, aturan kerja dengan agen, jadwal, risiko | Semua |
| `DESIGN.md` | Design system (token, tipografi, komponen, warna per path) | UI/UX, FE, **agen** |
| `BRIEF-STITCH-LMS.md`, `BRIEF-LAYAR-BARU-LMS.md`, `PROMPTS-STITCH-LMS.md`, `BRIEF-STITCH-COMPRO.md` | Brief dan prompt desain | Dzaky |
| `CHECKLIST-REVIEW-UIUX.md` | Review desain terhadap DESIGN.md dan aturan bisnis | Dzaky, reviewer |
| `repo-templates/lms/`, `repo-templates/compro/` | `AGENTS.md` dan `GEMINI.md` untuk tiap repo | Setup repo |
| `arsip/` | Versi lama | Referensi |

## 3. Urutan Baca
| Peran | Urutan |
|---|---|
| **AI agent** (per kartu) | `AGENTS.md` → `STANDAR-KODE.md` → kartu tugas → bagian PRD/AC yang dirujuk → `ERD-DATA-MODEL-LMS.md`/`schema.prisma` → `API-CONTRACT-LMS.md` → `ARCHITECTURE-ADR-LMS.md` |
| Backend | PRD-lms → ERD → API → ARCHITECTURE → STANDAR-KODE → TASK-CARDS-LMS |
| Frontend | PRD-lms → DESIGN → brief layar → API → STANDAR-KODE → TASK-CARDS-LMS |
| Compro | PRD-compro → DESIGN → BRIEF-STITCH-COMPRO → STANDAR-KODE (bagian 11) → TASK-CARDS-COMPRO |
| Dzaky | DESIGN → BRIEF-STITCH-LMS → BRIEF-LAYAR-BARU-LMS → BRIEF-STITCH-COMPRO → CHECKLIST-REVIEW-UIUX |
| Pengurus | 00-ringkasan-pengurus |

## 4. Menyiapkan Repo (Sprint 0, kartu E0-7 dan C0-1)
1. Buat repo `visco-lms` dan `visco-compro`.
2. Salin ke tiap repo: `AGENTS.md` dan `GEMINI.md` dari `repo-templates/<produk>/` ke akar repo.
3. Salin dokumen spesifikasi yang relevan ke `docs/spec/` (LMS: PRD-lms, ERD, `schema.prisma`, API, ARCHITECTURE, STANDAR-KODE, DESIGN, TASK-CARDS-LMS; compro: PRD-compro, DESIGN, BRIEF-STITCH-COMPRO, STANDAR-KODE, TASK-CARDS-COMPRO).
4. Agen membaca `AGENTS.md` otomatis; `GEMINI.md` untuk Google Antigravity (lihat catatan P15 di `KEPUTUSAN-TERBUKA.md`).
5. Pasang penegak kualitas (kartu E0-3) **sebelum** fitur pertama.

## 5. Konvensi
| Penanda | Arti |
|---|---|
| `BR-xx`, `AC-xxx-nn`, `NFR-xx`, `SEC-xx`, `API-nn`, `INV-nn` | Aturan bisnis, kriteria penerimaan, non-fungsional, keamanan, endpoint, invarian |
| `E#-#`, `C#-#` | Story/kartu LMS dan compro |
| `SPEC-GAP` | Laporan agen/manusia bila spesifikasi ambigu atau bertentangan; **jangan menebak** |
| **R1 / R2** | Rilis 1 (Must) dan rilis 2 (Should) |

Bila dua dokumen bertentangan: `KEPUTUSAN-TERBUKA.md` dan PRD menang atas dokumen lain; ERD/API menang atas brief desain. Laporkan sebagai `SPEC-GAP`.

## 6. Hal yang Perlu Diketahui
- **Jadwal** di backlog adalah perkiraan awal tanpa data kecepatan nyata. Hitung ulang setelah Sprint 0 dengan jam nyata dan faktor percepatan AI yang terukur.
- **Versi pustaka** dipatok oleh jalur versi di `ARCHITECTURE-ADR-LMS.md`; agen memverifikasi dokumentasi resmi sebelum memakai API pustaka. Prisma 8 (RC) **tidak** dipakai.
- **Nama berkas Antigravity:** dipakai `GEMINI.md`, bukan `ANTIGRAVITY.md` (alasan di `KEPUTUSAN-TERBUKA.md` bagian 2).
- **Perubahan keputusan** hanya lewat owner (Galang), kemudian dokumen dan backlog dihasilkan ulang.
