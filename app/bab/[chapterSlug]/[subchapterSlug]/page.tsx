import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubchapterView } from "@/components/SubchapterView";
import { curriculum } from "@/data/curriculum";
import { chapterOne } from "@/data/chapters/chapter-01";
import { chapterTwo } from "@/data/chapters/chapter-02";

function findSubchapter(chapterSlug: string, subchapterSlug: string) {
  const subchapters = chapterSlug === "fungsi"
    ? chapterOne
    : chapterSlug === "limit-dan-turunan"
      ? chapterTwo
      : undefined;

  return subchapters?.find((item) => item.slug === subchapterSlug);
}

export function generateStaticParams() {
  return [
    ...chapterOne.map((subchapter) => ({
      chapterSlug: "fungsi",
      subchapterSlug: subchapter.slug,
    })),
    ...chapterTwo.map((subchapter) => ({
      chapterSlug: "limit-dan-turunan",
      subchapterSlug: subchapter.slug,
    })),
  ];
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
