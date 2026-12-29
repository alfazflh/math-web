"use client";

import Link from "next/link";
import type { CurriculumChapter } from "@/data/curriculum";
import type { Subchapter } from "@/data/types";
import { useLanguage } from "@/lib/LanguageContext";
import { MathRenderer } from "./MathRenderer";
import { PracticeEngine } from "./PracticeEngine";

const ui = {
  id: {
    home: "Peta materi",
    chapter: "Bab",
    vocabulary: "Padanan istilah",
    concept: "Gagasan utama",
    remember: "Rumus dan aturan yang perlu diingat",
    formulas: "Rumus dan notasi",
    examples: "Contoh soal terpandu",
    example: "Contoh",
    practice: "Latihan soal",
    practiceIntro: "Pilih jumlah soal. Urutan soal dan pilihan jawaban akan diacak untuk sesi baru.",
  },
  en: {
    home: "Course map",
    chapter: "Chapter",
    vocabulary: "Key terms",
    concept: "Core ideas",
    remember: "Formulas and rules to remember",
    formulas: "Formulas and notation",
    examples: "Worked examples",
    example: "Example",
    practice: "Practice",
    practiceIntro: "Choose a question count. Questions and answer choices are shuffled for each new session.",
  },
} as const;

export function SubchapterView({
  chapter,
  subchapter,
}: {
  chapter: CurriculumChapter;
  subchapter: Subchapter;
}) {
  const { lang } = useLanguage();
  const copy = ui[lang];

  return (
    <article className="lesson">
      <nav className="breadcrumb" aria-label={lang === "id" ? "Jejak halaman" : "Breadcrumb"}>
        <Link href="/">{copy.home}</Link>
        <span aria-hidden="true">/</span>
        <span>{copy.chapter} {chapter.number}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{subchapter.number}</span>
      </nav>
      <header className="lesson-header">
        <p className="section-kicker">{subchapter.number}</p>
        <h1>{subchapter.title[lang]}</h1>
        <p className="lesson-summary">{subchapter.summary[lang]}</p>
      </header>

      <section className="lesson-section">
        <h2>{copy.concept}</h2>
        <div className="concept-list">
          {subchapter.concepts.map((concept, index) => (
            <p key={index}><MathRenderer text={concept[lang]} /></p>
          ))}
        </div>
      </section>

      <section className="vocabulary-section" aria-label={copy.vocabulary}>
        <h2>{copy.vocabulary}</h2>
        <dl>
          {subchapter.vocabulary.map((term) => (
            <div key={term.en}>
              <dt>{term.en}</dt>
              <dd>{term.id}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="formula-section">
        <h2>{copy.remember}</h2>
        <ul className="formula-list">
          {subchapter.mustKnow.map((item, index) => (
            <li key={index}><MathRenderer text={item[lang]} /></li>
          ))}
        </ul>
        <h3 className="formula-subheading">{copy.formulas}</h3>
        <ul className="formula-list">
          {subchapter.formulas.map((formula, index) => (
            <li key={index}><MathRenderer text={formula[lang]} /></li>
          ))}
        </ul>
      </section>

      <section className="examples-section">
        <h2>{copy.examples}</h2>
        {subchapter.examples.map((example, index) => (
          <details className="worked-example" key={example.title.en} open={index === 0}>
            <summary>
              <span>{copy.example} {index + 1}</span>
              <strong>{example.title[lang]}</strong>
            </summary>
            <div className="example-body">
              <p><MathRenderer text={example.problem[lang]} /></p>
              <ol className="solution-steps">
                {example.steps.map((step, stepIndex) => (
                  <li key={stepIndex}><MathRenderer text={step[lang]} /></li>
                ))}
              </ol>
              <p className="example-answer">
                <strong>{lang === "id" ? "Jawaban" : "Answer"}:</strong>{" "}
                <MathRenderer text={example.answer[lang]} />
              </p>
            </div>
          </details>
        ))}
      </section>

      <section className="practice-section" aria-labelledby="practice-title">
        <div className="practice-heading">
          <p className="section-kicker">{subchapter.number}</p>
          <h2 id="practice-title">{copy.practice}</h2>
          <p>{copy.practiceIntro}</p>
        </div>
        <PracticeEngine questions={subchapter.questions} />
      </section>
    </article>
  );
}
