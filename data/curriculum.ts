import type { BilingualText } from "./types";

export type CurriculumSection = {
  slug?: string;
  number: string;
  title: BilingualText;
  available: boolean;
};

export type CurriculumChapter = {
  slug: string;
  number: number;
  title: BilingualText;
  sections: CurriculumSection[];
};

export type CurriculumSemester = {
  number: number;
  chapters: CurriculumChapter[];
};

const section = (
  number: string,
  en: string,
  id: string,
  slug?: string,
): CurriculumSection => ({
  number,
  title: { en, id },
  available: Boolean(slug),
  slug,
});

export const curriculum: CurriculumChapter[] = [
  {
    slug: "fungsi",
    number: 1,
    title: { en: "Functions", id: "Fungsi" },
    sections: [
      section("1.1", "Four Ways to Represent a Function", "Empat Cara Merepresentasikan Fungsi", "representasi-fungsi"),
      section("1.2", "A Catalog of Essential Functions", "Katalog Fungsi-Fungsi Dasar", "fungsi-dasar"),
      section("1.3", "New Functions from Old Functions", "Membentuk Fungsi Baru dari Fungsi Lama", "transformasi-fungsi"),
    ],
  },
  {
    slug: "limit-dan-turunan",
    number: 2,
    title: { en: "Limits and Derivatives", id: "Limit dan Turunan" },
    sections: [
      section("2.1", "The Tangent and Velocity Problems", "Masalah Garis Singgung dan Kecepatan", "tangent-velocity"),
      section("2.2", "The Limit of a Function", "Limit Fungsi", "limit-function"),
      section("2.3", "Calculating Limits Using the Limit Laws", "Menghitung Limit dengan Hukum-Hukum Limit", "limit-laws"),
      section("2.5", "Continuity", "Kekontinuan", "continuity"),
      section("2.6", "Limits at Infinity and Horizontal Asymptotes", "Limit di Tak Hingga dan Asimtot Horizontal", "limits-at-infinity"),
      section("2.7", "Derivatives and Rates of Change", "Turunan dan Laju Perubahan", "derivatives-rate-change"),
      section("2.8", "The Derivative as a Function", "Turunan sebagai Fungsi", "derivative-function"),
    ],
  },
  {
    slug: "aturan-turunan",
    number: 3,
    title: { en: "Differentiation Rules", id: "Aturan Turunan" },
    sections: [
      section("3.1", "Derivatives of Polynomials and Exponential Functions", "Turunan Polinom dan Fungsi Eksponensial"),
      section("3.2", "The Product and Quotient Rules", "Aturan Perkalian dan Pembagian"),
      section("3.3", "Derivatives of Trigonometric Functions", "Turunan Fungsi Trigonometri"),
      section("3.4", "The Chain Rule", "Aturan Rantai"),
      section("3.5", "Implicit Differentiation", "Turunan Implisit"),
      section("3.6", "Derivatives of Logarithmic Functions", "Turunan Fungsi Logaritma"),
    ],
  },
  {
    slug: "aplikasi-turunan",
    number: 4,
    title: { en: "Applications of Differentiation", id: "Aplikasi Turunan" },
    sections: [
      section("4.1", "Maximum and Minimum Values", "Nilai Maksimum dan Minimum"),
      section("4.2", "The Mean Value Theorem", "Teorema Nilai Rata-Rata"),
      section("4.3", "How Derivatives Affect the Shape of a Graph", "Pengaruh Turunan terhadap Bentuk Grafik"),
      section("4.4", "Indeterminate Forms and L'Hôpital's Rule", "Bentuk Tak Tentu dan Aturan L'Hôpital"),
    ],
  },
  {
    slug: "integral",
    number: 5,
    title: { en: "Integrals", id: "Integral" },
    sections: [
      section("5.1", "Areas and Distance", "Luas dan Jarak"),
      section("5.2", "The Definite Integral", "Integral Tentu"),
      section("5.3", "The Fundamental Theorem of Calculus", "Teorema Fundamental Kalkulus"),
      section("5.4", "Indefinite Integrals and the Total Change Theorem", "Integral Tak Tentu dan Teorema Perubahan Total"),
      section("5.5", "The Substitution Rule", "Aturan Substitusi"),
    ],
  },
  {
    slug: "aplikasi-integral",
    number: 6,
    title: { en: "Applications of Integration", id: "Aplikasi Integral" },
    sections: [
      section("6.1", "Areas Between Curves", "Luas Daerah di antara Kurva"),
      section("6.2", "Volumes", "Volume"),
    ],
  },
  {
    slug: "teknik-integrasi",
    number: 7,
    title: { en: "Techniques of Integration", id: "Teknik Integrasi" },
    sections: [
      section("7.1", "Integration by Parts", "Integrasi Parsial"),
      section("7.2", "Trigonometric Integrals", "Integral Trigonometri"),
    ],
  },
];

export const curriculumSemesters: CurriculumSemester[] = [
  { number: 1, chapters: curriculum },
];
