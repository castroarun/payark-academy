"use client";

import { useState } from "react";
import Md from "@/components/research/Md";
import { BIBLE, chapterText } from "@/data/bible";
import { XREF_TEXT } from "@/data/bible/xrefs";
import type { BibleStudy } from "@/data/bible/types";
import { findRefs } from "@/lib/bible-refs";
import { useBibleProgress, type VerseMark } from "@/lib/bible-progress";
import { ASK_OPEN_EVENT } from "@/lib/ask-notes";
import { appendToNote } from "@/lib/notes";

// ─────────────────────────────────────────────────────────────
// The Bible text in the Read tab (Arun, 20 Dec 2026: "highlight verses, take notes, ask Claude, like the
// other modules"). Tap a verse (or several) → a bar at the bottom: highlight colours, a note on the verse,
// Ask Claude, send to My notes, copy. Marks are saved in payark-bible-v1 under `verses` ("ecclesiastes 1:2").
// Study notes beside the verses also print the verses they mention (e.g. John 3:8) right under them.
// ─────────────────────────────────────────────────────────────

export const COLORS: { id: string; label: string; bg: string }[] = [
  { id: "yellow", label: "Yellow", bg: "#fde68a" },
  { id: "green", label: "Green", bg: "#bbf7d0" },
  { id: "blue", label: "Blue", bg: "#bfdbfe" },
  { id: "pink", label: "Pink", bg: "#fbcfe8" },
];
const bgOf = (c?: string) => COLORS.find((x) => x.id === c)?.bg;

/** Verses quoted (WEB) under a note or section that mentions them. */
export function RefQuotes({ text }: { text: string }) {
  const refs = findRefs(text).filter((r) => XREF_TEXT[r]);
  if (!refs.length) return null;
  return (
    <div className="bb-refqs">
      {refs.map((r) => <blockquote key={r} className="bb-refq"><b>{r}</b> {XREF_TEXT[r]}</blockquote>)}
    </div>
  );
}

const refLabel = (book: string, refs: string[]) => {
  // refs like "1:2"; group consecutive verses of one chapter: "Ecclesiastes 1:2–4, 6"
  const byCh = new Map<number, number[]>();
  for (const r of refs) { const [c, v] = r.split(":").map(Number); byCh.set(c, [...(byCh.get(c) ?? []), v]); }
  return `${book} ` + [...byCh].map(([c, vs]) => {
    vs.sort((a, b) => a - b);
    const runs: string[] = [];
    for (let i = 0; i < vs.length; i++) {
      let j = i;
      while (j + 1 < vs.length && vs[j + 1] === vs[j] + 1) j++;
      runs.push(j > i ? `${vs[i]}–${vs[j]}` : `${vs[i]}`);
      i = j;
    }
    return `${c}:${runs.join(", ")}`;
  }).join("; ");
};

export default function Scripture({ bookId, bookName, chapters, study, noteKey, noteMeta }: {
  bookId: string; bookName: string; chapters: number[]; study?: BibleStudy;
  noteKey: string; noteMeta: { course: string; title: string; href: string };
}) {
  const [showNotes, setShowNotes] = useState(true);
  const [sel, setSel] = useState<string[]>([]); // "1:2"
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState("");
  const { progress, updateVerses } = useBibleProgress();
  const marks = progress.verses ?? {};
  const mk = (r: string) => `${bookId} ${r}`;
  const markOf = (r: string): VerseMark | undefined => marks[mk(r)];

  const verseText = new Map<string, string>();
  for (const ch of chapters) for (const b of chapterText(bookId, ch)) for (const [v, t] of b.parts) {
    const k = `${ch}:${v}`; verseText.set(k, ((verseText.get(k) ?? "") + " " + t).trim());
  }
  const notesAt = new Map<string, string[]>();
  for (const n of study?.notes ?? []) notesAt.set(n.ref, [...(notesAt.get(n.ref) ?? []), n.text]);

  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 1600); };
  const tap = (r: string) => {
    if (typeof window !== "undefined" && (window.getSelection()?.toString() ?? "").trim()) return; // text selection: PageMarks handles it
    setEditing(false);
    setSel((s) => (s.includes(r) ? s.filter((x) => x !== r) : [...s, r]));
  };
  const close = () => { setSel([]); setEditing(false); };
  const selText = () => sel.slice().sort((a, b) => { const [c1, v1] = a.split(":").map(Number); const [c2, v2] = b.split(":").map(Number); return c1 - c2 || v1 - v2; })
    .map((r) => `${r.split(":")[1]} ${verseText.get(r) ?? ""}`).join(" ");
  const label = refLabel(bookName, sel);

  const color = (c: string | undefined) => {
    updateVerses(sel.map(mk), (m) => ({ ...m, color: c, at: Date.now() }));
    flash(c ? "Highlighted" : "Highlight removed");
    close();
  };
  const saveNote = () => {
    const note = draft.trim();
    updateVerses(sel.map(mk), (m) => ({ ...m, note: note || undefined, at: Date.now() }));
    flash(note ? "Note saved" : "Note removed");
    close();
  };
  const ask = () => {
    window.dispatchEvent(new CustomEvent(ASK_OPEN_EVENT, { detail: `${label}: ${selText()}`.slice(0, 1500) }));
    close();
  };
  const toNotes = () => {
    const note = sel.map((r) => markOf(r)?.note).filter(Boolean).join(" ");
    const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    appendToNote(noteKey, `<p><strong>${esc(label)}</strong>: "${esc(selText())}"</p>${note ? `<p>${esc(note)}</p>` : ""}`, noteMeta);
    flash("Added to My notes");
    close();
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(`"${selText()}" (${label}, WEB)`); flash("Copied"); } catch { flash("Couldn't copy"); }
    close();
  };

  const verseSpan = (ch: number, v: number, t: string, showNum: boolean, key: string | number, block: boolean) => {
    const r = `${ch}:${v}`;
    const m = markOf(r);
    const on = sel.includes(r);
    const cls = `bb-vs${on ? " sel" : ""}`;
    const style = m?.color ? { background: bgOf(m.color) } : undefined;
    const inner = <>{showNum && <sup className="bb-v">{v}</sup>}<span className={cls} style={style} onClick={() => tap(r)}>{t}</span>{showNum && m?.note && <span className="bb-vnote-mark" title="You have a note on this verse">✎</span>}</>;
    return block ? <p key={key}>{inner}</p> : <span key={key}>{inner} </span>;
  };

  return (
    <div className="stack" style={{ gap: 18 }}>
      <div className="row wrap" style={{ gap: 12, justifyContent: "space-between" }}>
        {study && (
          <label className="row" style={{ gap: 8, fontSize: 14 }}>
            <input type="checkbox" checked={showNotes} onChange={(e) => setShowNotes(e.target.checked)} data-no-voice />
            Show study notes beside the verses ({study.notes.length})
          </label>
        )}
        <span className="faint" style={{ fontSize: 13 }}>Tap a verse to highlight it, add a note, or ask Claude.</span>
      </div>
      {chapters.map((ch) => (
        <section key={ch} className="bb-text" aria-label={`Chapter ${ch}`}>
          <h2 className="bb-ch">Chapter {ch}</h2>
          {chapterText(bookId, ch).map((blk, bi) => {
            const verses = [...new Set(blk.parts.map(([v]) => v))];
            const notes = showNotes ? verses.flatMap((v) => (notesAt.get(`${ch}:${v}`) ?? []).map((t) => ({ v, t }))) : [];
            const mine = verses.map((v) => ({ v, n: markOf(`${ch}:${v}`)?.note })).filter((x) => x.n);
            let lastV = -1;
            return (
              <div key={bi}>
                {blk.poem ? (
                  <div className="bb-poem">
                    {blk.parts.map(([v, t], li) => { const num = v !== lastV; lastV = v; return verseSpan(ch, v, t, num, li, true); })}
                  </div>
                ) : (
                  <p className="bb-prose">
                    {blk.parts.map(([v, t], li) => { const num = v !== lastV; lastV = v; return verseSpan(ch, v, t, num, li, false); })}
                  </p>
                )}
                {mine.map((x) => (
                  <aside key={`m${x.v}`} className="bb-mynote"><b>{ch}:{x.v} · your note</b> {x.n}</aside>
                ))}
                {notes.map((n, i) => (
                  <aside key={i} className="bb-note"><b>{ch}:{n.v}</b> <Md text={n.t} /><RefQuotes text={n.t} /></aside>
                ))}
              </div>
            );
          })}
        </section>
      ))}
      <p className="faint" style={{ fontSize: 12 }}>Text: {BIBLE.translation}.</p>

      {sel.length > 0 && (
        <div className="bb-vbar" role="dialog" aria-label={`Actions for ${label}`}>
          <div className="row" style={{ justifyContent: "space-between", gap: 8 }}>
            <b>{label}</b>
            <button type="button" className="bb-vbar-x" onClick={close} aria-label="Close">✕</button>
          </div>
          {editing ? (
            <div className="stack" style={{ gap: 8 }}>
              <textarea className="rl-input" rows={3} autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Your note on this verse…" />
              <div className="row" style={{ gap: 8 }}>
                <button type="button" className="btn small primary" onClick={saveNote}>Save note</button>
                <button type="button" className="btn small" onClick={() => setEditing(false)}>Back</button>
              </div>
            </div>
          ) : (
            <>
              <div className="row" style={{ gap: 10 }}>
                {COLORS.map((c) => <button key={c.id} type="button" className="bb-dot" style={{ background: c.bg }} onClick={() => color(c.id)} aria-label={`Highlight ${c.label}`} />)}
                <button type="button" className="bb-dot none" onClick={() => color(undefined)} aria-label="Remove highlight">⌫</button>
              </div>
              <div className="row wrap" style={{ gap: 6 }}>
                <button type="button" className="btn small" onClick={() => { setDraft(sel.length === 1 ? markOf(sel[0])?.note ?? "" : ""); setEditing(true); }}>✎ Note</button>
                <button type="button" className="btn small" onClick={ask}>? Ask Claude</button>
                <button type="button" className="btn small" onClick={toNotes}>➜ My notes</button>
                <button type="button" className="btn small" onClick={copy}>⧉ Copy</button>
              </div>
            </>
          )}
        </div>
      )}
      {toast && <div className="bb-toast" role="status">{toast}</div>}
    </div>
  );
}
