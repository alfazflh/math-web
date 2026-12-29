"use client";

import Link from "next/link";
import type { DiagnosticAssessment } from "@/data/diagnostics";
import { useLanguage } from "@/lib/LanguageContext";
import { PracticeEngine } from "./PracticeEngine";

const instructions = {
  id: {
    map: "Peta materi",
    breadcrumb: "Diagnostik",
    note: "Skor otomatis hanya mencakup soal pilihan, isian, dan benar/salah. Uraian disertai kunci dan langkah agar dapat kamu nilai sendiri.",
    review: "Semua jawaban dan pembahasan ditampilkan setelah sesi selesai.",
  },
  en: {
    map: "Course map",
    breadcrumb: "Diagnostics",
    note: "Automatic scoring covers multiple choice, short answer, and true-or-false questions. Written responses include a key and steps for self-checking.",
    review: "All answers and explanations appear after the session ends.",
  },
} as const;

export function DiagnosticView({ assessment }: { assessment: DiagnosticAssessment }) {
  const { lang } = useLanguage();
  const copy = instructions[lang];

  return (
    <article className="lesson diagnostic-page">
      <nav className="breadcrumb" aria-label={lang === "id" ? "Jejak halaman" : "Breadcrumb"}>
        <Link href="/">{copy.map}</Link>
        <span aria-hidden="true">/</span>
        <span>{copy.breadcrumb}</span>
      </nav>
      <header className="lesson-header">
        <p className="section-kicker">{lang === "id" ? "Evaluasi mandiri" : "Self-assessment"}</p>
        <h1>{assessment.title[lang]}</h1>
        <p className="lesson-summary">{assessment.introduction[lang]}</p>
        <p className="diagnostic-note">{copy.note}</p>
        <p className="diagnostic-note">{copy.review}</p>
      </header>
      <section className="practice-section" aria-label={assessment.title[lang]}>
        <PracticeEngine questions={assessment.questions} reviewAtEnd />
      </section>
    </article>
  );
}
