import { notFound } from "next/navigation";
import { LESSONS, lessonById } from "@/data/bloodwork";
import LessonView from "@/components/bloodwork/LessonView";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ unit: l.unit, lesson: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string; lesson: string }> }) {
  const { unit, lesson } = await params;
  const l = lessonById(unit, lesson);
  return { title: l ? `${l.title} — Bloodwork` : "Bloodwork" };
}

export default async function BloodworkLessonPage({ params }: { params: Promise<{ unit: string; lesson: string }> }) {
  const { unit, lesson } = await params;
  const l = lessonById(unit, lesson);
  if (!l) notFound();
  return <LessonView lesson={l} />;
}
