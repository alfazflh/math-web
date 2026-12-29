"use client";

import Link from "next/link";
import { curriculumSemesters } from "@/data/curriculum";
import { useLanguage } from "@/lib/LanguageContext";

const copy = {
  id: {
    kicker: "CATATAN BELAJAR MATEMATIKA",
    heading: "Mulai dari satu ide, lalu ikuti cara kerjanya.",
    intro: "Materi disusun per bab dengan penjelasan, rumus, contoh terpandu, dan latihan yang bisa diulang tanpa akun atau database.",
    begin: "Buka Bab 1.1",
    map: "Peta materi",
    semester: "Semester",
    available: "Materi tersedia",
    pending: "Materi sumber menunggu penyusunan",
    diagnostics: "Tes diagnostik",
    diagnosticIntro: "Periksa kembali bekal aljabar dan geometri analitik sebelum melanjutkan.",
    algebra: "Aljabar",
    geometry: "Geometri analitik",
    chapters: "Bab",
  },
  en: {
    kicker: "MATHEMATICS STUDY NOTES",
    heading: "Start with one idea, then follow how it works.",
    intro: "Lessons are organized by chapter with explanations, formulas, worked examples, and repeatable practice, with no account or database.",
    begin: "Open Chapter 1.1",
    map: "Course map",
    semester: "Semester",
    available: "Lessons available",
    pending: "Source material awaiting preparation",
    diagnostics: "Diagnostic tests",
    diagnosticIntro: "Review your algebra and analytic geometry foundations before moving on.",
    algebra: "Algebra",
    geometry: "Analytic geometry",
    chapters: "Chapter",
  },
} as const;

export function HomeView() {
  const { lang } = useLanguage();
  const text = copy[lang];

  return (
    <div className="home-page">
      <section className="home-intro">
        <div className="home-intro-copy">
          <p className="section-kicker">{text.kicker}</p>
          <h1>{text.heading}</h1>
          <p>{text.intro}</p>
          <Link className="button-primary home-cta" href="/bab/fungsi/representasi-fungsi">
            {text.begin}
          </Link>
        </div>
        <p className="home-index" aria-hidden="true">
          <span>01</span>
          <span>f(x)</span>
        </p>
      </section>

      <section className="course-map" aria-labelledby="course-map-title">
        <header className="section-heading">
          <p className="section-kicker">{text.chapters}</p>
          <h2 id="course-map-title">{text.map}</h2>
        </header>
        {curriculumSemesters.map((semester) => (
          <details className="semester-disclosure semester-course-map" key={semester.number} open>
            <summary className="semester-summary">
              {text.semester} {semester.number}
              <span className="semester-arrow" aria-hidden="true">⌄</span>
            </summary>
            <ol className="map-list">
              {semester.chapters.map((chapter) => {
                const available = chapter.sections.some((section) => section.available);
                return (
                  <li className={available ? "map-chapter map-available" : "map-chapter"} key={chapter.slug}>
                    <div className="map-chapter-heading">
                      <span className="map-chapter-number">{String(chapter.number).padStart(2, "0")}</span>
                      <h3>{chapter.title[lang]}</h3>
                      <span className="chapter-status">
                        {available ? text.available : text.pending}
                      </span>
                    </div>
                    <ul className="map-sections">
                      {chapter.sections.map((section) => (
                        <li key={section.number}>
                          {section.available && section.slug ? (
                            <Link href={`/bab/${chapter.slug}/${section.slug}`}>
                              <span>{section.number}</span>
                              {section.title[lang]}
                            </Link>
                          ) : (
                            <span className="map-section-disabled">
                              <span>{section.number}</span>
                              {section.title[lang]}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </details>
        ))}
      </section>

      <section className="diagnostic-map" aria-labelledby="diagnostic-title">
        <header>
          <p className="section-kicker">D1 / D2</p>
          <h2 id="diagnostic-title">{text.diagnostics}</h2>
          <p>{text.diagnosticIntro}</p>
        </header>
        <ul>
          <li>
            <Link href="/diagnostic/algebra">
              <span>{text.algebra}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
          <li>
            <Link href="/diagnostic/analytic-geometry">
              <span>{text.geometry}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
