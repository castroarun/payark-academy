import { notFound } from "next/navigation";
import BibleDay from "@/components/bible/BibleDay";
import { BOOKS, bookById, dayLabel, daysInBook, studyFor } from "@/data/bible";

export function generateStaticParams() {
  return BOOKS.flatMap((b) => Array.from({ length: daysInBook(b) }, (_, i) => ({ book: b.id, day: String(i + 1) })));
}

export async function generateMetadata({ params }: { params: Promise<{ book: string; day: string }> }) {
  const { book, day } = await params;
  const b = bookById(book);
  const d = Number(day);
  if (!b) return {};
  const s = studyFor(book, d);
  return { title: `${dayLabel(b, d)}${s ? ` · ${s.title}` : ""} — Bible Study` };
}

export default async function BibleDayPage({ params }: { params: Promise<{ book: string; day: string }> }) {
  const { book, day } = await params;
  const b = bookById(book);
  const d = Number(day);
  if (!b || !Number.isInteger(d) || d < 1 || d > daysInBook(b)) notFound();
  return <BibleDay bookId={book} day={d} />;
}
