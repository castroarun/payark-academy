"use client";

import { useEffect, useRef } from "react";

import type { Podcast as Ep } from "@/data/bible/podcast";
import type { BibleStudy } from "@/data/bible/types";
import { verseText } from "@/components/bible/Passage";
import { XREF_TEXT } from "@/data/bible/xrefs";
import Md from "@/components/research/Md";

// ─────────────────────────────────────────────────────────────
// Bible in a Year, under the player (Arun, 29 Dec 2026): not the whole chapter with notes, only what the hosts are
// discussing. Each group = the verse notes, key words and cross references tied to one line of the episode
// (ep.links). The group being discussed now is highlighted; tap a group to hear that part. Notes never discussed
// sit in a closed "Other notes" box at the end.
// ─────────────────────────────────────────────────────────────

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function ListenNotes({ ep, study, bookId, bookName, cur, seekLine }: { ep: Ep; study: BibleStudy; bookId: string; bookName: string; cur: number; seekLine: (i: number) => void }) {
  const links = ep.links ?? [];
  const active = links.reduce((k, l, i) => (l.line <= cur ? i : k), -1);
  const used = new Set(links.flatMap((l) => l.notes ?? []));
  const other = study.notes.filter((n) => !used.has(n.ref));
  const note = (ref: string) => study.notes.find((n) => n.ref === ref);
  const word = (t: string) => study.words.find((w) => w.translit === t);
  const xref = (r: string) => study.crossRefs.find((x) => x.ref === r);
  // Side by side (desktop) the notes have their own scroll box: keep the note being discussed in view there,
  // without moving the page. Stacked (phone) the box doesn't scroll, so nothing moves.
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const box = listRef.current;
    if (!box || active < 0 || box.scrollHeight <= box.clientHeight + 4) return;
    const li = box.children[active] as HTMLElement | undefined;
    if (li) box.scrollTo({ top: Math.max(0, li.offsetTop - 12), behavior: "smooth" });
  }, [active]);

  return (
    <section className="ln">
      <h3 className="ln-h">Notes as they talk <span>Tap a note to hear that part</span></h3>
      <ol className="ln-list" ref={listRef}>
        {links.map((l, i) => (
          <li key={i} className={`ln-group${i === active ? " on" : ""}`}>
            <button type="button" className="ln-jump" onClick={() => seekLine(l.line)} aria-label={`Play from ${fmt(ep.audio.starts[l.line] ?? 0)}`}>
              <span className="ln-time">▶ {fmt(ep.audio.starts[l.line] ?? 0)}</span>
            </button>
            <div className="ln-body">
              {(l.notes ?? []).map((r) => {
                const n = note(r);
                const v = verseText(bookId, r);
                return n ? (
                  <div key={r} className="ln-note">
                    <div className="ln-ref">{bookName} {r}</div>
                    {v && <p className="ln-verse">{v}</p>}
                    <Md text={n.text} />
                  </div>
                ) : null;
              })}
              {(l.words ?? []).map((t) => {
                const w = word(t);
                return w ? (
                  <div key={t} className="ln-word">
                    <div className="ln-ref"><span className="ln-heb" lang="he">{w.hebrew}</span> <b>{w.translit}</b> <i>“{w.word}”</i> · {w.at}</div>
                    <Md text={w.body} />
                  </div>
                ) : null;
              })}
              {(l.xrefs ?? []).map((r) => {
                const x = xref(r);
                return x ? (
                  <div key={r} className="ln-xref">
                    <div className="ln-ref">↗ {r}</div>
                    {XREF_TEXT[r] && <p className="ln-verse">{XREF_TEXT[r]}</p>}
                    <Md text={x.note} />
                  </div>
                ) : null;
              })}
            </div>
          </li>
        ))}
      </ol>
      {other.length > 0 && (
        <details className="ln-other">
          <summary>Other notes on these chapters ({other.length})</summary>
          {other.map((n) => (
            <div key={n.ref} className="ln-note">
              <div className="ln-ref">{bookName} {n.ref}</div>
              {verseText(bookId, n.ref) && <p className="ln-verse">{verseText(bookId, n.ref)}</p>}
              <Md text={n.text} />
            </div>
          ))}
        </details>
      )}
    </section>
  );
}
