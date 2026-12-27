import { notFound } from "next/navigation";
import YearDayView from "@/components/bible/YearDayView";
import { YEAR_DAYS, yearDay, yearLabel } from "@/data/bible/year";

export function generateStaticParams() {
  return YEAR_DAYS.map((d) => ({ day: String(d.day) }));
}

export async function generateMetadata({ params }: { params: Promise<{ day: string }> }) {
  const d = yearDay(Number((await params).day));
  return d ? { title: `Day ${d.day}: ${yearLabel(d)} — Bible in a Year` } : {};
}

export default async function YearDayPage({ params }: { params: Promise<{ day: string }> }) {
  const n = Number((await params).day);
  if (!yearDay(n)) notFound();
  return <YearDayView day={n} />;
}
