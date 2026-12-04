# Content Strategy & Copywriting — Visco (`visco-compro`)

Dokumen strategi konten, pemetaan pilar, silabus 3-lapis untuk keempat **Path**, serta draf copywriting siap pakai (bebas AI slop) untuk situs **Compro** Visco.

---

## 1. Konteks & Target Audiens

- **Komunitas:** **Visco (Vibecoding Informatics)** — komunitas mahasiswa Prodi S1 Teknik Informatika Telkom University Purwokerto (bukan situs resmi institusi kampus).
- **Target Audiens Utama:** Mahasiswa Teknik Informatika Telkom University Purwokerto (terutama semester awal hingga menengah) yang:
  1. Masih awam soal cara kerja AI maupun cara memanfaatkannya secara produktif untuk desain dan pemrograman, atau
  2. Sudah sering memakai AI (ChatGPT/Cursor/dll.) tetapi hanya copy-paste tanpa memahami fondasi kode/desainnya.
- **Audiens Sekunder:** Pengurus himpunan/prodi, calon kolaborator, dan mahasiswa IF lain yang ingin melihat kredibilitas **Pengurus** dan **Karya** nyata komunitas.
- **Tujuan Utama Compro:**
  1. Menjelaskan posisi Visco secara jujur: **Fondasi Kuat → Akselerasi AI**.
  2. Memudahkan calon **Peserta** memilih satu (atau lebih) dari **4 Path** sesuai minatnya.
  3. Mengarahkan mahasiswa IF TUP ke **LMS** (`Masuk LMS`) atau kanal resmi `@visco.tup` saat pendaftaran **Batch** belum dibuka.

---

## 2. Tiga Pilar Konten

| Pilar | Fokus Pesan | Bentuk di Compro | Bentuk di Kanal Sekunder (`@visco.tup`) |
|---|---|---|---|
| **1. Fondasi Sebelum Ngebut** | AI bukan pengganti paham dasar. Di Visco kamu belajar cara kerja teknologi dulu baru mempercepat eksekusi. | Hero two-tone + Stepper 3 tahap ("Cara Belajar di Visco") | Carousel singkat perbandingan "Copy-Paste AI vs Paham Fondasi + AI" |
| **2. Empat Jalur Spesifik** | Jalur belajar terstruktur dengan output nyata, tanpa syarat ribet dan tanpa klaim kosong. | Tab interaktif 4 Path di Beranda + 4 halaman `/path/<slug>` | Breakdown mingguan apa yang dibangun di tiap Path |
| **3. Karya Nyata Mahasiswa IF** | Bukti lebih kuat daripada slogan: tunjukkan proyek, UI, dan repo nyata buatan anggota. | Seksi Showcase **Karya** (opsional, hanya tampil jika data nyata tersedia) + Profil **Pengurus** | Demo singkat proyek anggota & dokumentasi ngumpul bareng |

### Funnel Distribusi (ORB)
- **Borrowed / Rented** (`@visco.tup` Instagram, grup angkatan WhatsApp, event prodi) → menarik perhatian mahasiswa IF TUP.
- **Owned** (`https://bif-visco.pwt.ac.id/` Compro) → memberi kejelasan kurikulum **4 Path**, aturan pendaftaran, dan bukti **Karya**.
- **Conversion** (`LMS_URL` — `visco-lms`) → pendaftaran akun & pengajuan **Batch**.

---

## 3. Kurikulum 3-Lapis untuk 4 Path (Acuan Halaman `/path/<slug>`)

Setiap **Path** memakai pola konsisten: **1. Fondasi → 2. Praktik Terarah → 3. Akselerasi AI & Karya Nyata**.

### 3.1 `ui-ux` — UI/UX Design
- **Ringkasan (≤ 140 karakter):** Rancang antarmuka yang rapi dan mudah dipakai—dari riset dasar, komponen Figma, hingga validasi desain berbantuan AI.
- **Apa yang dipelajari:**
  - *Fondasi:* Hirarki visual, tipografi, kontras warna aksesibel (WCAG), user flow, dan wireframe.
  - *Praktik:* Figma Auto Layout, komponen reusable, token warna/spasi, dan prototype interaktif.
  - *Akselerasi AI:* Eksplorasi variasi tata letak dan microcopy dengan AI, lalu mengaudit hasilnya agar bebas pola generik ("AI slop").
- **Hasil akhir:** 1 studi kasus UI/UX lengkap beserta prototype interaktif yang siap diuji ke pengguna.
- **Tools yang dipakai:** Figma & FigJam (akun Starter gratis di browser atau desktop), serta ChatGPT/Gemini gratis untuk eksplorasi copy.
- **Skill dasar minimal:** Terbiasa mengoperasikan laptop dan browser serta memahami istilah antarmuka dasar berbahasa Inggris (*font*, *spacing*, *contrast*). Tidak perlu bisa menggambar ilustrasi maupun punya portofolio desain sebelumnya.

### 3.2 `web-development` — Web Development
- **Ringkasan (≤ 140 karakter):** Bangun aplikasi web modern yang siap tayang—mulai dari HTML/CSS, TypeScript, integrasi API, hingga workflow coding bersama AI.
- **Apa yang dipelajari:**
  - *Fondasi:* HTML semantik, CSS/Tailwind responsif, logika JavaScript/TypeScript, Git, dan cara kerja HTTP/REST API.
  - *Praktik:* Struktur komponen modern, validasi data, integrasi backend/API, dan penulisan tes dasar.
  - *Akselerasi AI:* Memakai AI coding assistant secara terarah—membaca diff, debugging, dan menulis unit test, bukan sekadar copy-paste.
- **Hasil akhir:** 1 aplikasi web responsif yang teruji dan sudah terdeploy online.
- **Tools yang dipakai:** Visual Studio Code (VS Code), Node.js (LTS), Git & akun GitHub gratis, serta browser modern dengan DevTools.
- **Skill dasar minimal:** Paham logika pemrograman dasar (variabel, tipe data, percabangan `if/else`, perulangan `for/while`, dan fungsi setara kuliah semester 1) serta siap menjalankan perintah terminal dasar. HTML/CSS hingga TypeScript dipelajari dari dasar di LMS.

### 3.3 `mobile-development` — Mobile Development
- **Ringkasan (≤ 140 karakter):** Buat aplikasi mobile yang nyaman disentuh di HP—dari navigasi, manajemen state, konsumsi API, hingga percepatan slicing UI dengan AI.
- **Apa yang dipelajari:**
  - *Fondasi:* Siklus layar aplikasi mobile, navigasi antar-halaman, manajemen state dasar, dan prinsip UX layar sentuh.
  - *Praktik:* Membangun aplikasi lintas platform dengan Flutter (Dart), integrasi REST API, dan penyimpanan data lokal.
  - *Akselerasi AI:* Mempercepat pembuatan komponen UI, refactoring state, dan pemeriksaan edge-case di perangkat nyata dengan AI.
- **Hasil akhir:** 1 aplikasi mobile Flutter fungsional (APK/demo) yang berjalan mulus di ponsel.
- **Tools yang dipakai:** Android Studio, Flutter SDK, Git & GitHub, serta HP Android fisik (via USB Debugging) atau Android Emulator.
- **Skill dasar minimal:** Paham logika pemrograman dasar dan konsep dasar OOP (*class*, *object*, *method*) serta struktur data (`list`/`map`), dan pernah menjalankan minimal satu proyek kode sederhana sebelumnya.

### 3.4 `ai` — AI (Applied AI Engineering)
- **Ringkasan (≤ 140 karakter):** Pahami cara kerja AI di balik layar dan integrasikan LLM serta pencarian dokumen (RAG) ke dalam aplikasi nyata yang bisa dipakai.
- **Apa yang dipelajari:**
  - *Fondasi:* Cara kerja LLM (token, context window, temperatur), prompt terstruktur, serta mengenali dan mengevaluasi halusinasi AI.
  - *Praktik:* Memanggil API model AI dengan Python (`structured output` JSON), konsep *embedding*, serta menyusun alur RAG tanya-jawab dokumen secara visual menggunakan **Langflow** yang terhubung ke API/kode Python.
  - *Akselerasi AI:* Merakit mini-aplikasi atau asisten AI berbasis web/CLI dengan manajemen API key yang aman dan pengujian output.
- **Hasil akhir:** 1 mini-aplikasi Python/Langflow berbasis AI/RAG yang berjalan dengan studi kasus dokumen nyata.
- **Tools yang dipakai:** Python 3.10/3.11+ (`venv` / `uv`), VS Code, **Langflow**, akses API LLM gratis (Google AI Studio / Groq), Git & GitHub, dan Postman/Bruno. *(Tidak mewajibkan Docker atau n8n.)*
- **Skill dasar minimal:** Bisa menulis program Python dasar (fungsi, perulangan, pengolahan data JSON/`dict`/`list`) dan memahami konsep dasar HTTP request–response. Tidak perlu latar belakang matematika lanjut atau training model ML dari nol.

---

## 4. Draf Copywriting Siap Pakai (Beranda & Halaman Pendukung)

*(Seluruh teks di bawah mengikuti aturan `better-writing`: kalimat aktif, Bahasa Indonesia "kamu", nol AI slop, kata kerja jelas pada tombol, dan taat pada `GLOSSARY.md`.)*

### Navbar
- Tautan: `Cara Belajar` · `Path` · `Cara Gabung` · `Pengurus` · `FAQ`
- Tombol utama: `Masuk LMS` *(atau `Hubungi via @visco.tup` saat status pendaftaran belum aktif)*

### Hero (Two-Tone H1 ala Stripe + Tag Kampus)
- **Badge / Pil:** `S1 TEKNIK INFORMATIKA · TELKOM UNIVERSITY PURWOKERTO`
- **H1 Bagian 1 (Tinta Gelap `#0F172A`):** `Kuasai fondasi engineering.`
- **H1 Bagian 2 (Muted Slate `#475569` / Aksen `#1B4EF5`):** `Lalu percepat karyamu dengan AI.`
- **Subjudul:** `Visco adalah ruang belajar bareng mahasiswa Teknik Informatika Telkom University Purwokerto untuk membangun UI/UX, web, mobile, dan aplikasi AI secara terstruktur—tanpa asal prompt.`
- **CTA Primer:** `Jelajahi 4 Path` (scroll ke seksi Path)
- **CTA Sekunder:** `Masuk LMS` (ke `LMS_URL`, atau fallback `@visco.tup` saat `registrationOpen = false`)
- **Microcopy di bawah CTA:** `Khusus mahasiswa aktif Teknik Informatika Telkom University Purwokerto. Gratis untuk anggota komunitas.`

### Seksi 2: Cara Belajar di Visco (3-Step Stepper ala Dicoding)
- **Eyebrow:** `PENDEKATAN BELAJAR`
- **H2:** `Pahami cara kerjanya sebelum ngebut pakai AI`
- **Langkah 1 — `01 · Fondasi dulu`:** `Kamu mulai dari konsep inti—mulai dari tata letak, struktur kode, sampai cara kerja API dan LLM—supaya paham apa yang sedang kamu bangun.`
- **Langkah 2 — `02 · Praktik terarah`:** `Materi di LMS disusun per modul untuk langsung dipraktikkan, didampingi review dari Mentor di tiap Path.`
- **Langkah 3 — `03 · Akselerasi AI & Karya`:** `Setelah fondasi beres, kamu pakai AI untuk mempercepat eksplorasi, debugging, dan testing hingga menghasilkan satu Karya nyata.`
- **Visi & Misi Ringkas:**
  - *Visi:* `Membentuk mahasiswa Teknik Informatika Telkom University Purwokerto yang kritis dan produktif membangun produk digital di era AI.`
  - *Misi:* `Menyediakan jalur belajar terstruktur, bimbingan sesama mahasiswa, dan ruang berkarya yang mengutamakan pemahaman dasar sebelum otomasi AI.`

### Seksi 3: Eksplorasi 4 Path (4 Tab Interaktif ala Clerk/Dub)
- **Eyebrow:** `EMPAT JALUR PEMINATAN`
- **H2:** `Pilih Path yang ingin kamu dalami`
- **Subjudul:** `Setiap Path membawamu dari konsep dasar hingga satu proyek akhir. Kamu bisa mengikuti lebih dari satu Path sesuai jadwal Batch.`
- **Isi tiap tab:** Menampilkan **Apa yang dipelajari (3 lapis)**, **Hasil akhir**, **Prasyarat ringkas**, dan tautan spesifik `Lihat detail Path Web Development →` (hindari `Selengkapnya` generik!).

### Seksi 4: Showcase Karya (Opsional — Hanya Muncul Jika Ada Karya Terverifikasi)
- **Eyebrow:** `KARYA ANGGOTA`
- **H2:** `Yang sudah dibangun di Visco`
- **Aturan:** Tampilkan hanya proyek nyata dengan judul, nama pembuat & angkatan/Path, ringkasan 1 kalimat tentang masalah yang diselesaikan, dan tautan demo/repo. **Jika belum ada karya nyata, sembunyikan seluruh seksi ini.**

### Seksi 5: Cara Bergabung & Aturan Pendaftaran
- **Eyebrow:** `CARA GABUNG`
- **H2:** `Mulai ikut Batch dalam tiga langkah`
- **Langkah 1 — `Buat akun di LMS Visco`:** `Masuk ke halaman LMS dan daftarkan akunmu sebagai mahasiswa aktif Prodi Teknik Informatika Telkom University Purwokerto.`
- **Langkah 2 — `Pilih Path dan ajukan Batch`:** `Tentukan Path yang ingin kamu ikuti pada periode Batch yang sedang dibuka, lalu ajukan pendaftaran.`
- **Langkah 3 — `Belajar modul demi modul`:** `Setelah pendaftaran disetujui Pengurus/Mentor, kamu bisa langsung mengakses modul di LMS dan membangun Karya.`
- **Catatan Aturan (Callout Box):** `Catatan: Pendaftaran Batch memerlukan persetujuan, kamu boleh mengikuti lebih dari satu Path, dan jadwal pembukaan Batch diumumkan langsung di LMS serta Instagram @visco.tup.`

### Halaman Pengurus (`/pengurus`)
- **Eyebrow:** `TIM VISCO`
- **H1:** `Pengurus & Mentor Visco`
- **Subjudul:** `Dijalankan bersama oleh mahasiswa S1 Teknik Informatika Telkom University Purwokerto yang mengelola operasional komunitas, kemitraan, media kreatif, dan kurikulum tiap Path.`
- **Filter Divisi:** `Semua`, `Inti`, `UI/UX`, `Web Dev`, `Mobile Dev`, `Applied AI`, `Partnership`, `Media Creative`, `Funding`.
- **Susunan Struktur (tanpa paragraf jobdesk panjang di kartu anggota):**
  1. **Lead & Pengurus Inti:** Tiga Lead sejajar (urutan kiri ke kanan: **Aedil Riski Ansyah** — Administrasi & Funding; **Fatir Gibran** — Partnership & Media Creative; **Marzhendo Galang S.** — Divisi Teknikal; *nama jabatan resmi masih memakai placeholder sampai disepakati*) bersama **Sekretaris** dan **Bendahara**.
  2. **Divisi Teknikal (4 Path):** `UI/UX Design`, `Web Development`, `Mobile Development`, dan `Applied AI`. Tiap Path dikelola **Manager** dan **Staff** yang merancang kurikulum sekaligus menjadi **Mentor** peserta.
  3. **Partnership, Media Creative, & Funding:** Masing-masing diisi **Manager** dan **Staff** untuk kemitraan eksternal, konten dan publikasi visual `@visco.tup`, serta dukungan pendanaan program.
- *(Setiap kartu cukup menampilkan nama, jabatan, dan foto hanya jika `consent = true`; jika tidak, tampilkan inisial nama dengan warna kontras aman.)*

### Seksi 7: FAQ (Contoh Pertanyaan Nyata, Tanpa Klaim Palsu)
1. **Apakah harus sudah jago ngoding atau desain untuk gabung Visco?**
   `Tidak harus. Setiap Path dimulai dari materi fondasi. Selama kamu mahasiswa Teknik Informatika Telkom University Purwokerto dan mau belajar konsisten, kamu bisa mulai dari Batch pembuka.`
2. **Apa bedanya belajar di Visco dengan langsung pakai ChatGPT atau AI sendiri?**
   `Memakai AI tanpa paham dasar sering bikin kamu mentok saat kode error atau desainnya berantakan. Di Visco kamu belajar fondasinya dulu bersama Mentor, baru memakai AI untuk mempercepat proses kerja.`
3. **Apakah boleh mengikuti lebih dari satu Path?**
   `Boleh. Kamu bisa mendaftar lebih dari satu Path selama jadwal Batch-nya masih bisa kamu ikuti dengan baik.`
4. **Bagaimana kalau saya mahasiswa dari prodi selain Teknik Informatika?**
   `Untuk saat ini pendaftaran peserta Batch difokuskan bagi mahasiswa Prodi Teknik Informatika Telkom University Purwokerto. Jika kamu ingin berkolaborasi atau bertanya, hubungi kami lewat email atau DM Instagram @visco.tup.`
5. **Kapan Batch berikutnya dibuka dan berapa biayanya?**
   `Visco adalah komunitas mahasiswa tanpa biaya pendaftaran komersial. Jadwal pembukaan tiap Batch diumumkan melalui LMS dan Instagram @visco.tup.`

### Seksi 8: CTA Akhir & Footer
- **CTA Akhir H2:** `Siap mulai belajar bareng di Visco?`
- **CTA Akhir Subjudul:** `Lihat detail keempat Path atau langsung buka LMS untuk memantau Batch yang sedang dibuka.`
- **Tombol:** `Masuk LMS` (atau `Ikuti @visco.tup` jika LMS belum aktif)
- **Footer:**
  - Kolom 1 (Brand): Logo `VISCO` + deskripsi `Komunitas belajar & berkarya mahasiswa S1 Teknik Informatika—dari fondasi engineering hingga akselerasi AI.` + badge `@visco.tup`.
  - Kolom 2 (`Navigasi`): `Cara Belajar`, `4 Path`, `Cara Bergabung`, `Pengurus`, `FAQ`.
  - Kolom 3 (`Program Path`): `UI/UX Design`, `Web Development`, `Mobile Development`, `Applied AI`.
  - Kolom 4 (`Komunitas & Legal`): `Masuk LMS`, `bif-visco.pwt.ac.id`, `Email Komunitas`, `Kebijakan Privasi`.
  - Baris bawah: Kiri `© 2026 Visco TUP. All rights reserved.` · Kanan `S1 Teknik Informatika · Telkom University Purwokerto`.

### Halaman Kebijakan Privasi (`/kebijakan-privasi`)
- Menyatakan secara lugas: Compro tidak menyediakan formulir, tidak meminta login, dan tidak menyimpan data pribadi pengunjung. Analitik (Cloudflare Web Analytics, hanya aktif di produksi bila dikonfigurasi) bekerja tanpa cookie pelacak. Pertanyaan atau kolaborasi dikirim langsung lewat email resmi komunitas atau `@visco.tup`.
