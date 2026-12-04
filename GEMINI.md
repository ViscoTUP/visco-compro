# GEMINI.md — visco-compro (khusus Google Antigravity)

Aturan umum proyek ada di **`AGENTS.md`** (dibaca semua alat; baca itu terlebih dahulu). File ini hanya memuat penyesuaian khusus Antigravity. Bila bertentangan dengan AGENTS.md, file ini menang **hanya untuk perilaku Antigravity**; aturan anti-spageti dan arsitektur **tidak boleh dilonggarkan**.

## Penyesuaian Antigravity
- **Mode otonomi:** gunakan kebijakan yang **meminta persetujuan** sebelum menjalankan perintah yang mengubah sistem di luar repo (instalasi global, penghapusan berkas di luar proyek, akses jaringan ke layanan tak dikenal). Jangan memakai "always proceed" untuk perintah terminal.
- **Agen paralel (Manager view):** satu agen = satu kartu tugas = satu cabang. Jangan membiarkan dua agen mengubah berkas yang sama. Modul yang berbeda boleh dikerjakan paralel; perubahan lintas modul dikerjakan berurutan.
- **Artefak:** setiap tugas menghasilkan (1) rencana, (2) daftar berkas berubah, (3) hasil `pnpm verify`. Lampirkan di deskripsi PR.
- **Browser/uji UI:** boleh dipakai untuk memverifikasi tampilan terhadap `docs/design/DESIGN-COMPRO.md`, tanpa memasukkan data pribadi nyata.
- **Rahasia:** jangan membaca atau mengirim isi `.env`; gunakan `.env.example`.
- **Skill/aturan tambahan** (jika ada folder `.agents/`): hanya boleh menambah kemampuan, tidak boleh mengganti aturan di `AGENTS.md`.

## Catatan nama berkas
Konvensi Antigravity untuk override khusus alat adalah `GEMINI.md` di akar proyek (AGENTS.md dibaca bersama). Verifikasi di dokumentasi Antigravity versi yang dipakai bila konvensinya berubah.