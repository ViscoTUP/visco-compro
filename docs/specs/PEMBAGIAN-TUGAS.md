# Pembagian Tugas — Tim Eksekutor Visco

Versi 1.0. Pasangan: `BACKLOG-LMS.md`, `BACKLOG-COMPRO.md`, `TASK-CARDS-*.md`. Jadwal dan jam dihasilkan dari data story yang sama. **Tidak ada keputusan terbuka.** Versi lama: `arsip/v0.x/PEMBAGIAN-TUGAS.md`.

## 1. Tim dan Cara Kerja
| Produk | Orang | Kemampuan | Area utama |
|---|---|---|---|
| LMS | **Faiz** | Fullstack (kuat backend) | Identitas, admin pengguna, keamanan, infrastruktur |
| LMS | **Aflah** | Fullstack (kuat backend) | Domain belajar dan konten (katalog, batch, pendaftaran, progres, struktur konten, media) |
| LMS | **Nanda** | Frontend | Sistem komponen dan layar rumit (belajar, editor), layar admin dan persetujuan, pengamat |
| Compro | **Khotir** | Fullstack | Seluruh pengembangan compro (antarmuka, CMS) |
| Compro | **Galang** | Backend; kepala tim teknikal | Platform compro (SEO, header, domain, deploy, analitik), koordinasi konten, keputusan, review |
| UI/UX | **Dzaky** (divisi UI/UX) | Desain | Merapikan hasil Stitch dan mendesain layar baru, satu sprint di depan implementasi |

**Kapasitas:** ±5 jam per orang per hari (owner). **Semua eksekutor memakai AI agent.** Dengan overhead rapat/review/perbaikan 25%, satu orang mengerjakan ±40 jam story per sprint (2 minggu).

### Aturan kerja dengan agen
- Satu kartu = satu PR kecil (≤ 400 baris) = satu agen = satu cabang. Dua agen tidak boleh mengubah berkas yang sama.
- Agen membaca `AGENTS.md`, `STANDAR-KODE.md`, kartu tugas, dan spesifikasi yang dirujuk. Ambiguitas dilaporkan sebagai `SPEC-GAP`, tidak ditebak.
- **Review manusia wajib** untuk semua PR. Review silang: Faiz ↔ Aflah untuk backend; Nanda mereview perubahan antarmuka (konsistensi UI); Khotir ↔ Galang untuk compro. Tidak ada yang menggabungkan PR sendiri.
- **Jalur panas** (autentikasi, otorisasi, kunci modul, impor roster, penghapusan data, akses CMS) direview **dua orang**, salah satunya Galang atau reviewer backend lain.
- Keputusan baru atau perubahan spesifikasi hanya lewat Galang (owner); agen tidak mengubah PRD, ERD, atau kontrak API.
- Kecepatan percepatan AI **belum terukur**. Ukur setelah Sprint 0 (jam nyata per kartu) dan hitung ulang jadwal.

## 2. Pembagian LMS
| Orang | Rilis 1 (jam) | Kartu rilis 1 | Kartu rilis 2 |
|---|---|---|---|
| Faiz | 328.5 | E0-1, E0-2, E0-3, E0-7, E1-1, E1-2, E1-3, E1-4, E1-5, E1-6, E1-7, E1-10, E1-11, E1-12, E1-13, E6-1, E6-3, E6-4, E6-6, E6-7, E7-7 | E1-15, E6-8, E6-9, E6-10, E6-11 |
| Aflah | 313.5 | E0-4, E0-6, E1-14, E2-1, E2-2, E2-3, E2-4, E2-5, E3-1, E3-3, E3-4, E4-1, E4-2, E4-3, E4-4, E6-5, E7-1, E7-6 | E5-2 |
| Nanda | 298.5 | E0-5, E1-8, E1-9, E1-11b, E1-12b, E2-6, E2-7, E2-8, E3-2, E3-5, E3-6, E4-5, E5-1, E6-2, E7-2, E7-3, E7-4, E7-5 | E4-6, E5-3 |
Beban sudah diseimbangkan (±8 sprint kerja per orang pada rilis 1). Detail kartu: `TASK-CARDS-LMS.md`.

**Urutan penting (jalur kritis):** E0 (fondasi) → E1-1 sampai E1-6 (autentikasi dan RBAC) → E2 (batch dan pendaftaran) → E3 (belajar) → E4 (konten) → E7 (kualitas dan rilis). Frontend (Nanda) memulai dari komponen (E0-5), lalu layar belajar (E3-5) dan editor (E4-5) yang paling rumit; layar sederhana dikerjakan sambil menunggu API.

## 3. Pembagian Compro
| Orang | Rilis (jam) | Kartu |
|---|---|---|
| Khotir | 180 | C0-1, C0-2, C0-3, C1-1, C1-2, C1-3, C2-1, C3-3, C4-1, C5-3 |
| Galang | 72 | C0-4, C2-2, C3-1, C3-2, C3-4, C4-2, C4-3, C5-1, C5-2 |
Konten (visi, misi, deskripsi path, tim, FAQ) disusun **PIC per path (divisi path)** dan PIC compro, dimasukkan lewat CMS. Detail: `TASK-CARDS-COMPRO.md`.
Setelah compro rilis, kapasitas Khotir dapat membantu LMS (mis. layar admin atau pengujian) sesuai kebutuhan.

## 4. Jadwal Indikatif (baseline tanpa faktor AI)
Mulai **Senin 26 Okt 2026**. Tanpa libur dan ujian.
| Rilis | Batas bawah | Konservatif |
|---|---|---|
| **Compro** | ≈4.5 sprint → 25 Des 2026 | 5 sprint → 1 Jan 2027 |
| **LMS rilis 1** | ≈8.2 sprint → 15 Feb 2027 | 13 sprint → 23 Apr 2027 |
| LMS rilis 2 (±103.5 jam tambahan) | setelah rilis 1 | |
- **Batas bawah** = beban orang terberat dibagi kapasitas (ketergantungan dianggap tidak menghambat). **Konservatif** = ketergantungan antar-kartu dihormati.
- **Sensitivitas AI agent** (hipotetis): faktor 1,5× memajukan LMS rilis 1 ke 8 Jan 2027 (batas bawah) dan 21 Feb 2027 (konservatif); faktor 2× ke 19 Des 2026 dan 22 Jan 2027.
- Ukuran story (S ≈ 4,5 jam, M ≈ 15 jam, L ≈ 30 jam) adalah **tebakan awal**. Setelah Sprint 0, ganti dengan jam nyata.
- Kendala yang tidak ada di perhitungan: libur dan ujian semester, keterlambatan konten dari divisi path, dan menunggu izin eksternal (lihat PRD bagian prasyarat rilis).

## 5. Dzaky (UI/UX)
- Merapikan hasil Stitch dan mendesain layar L-13 sampai L-23 dari `BRIEF-LAYAR-BARU-LMS.md`, serta halaman compro dari `BRIEF-STITCH-COMPRO.md`.
- **Satu sprint di depan** implementasi. Urutan desain: komponen dasar dan token → layar belajar (L-06) → dashboard dan katalog → registrasi dan login → persetujuan dan batch → editor dan panel admin → compro (hero, kartu path, halaman path, tim).
- Serah terima per layar lolos `CHECKLIST-REVIEW-UIUX.md`: komponen dan varian lengkap, semua state, token sebagai variabel, nama komponen konsisten.
- Jam kerja Dzaky mengikuti kesepakatan di prasyarat rilis (`PRD-lms.md` bagian 13).

## 6. Risiko
| Risiko | Dampak | Mitigasi |
|---|---|---|
| Kecepatan nyata tidak sesuai perkiraan | Jadwal bergeser | Ukur setelah Sprint 0; hitung ulang; geser story Should ke rilis berikutnya |
| Desain terlambat | Frontend menunggu | Desain satu sprint di depan; komponen dasar lebih dulu; prioritas layar |
| Autentikasi dan infrastruktur menumpuk di Faiz pada awal | Kartu lain menunggu | Kartu E1 diurutkan lebih awal; Aflah dan Nanda memakai sesi/data palsu pada awal; keputusan sudah final |
| Kode buatan agen tidak konsisten atau rapuh | Utang teknis dan celah keamanan | Aturan `STANDAR-KODE.md` ditegakkan CI; review manusia; jalur panas direview dua orang |
| Konten materi dan compro terlambat | Rilis kosong | PIC per path dengan tenggat; materi dimasukkan lewat editor sebelum batch pertama dibuka |
| Izin eksternal (data mahasiswa, server) belum ada | Mode cadangan atau penundaan deploy | Mode FALLBACK sudah dirancang; persetujuan server dicatat tertulis |
| Libur dan ujian | Kapasitas turun | Rencanakan sprint ringan; jangan menjadwalkan rilis di minggu ujian |
| Pengetahuan terpisah per area | Bila satu orang berhalangan, area berhenti | Review silang; README per modul |
