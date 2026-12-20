"use client";

import { useState } from "react";
import { chapterText } from "@/data/bible";
import { XREF_CONTEXT, XREF_TEXT } from "@/data/bible/xrefs";

// ─────────────────────────────────────────────────────────────
// Cross references with their context (Arun, 20 Dec 2026: "not just the same verse; I need to know before,
// after"). The referenced verses are highlighted; two verses either side are shown lighter, with
// "Show less" to fold them away. Text from XREF_CONTEXT (generated, WEB).
// ─────────────────────────────────────────────────────────────

export function XrefContext({ refName, open = true }: { refName: string; open?: boolean }) {
  const [wide, setWide] = useState(open);
  const c = XREF_CONTEXT[refName];
  if (!c) return XREF_TEXT[refName] ? <blockquote className="bb-quote">{XREF_TEXT[refName]}</blockquote> : null;
  const rows = wide ? c.rows : c.rows.filter((r) => r[2]);
  const hasMore = c.rows.some((r) => !r[2]);
  return (
    <div className="bb-ctx">
      {rows.map(([v, t, key]) => (
        <p key={v} className={key ? "key" : undefined}><sup>{v}</sup>{t}</p>
      ))}
      {hasMore && (
        <button type="button" className="bb-ctx-more" onClick={() => setWide(!wide)}>
          {wide ? "Show only the verse" : "Show the verses before and after"}
        </button>
      )}
    </div>
  );
}

/** One verse (or "c:v") of today's book, as text. */
export function verseText(bookId: string, at: string): string {
  const [c, v] = at.split(":").map(Number);
  return chapterText(bookId, c).flatMap((b) => b.parts).filter(([n]) => n === v).map(([, t]) => t).join(" ");
}
