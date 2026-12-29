import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  title: "Peta Belajar Matematika",
  description: "Materi matematika bilingual, contoh terpandu, dan latihan mandiri.",
};

export default function HomePage() {
  return <HomeView />;
}
