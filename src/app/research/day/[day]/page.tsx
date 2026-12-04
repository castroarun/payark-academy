import { notFound } from "next/navigation";
import { RESEARCH, dayTitle } from "@/data/research";
import DayView from "@/components/research/DayView";

export function generateStaticParams() {
  return Array.from({ length: RESEARCH.totalDays }, (_, i) => ({ day: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  return { title: `Day ${day}: ${dayTitle(Number(day))} — Research Lab` };
}

export default async function ResearchDayPage({ params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  const n = Number(day);
  if (!Number.isInteger(n) || n < 1 || n > RESEARCH.totalDays) notFound();
  return <DayView day={n} />;
}
