import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubchapterView } from "@/components/SubchapterView";
import { chapterOne } from "@/data/chapters/chapter-01";

export function generateStaticParams() {
  return chapterOne.map((subchapter) => ({
    chapterSlug: "fungsi",
    subchapterSlug: subchapter.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapterSlug: string; subchapterSlug: string }>;
}): Promise<Metadata> {
  const { chapterSlug, subchapterSlug } = await params;
  const subchapter = chapterSlug === "fungsi"
    ? chapterOne.find((item) => item.slug === subchapterSlug)
    : undefined;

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
  const subchapter = chapterSlug === "fungsi"
    ? chapterOne.find((item) => item.slug === subchapterSlug)
    : undefined;

  if (!subchapter) notFound();

  return <SubchapterView subchapter={subchapter} />;
}
