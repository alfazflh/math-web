# Product Requirements Document (PRD): Personal Bilingual Math Learning Platform

## 1. Tujuan Produk
Membangun aplikasi web pembelajaran matematika pribadi berbasis Next.js (App Router) tanpa database (stateless / client-state only) untuk mengonversi 29 modul PDF dan 2 diagnostic test berbahasa Inggris menjadi materi belajar terstruktur per Bab dan Subbab yang interaktif, dwibahasa (Indonesia & Inggris), mudah dipahami, dan dilengkapi generator latihan soal acak beserta pembahasan langkah demi langkah.

## 2. Target Pengguna & Masalah yang Diselesaikan
- **Pengguna:** Pelajar mandiri yang memiliki banyak materi PDF berbahasa Inggris.
- **Masalah:** Malas membuka puluhan file PDF terpisah, kesulitan memahami konsep bahasa Inggris yang padat, dan butuh latihan soal bervariasi dengan pembahasan detail tanpa ribet login/database.

## 3. Fitur Utama
### A. Dukungan Dwibahasa (Bilingual ID / EN)
- Toggle bahasa instan (`ID` | `EN`) di header yang mengubah seluruh teks antarmuka, penjelasan materi, langkah penyelesaian, dan teks soal tanpa me-reload halaman.
- Istilah matematika penting menampilkan padanan kata (misal: *Quadratic Equation* / Persamaan Kuadrat).

### B. Navigasi Terstruktur (Sidebar & Progress Sesi)
- Daftar urutan **Bab (Chapter)** dan **Subbab (Sub-chapter)** di sidebar kiri (dapat dibuka/tutup di mobile).
- Menu khusus **Diagnostic Test (Bab 1)** sebagai ujian evaluasi menyeluruh.
- Penanda status baca sementara di memori browser (`localStorage` opsional atau state sesi) tanpa memerlukan backend/database.

### C. Halaman Materi Subbab (Deep-Dive Explanation)
Setiap halaman subbab wajib memuat:
1. **Konsep Inti & Intuisi:** Penjelasan sangat detail dari dasar hingga mahir dengan analogi sederhana agar mudah dimengerti.
2. **Rumus & Notasi Matematika:** Dirender rapi menggunakan **KaTeX** (`react-katex`).
3. **Contoh Soal Terpandu (*Worked Examples*):** Minimal 2–3 contoh soal per subbab dengan tingkat kesulitan bertahap, dilengkapi jawaban akhir dan **penjelasan langkah demi langkah (*step-by-step*)**.

### D. Bank Soal Acak & Variatif (*Endless Practice Engine*)
Di bagian bawah setiap subbab terdapat bagian **Latihan Soal Acak**:
- **Tanpa Database:** Skor, jumlah benar/salah, dan streak langsung dihitung dan ditampilkan di layar saat sesi berlangsung (reset jika refresh atau klik "Ulangi Sesi").
- **Acak & Melimpah:** Mengacak urutan soal dan pilihan jawaban setiap kali sesi dimulai.
- **Variasi Tipe Soal:**
  1. **Pilihan Ganda (MCQ):** 4–5 opsi jawaban dengan pengecoh logis.
  2. **Isian Singkat / Numerik (*Short Answer*):** Input angka/ekspresi matematika dengan toleransi format (misal `0.5` atau `1/2`).
  3. **Benar / Salah (*True/False*):** Menguji pemahaman konsep dan jebakan umum.
  4. **Uraian Terpandu (*Step-by-Step / Self-Check Essay*):** Input jawaban/coretan user, lalu tombol "Lihat Kunci & Pembahasan" agar user bisa mencocokkan langkah pengerjaannya secara mandiri.
- **Pembahasan Instan:** Setiap soal wajib menampilkan **jawaban benar** dan **penjelasan detail** segera setelah user menjawab.

## 4. Batasan Teknis (Non-Goals)
- Tidak menggunakan database (Supabase/PostgreSQL/Prisma) maupun sistem autentikasi/login.
- Seluruh konten materi dan bank soal disimpan dalam file terstruktur (`data/chapters/*.json` atau `.ts`) agar cepat diakses dan mudah di-deploy ke Vercel.
