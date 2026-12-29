"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { curriculumSemesters } from "@/data/curriculum";
import { useLanguage } from "@/lib/LanguageContext";

const themeStorageKey = "ruang-matematika-theme";
const themeChangeEvent = "ruang-matematika-theme-change";
const systemThemeQuery = "(prefers-color-scheme: dark)";

function getStoredTheme(): "light" | "dark" {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia(systemThemeQuery).matches ? "dark" : "light";
}

function subscribeToTheme(callback: () => void) {
  const systemTheme = window.matchMedia(systemThemeQuery);
  window.addEventListener(themeChangeEvent, callback);
  window.addEventListener("storage", callback);
  systemTheme.addEventListener("change", callback);
  return () => {
    window.removeEventListener(themeChangeEvent, callback);
    window.removeEventListener("storage", callback);
    systemTheme.removeEventListener("change", callback);
  };
}

const interfaceText = {
  id: {
    home: "Peta materi",
    curriculum: "KURIKULUM",
    semester: "Semester",
    diagnostics: "LATIHAN MENYELURUH",
    algebraTest: "Tes diagnostik aljabar",
    geometryTest: "Tes diagnostik geometri analitik",
    menu: "Buka navigasi bab",
    closeMenu: "Tutup navigasi bab",
    soon: "Segera",
    language: "Ganti bahasa ke Inggris",
    darkTheme: "Ganti ke tema gelap",
    lightTheme: "Ganti ke tema terang",
  },
  en: {
    home: "Course map",
    curriculum: "CURRICULUM",
    semester: "Semester",
    diagnostics: "FULL REVIEW",
    algebraTest: "Algebra diagnostic",
    geometryTest: "Analytic geometry diagnostic",
    menu: "Open chapter navigation",
    closeMenu: "Close chapter navigation",
    soon: "Coming soon",
    language: "Switch language to Indonesian",
    darkTheme: "Switch to dark theme",
    lightTheme: "Switch to light theme",
  },
} as const;

function ChapterNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const copy = interfaceText[lang];

  return (
    <nav aria-label={copy.curriculum}>
      <Link
        className={`side-link side-home${pathname === "/" ? " is-active" : ""}`}
        href="/"
        onClick={onNavigate}
      >
        {copy.home}
      </Link>
      <p className="side-label">{copy.curriculum}</p>
      {curriculumSemesters.map((semester) => (
        <details className="semester-disclosure semester-navigation" key={semester.number} open>
          <summary className="semester-summary">
            {copy.semester} {semester.number}
            <span className="semester-arrow" aria-hidden="true">⌄</span>
          </summary>
          <div className="semester-chapters">
            {semester.chapters.map((chapter) => (
              <section className="chapter-group" key={chapter.slug}>
                <h2 className="chapter-title">
                  <span>{String(chapter.number).padStart(2, "0")}</span>
                  {chapter.title[lang]}
                </h2>
                <ul>
                  {chapter.sections.map((item) => {
                    const href = item.slug
                      ? `/bab/${chapter.slug}/${item.slug}`
                      : undefined;
                    const isActive = href === pathname;

                    return (
                      <li key={item.number}>
                        {href ? (
                          <Link
                            className={`side-link${isActive ? " is-active" : ""}`}
                            href={href}
                            aria-current={isActive ? "page" : undefined}
                            onClick={onNavigate}
                          >
                            <span className="side-number">{item.number}</span>
                            <span>{item.title[lang]}</span>
                          </Link>
                        ) : (
                          <span className="side-link side-link-disabled" aria-disabled="true">
                            <span className="side-number">{item.number}</span>
                            <span>{item.title[lang]}</span>
                            <span className="coming-soon">{copy.soon}</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </details>
      ))}
      <div className="side-diagnostics">
        <p className="side-label">{copy.diagnostics}</p>
        <ul>
          <li>
            <Link
              className={`side-link${pathname === "/diagnostic/algebra" ? " is-active" : ""}`}
              href="/diagnostic/algebra"
              onClick={onNavigate}
            >
              <span className="side-number">D1</span>
              <span>{copy.algebraTest}</span>
            </Link>
          </li>
          <li>
            <Link
              className={`side-link${pathname === "/diagnostic/analytic-geometry" ? " is-active" : ""}`}
              href="/diagnostic/analytic-geometry"
              onClick={onNavigate}
            >
              <span className="side-number">D2</span>
              <span>{copy.geometryTest}</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang } = useLanguage();
  const theme = useSyncExternalStore(subscribeToTheme, getStoredTheme, () => "light");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const copy = interfaceText[lang];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <header className="topbar">
        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-chapter-navigation"
          aria-label={menuOpen ? copy.closeMenu : copy.menu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
        </button>
        <Link className="wordmark" href="/" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-mark" aria-hidden="true">f(x)</span>
          <span>Ruang Matematika</span>
        </Link>
        <div className="topbar-actions">
          <button
            className="language-toggle"
            type="button"
            onClick={toggleLang}
            aria-label={copy.language}
          >
            <span className={lang === "id" ? "language-current" : ""}>ID</span>
            <span className="language-divider" aria-hidden="true">/</span>
            <span className={lang === "en" ? "language-current" : ""}>EN</span>
          </button>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === "dark" ? copy.lightTheme : copy.darkTheme}
            onClick={() => {
              const nextTheme = theme === "light" ? "dark" : "light";
              window.localStorage.setItem(themeStorageKey, nextTheme);
              window.dispatchEvent(new Event(themeChangeEvent));
            }}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
        </div>
      </header>
      <div className="app-frame">
        <aside className="desktop-sidebar">
          <ChapterNavigation />
        </aside>
        <aside
          className="mobile-sidebar"
          id="mobile-chapter-navigation"
          hidden={!menuOpen}
        >
          {menuOpen && (
            <ChapterNavigation onNavigate={() => setMenuOpen(false)} />
          )}
        </aside>
        <main className="main-content" id="main-content">
          {children}
        </main>
      </div>
      <footer className="site-footer">
        {lang === "id"
          ? "Sesi latihan berjalan di browser ini. Tidak ada akun atau basis data."
          : "Practice sessions run in this browser. No account or database is used."}
      </footer>
    </div>
  );
}
