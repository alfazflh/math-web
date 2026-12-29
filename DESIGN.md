# DESIGN.md: Visual & UI Guidelines

## 1. Arah Visual (*Editorial Academic / Clean Notebook*)
Tampilan harus menyerupai buku catatan matematika modern yang bersih, tenang, dan fokus pada keterbacaan rumus—bukan landing page marketing yang penuh dekorasi berlebihan.
**Dial:** ENERGY 1 / RHYTHM 2 / MOTION 2. Gerak dibatasi pada hover ringan dan rotasi panah disclosure agar perubahan buka/tutup terbaca; aturan `prefers-reduced-motion` tetap menonaktifkan transisi.

## 2. Palet Warna
- **Background Utama:** Warm Off-White (`#FAF9F6`) untuk mengurangi kelelahan mata saat membaca rumus panjang.
- **Surface / Kartu Soal:** Putih bersih (`#FFFFFF`) dengan border halus (`1px solid #E5E7EB`).
- **Teks Utama:** Charcoal Gelap (`#111827`) untuk kontras tinggi.
- **Aksen Utama (Primary):** Deep Indigo / Cobalt (`#1E40AF`) untuk tombol aksi, indikator subbab aktif, dan highlight rumus penting.
- **Status Feedback:**
  - Benar: Emerald (`#047857`) dengan latar lembut (`#ECFDF5`).
  - Salah: Crimson (`#B91C1C`) dengan latar lembut (`#FEF2F2`).
  - Catatan/Tips Konsep: Amber (`#B45309`) dengan latar (`#FFFBEB`).

### Tema Gelap
Tema terang tetap menjadi default. Tombol tema di header mengalihkan ke latar charcoal (`#111827`), surface gelap (`#1F2937`), teks terang (`#F9FAFB`), dan aksen biru muda (`#93C5FD`). Kontras dan state umpan balik tetap jelas agar hierarki editorial terasa sama di kedua tema.

## 3. Tipografi & Matematika
- **Font Teks:** `Plus Jakarta Sans` atau `Inter` (ukuran dasar `16px`, `line-height: 1.75` untuk kenyamanan membaca penjelasan panjang).
- **Font Angka & Kode:** `JetBrains Mono` (`tabular-nums` untuk skor, nomor soal, dan tabel nilai).
- **Rendering Matematika:** Wajib menggunakan `KaTeX`. Rumus *inline* menyatu rapi dengan teks; rumus blok (*display math*) diberi kotak latar `#F3F4F6`, padding cukup, dan `overflow-x-auto` agar tidak terpotong di layar HP.

## 4. Tata Letak (*Layout*)
- **Desktop:** Sidebar navigasi Bab/Subbab di kiri (`width: 280px`, sticky), area konten utama di tengah (`max-width: 768px` agar panjang baris ideal untuk membaca).
- **Mobile:** Sidebar berubah menjadi *drawer* (menu geser) dari tombol di header atas.
- **Hierarki Halaman Subbab:**
  1. Breadcrumb (Bab > Subbab) + Toggle Bahasa (`ID / EN`) di pojok kanan atas.
  2. Penjelasan Materi + Kotak Rumus + Contoh Soal (Accordion/Terbuka jelas).
  3. Garis pemisah tegas menuju bagian **Latihan Soal Subbab** dengan panel skor langsung (*Live Scoreboard*: Benar, Salah, Akurasi %) yang menempel (*sticky*) saat mengerjakan soal.

## 5. Navigasi Semester dan Ikon Aplikasi
- Bab dikelompokkan di dalam disclosure per semester supaya daftar materi tetap ringkas dan bisa dibuka dengan mouse maupun keyboard.
- Semester disimpan sebagai data terstruktur agar materi semester berikutnya dapat ditambahkan tanpa membuat navigasi baru atau menampilkan bab placeholder.
- Ikon tab memakai tanda `f(x)` dan aksen cobalt yang sudah ada pada wordmark, sehingga identitas tab selaras dengan header.
