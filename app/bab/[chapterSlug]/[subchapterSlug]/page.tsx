import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubchapterView } from "@/components/SubchapterView";
import { curriculum } from "@/data/curriculum";
import type { Subchapter } from "@/data/types";
import { chapterOne } from "@/data/chapters/chapter-01";
import { chapterTwo } from "@/data/chapters/chapter-02";
import { chapterThree } from "@/data/chapters/chapter-03";
import { chapterFour } from "@/data/chapters/chapter-04";
import { chapterFive } from "@/data/chapters/chapter-05";
import { chapterSix } from "@/data/chapters/chapter-06";
import { chapterSeven } from "@/data/chapters/chapter-07";

const chapterContent: Record<string, Subchapter[]> = {
  fungsi: chapterOne,
  "limit-dan-turunan": chapterTwo,
  "aturan-turunan": chapterThree,
  "aplikasi-turunan": chapterFour,
  integral: chapterFive,
  "aplikasi-integral": chapterSix,
  "teknik-integrasi": chapterSeven,
};

function findSubchapter(chapterSlug: string, subchapterSlug: string) {
  return chapterContent[chapterSlug]?.find((item) => item.slug === subchapterSlug);
}

export function generateStaticParams() {
  return Object.entries(chapterContent).flatMap(([chapterSlug, subchapters]) =>
    subchapters.map((subchapter) => ({
      chapterSlug,
      subchapterSlug: subchapter.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapterSlug: string; subchapterSlug: string }>;
}): Promise<Metadata> {
  const { chapterSlug, subchapterSlug } = await params;
  const subchapter = findSubchapter(chapterSlug, subchapterSlug);

  return {
    title: subchapter
      ? `${subchapter.number} ${subchapter.title.id}`
      : "Materi tidak ditemukan",
  };
}

export default async function SubchapterPage({
  params,
}: {
  params: Promise<{ chapterSlug: string; subchapterSlug: string }>;
}) {
  const { chapterSlug, subchapterSlug } = await params;
  const chapter = curriculum.find((item) => item.slug === chapterSlug);
  const subchapter = findSubchapter(chapterSlug, subchapterSlug);

  if (!chapter || !subchapter) notFound();

  return <SubchapterView chapter={chapter} subchapter={subchapter} />;
}
