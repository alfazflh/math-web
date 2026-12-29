# FLOW.md: Alur Aplikasi & Workflow Pengolahan Materi

## 1. Alur Pengguna (*User Flow*)
1. **Buka Web (`/`):**
   - User langsung disambut halaman beranda ringkas yang menampilkan peta kurikulum (daftar seluruh Bab + 2 Diagnostic Test) dan tombol **"Mulai Belajar Bab 1"**.
   - Di pojok kanan atas selalu tersedia tombol switch bahasa **`ID | EN`**.
2. **Pilih Bab & Subbab (`/bab/[chapterSlug]/[subchapterSlug]`):**
   - Sidebar kiri menampilkan pohon materi (Bab 1 -> Subbab 1.1, 1.2, dst.).
   - Area utama menampilkan **Penjelasan Konsep Detail** -> **Rumus Penting** -> **Contoh Soal & Pembahasan Langkah demi Langkah**.
3. **Kerjakan Latihan Acak di Bawah Subbab:**
   - User mengatur jumlah soal (misal: 5, 10, atau Semua Soal) dan klik **"Mulai Latihan Acak"**.
   - **Live Scoreboard** muncul menampilkan `Skor | Benar | Salah | Sisa Soal`.
   - User mengerjakan soal dengan tipe bervariasi (Pilihan Ganda, Isian Singkat, Benar/Salah, Uraian):
     - Begitu menjawab, sistem langsung mengunci jawaban tersebut, memperbarui skor di layar, dan membuka **Kotak Pembahasan Detail** beserta jawaban yang benar.
   - Di akhir sesi, tampil ringkasan evaluasi dan tombol **"Acak Soal Baru"** (mengulang dengan urutan & opsi yang diacak ulang).
4. **Diagnostic Test (`/diagnostic/[testId]`):**
   - Menggabungkan soal-soal dari seluruh subbab pada Bab 1 (atau dari 2 file PDF Diagnostic Test) dengan mode ujian menyeluruh dan rekap pembahasan per nomor di akhir.

## 2. Alur Kerja Pembuatan Konten dari 31 PDF (*Content Pipeline*)
1. Simpan 29 modul PDF dan 2 Diagnostic Test ke folder `raw-pdfs/` (dikelompokkan per bab).
2. Tahap 1: Bangun aplikasi inti (`PRD.md`, `DESIGN.md`, `AGENTS.md`) dengan data contoh Bab 1.
3. Tahap 2: Proses PDF per bab menggunakan skrip ekstraksi Python -> generate file `data/chapters/bab-01.ts`, `bab-02.ts`, dst. dalam format bilingual (`en` & `id`) dengan soal acak melimpah.
4. Tahap 3: Daftarkan setiap bab baru ke `data/curriculum.ts` hingga seluruh 29 modul dan 2 diagnostic test terintegrasi penuh.
