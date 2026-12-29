import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DiagnosticView } from "@/components/DiagnosticView";
import { diagnosticAssessments } from "@/data/diagnostics";

export function generateStaticParams() {
  return diagnosticAssessments.map(({ slug }) => ({ testId: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ testId: string }>;
}): Promise<Metadata> {
  const { testId } = await params;
  const assessment = diagnosticAssessments.find(({ slug }) => slug === testId);

  return { title: assessment?.title.id ?? "Tes tidak ditemukan" };
}

export default async function DiagnosticPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  const assessment = diagnosticAssessments.find(({ slug }) => slug === testId);

  if (!assessment) notFound();

  return <DiagnosticView assessment={assessment} />;
}
