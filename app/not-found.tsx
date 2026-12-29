"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";

export default function NotFound() {
  const { lang } = useLanguage();

  return (
    <section className="error-page">
      <p className="section-kicker">404</p>
      <h1>{lang === "id" ? "Materi tidak ditemukan" : "Lesson not found"}</h1>
      <p>
        {lang === "id"
          ? "Tautan ini tidak mengarah ke materi yang tersedia."
          : "This address does not match an available lesson."}
      </p>
      <Link className="button-secondary" href="/">
        {lang === "id" ? "Kembali ke peta materi" : "Return to the course map"}
      </Link>
    </section>
  );
}
