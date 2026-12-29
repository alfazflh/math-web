# AGENTS.md: Engineering & Content Rules for Copilot

## 1. Stack & Konvensi Next.js
- Framework: **Next.js App Router** (TypeScript, Tailwind CSS).
- Struktur folder: Gunakan root project (`app/`, `components/`, `lib/`, `data/`) tanpa folder `src/` (atau sesuaikan dengan struktur yang ada jika sudah memakai `src/`).
- Next.js 16 Compatibility: Jangan gunakan `cookies()` atau `headers()` yang memicu error dynamic prerender; jaga agar semua halaman materi bersifat statis/client-interaktif sehingga `npm run build` selalu lolos tanpa hambatan.
- Wajib install dan gunakan `katex` dan `react-katex` (beserta `katex/dist/katex.min.css`) untuk semua simbol dan persamaan matematika.

## 2. Arsitektur Data Bilingual (`ID` & `EN`)
- Semua konten bab, subbab, contoh soal, dan bank soal disimpan di `data/` dalam format TypeScript/JSON dengan skema bilingual eksplisit:
  ```ts
  export type BilingualText = {
    en: string; // Teks asli bahasa Inggris + sintaks LaTeX (... atau \[...\])
    id: string; // Terjemahan Bahasa Indonesia yang natural + sintaks LaTeX
  };
  ```
- Buat `LanguageContext` (`lib/LanguageContext.tsx`) yang menyediakan hook `useLanguage()` (`lang: 'id' | 'en'`, `toggleLang()`).

## 3. Aturan Pemrosesan 29 PDF + 2 Diagnostic Test
- **JANGAN** memproses seluruh 31 PDF dalam satu langkah.
- Saat diminta mengolah PDF dari folder `raw-pdfs/`, gunakan skrip Python (`pdfplumber` atau `pypdf`) untuk mengekstrak teks per bab, lalu susun kontennya secara mendalam (bukan sekadar menyalin teks PDF, melainkan memperjelas konsep, menambahkan terjemahan Indonesia yang mudah dipahami, dan membuat variasi soal acak minimal 10–15 soal per subbab).
- Pastikan folder `raw-pdfs/` ditambahkan ke `.gitignore`.

## 4. Kualitas Kode & UI
- Pisahkan komponen secara modular:
  - `components/MathRenderer.tsx`: Merender teks campuran markdown dan formula LaTeX (`$...$` dan `$$...$$`).
  - `components/SubchapterView.tsx`: Menampilkan penjelasan detail dan contoh soal.
  - `components/PracticeEngine.tsx`: Mengelola pengacakan soal, evaluasi jawaban (MCQ, Isian Singkat, Benar/Salah, Uraian), tampilan pembahasan detail, dan perhitungan skor langsung tanpa database.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
