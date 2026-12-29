"use client";

import { useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useLanguage();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="error-page" role="alert">
      <p className="section-kicker">
        {lang === "id" ? "Terjadi kesalahan" : "Something went wrong"}
      </p>
      <h1>
        {lang === "id" ? "Materi belum dapat ditampilkan" : "This lesson could not be displayed"}
      </h1>
      <p>
        {lang === "id"
          ? "Coba muat ulang bagian ini. Jika masalah berlanjut, periksa konsol browser."
          : "Try loading this section again. If the problem continues, check the browser console."}
      </p>
      {error.digest && <p className="error-digest">Reference: {error.digest}</p>}
      <button className="button-primary" type="button" onClick={reset}>
        {lang === "id" ? "Coba lagi" : "Try again"}
      </button>
    </section>
  );
}
