"use client";

import BibleDay, { type DayCtx } from "@/components/bible/BibleDay";
import { YEAR, yearDay, yearHref, yearLabel } from "@/data/bible/year";

/** One Bible in a Year day, shown with the same day page as Bible Study. (One book per day for now; mixed days later.) */
export default function YearDayView({ day }: { day: number }) {
  const d = yearDay(day)!;
  const r = d.readings[0];
  const prev = yearDay(day - 1);
  const next = yearDay(day + 1);
  const ctx: DayCtx = {
    key: `year/${day}`, course: YEAR.title,
    crumbs: [{ href: "/theology", label: "← Theology" }, { href: YEAR.basePath, label: YEAR.title }, { href: "", label: `Day ${day}` }],
    kicker: `${YEAR.title} · Day ${day} of ${YEAR.days} · ${yearLabel(d)}`,
    label: yearLabel(d), bookId: r.bookId, bookName: r.bookName, chapters: r.chapters,
    study: d.study, episode: d.podcast, href: yearHref(day), notesUnderPodcast: true,
    prev: prev ? { href: yearHref(day - 1), label: `← Day ${day - 1}` } : undefined,
    next: next ? { href: yearHref(day + 1), label: `Day ${day + 1} →`, long: `Day ${day + 1}: ${yearLabel(next)}` } : undefined,
  };
  return <BibleDay plan={ctx} />;
}
