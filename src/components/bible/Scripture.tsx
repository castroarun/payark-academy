"use client";

import { useState } from "react";
import Md from "@/components/research/Md";
import { BIBLE, chapterText } from "@/data/bible";
import { XREF_TEXT } from "@/data/bible/xrefs";
import type { BibleStudy, CrossRef, WordStudy } from "@/data/bible/types";
import { findRefs } from "@/lib/bible-refs";
import { XrefContext } from "@/components/bible/Passage";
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
      {refs.map((r) => <RefQuote key={r} r={r} />)}
    </div>
  );
}

function RefQuote({ r }: { r: string }) {
  const [all, setAll] = useState(false);
  const t = XREF_TEXT[r];
  const long = t.length > 260;
  return (
    <blockquote className="bb-refq"><b>{r}</b> {long && !all ? t.slice(0, t.lastIndexOf(" ", 220)) + "…" : t}
      {long && <button type="button" className="bb-ctx-more" onClick={() => setAll(!all)}> {all ? "Show less" : "Read all"}</button>}
    </blockquote>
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

type Link = { kind: "word"; w: WordStudy } | { kind: "xref"; x: CrossRef };

export default function Scripture({ bookId, bookName, chapters, study, noteKey, noteMeta, onOpenWords }: {
  bookId: string; bookName: string; chapters: number[]; study?: BibleStudy;
  noteKey: string; noteMeta: { course: string; title: string; href: string };
  /** Go to the Words & links tab */
  onOpenWords?: () => void;
}) {
  const [showNotes, setShowNotes] = useState(true);
  const [showLinks, setShowLinks] = useState(true);
  const [pop, setPop] = useState<Link | null>(null);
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

  // Key words and cross references, placed at the verse they belong to (`at`, 20 Dec 2026: Arun wanted them in the reading)
  const linksAt = new Map<string, Link[]>();
  const addLink = (at: string | undefined, l: Link) => { if (at) linksAt.set(at, [...(linksAt.get(at) ?? []), l]); };
  for (const w of study?.words ?? []) addLink(w.at, { kind: "word", w });
  for (const x of study?.crossRefs ?? []) addLink(x.at, { kind: "xref", x });
  const nLinks = [...linksAt.values()].reduce((a, b) => a + b.length, 0);

  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 1600); };
  const tap = (r: string) => {
    if (typeof window !== "undefined" && (window.getSelection()?.toString() ?? "").trim()) return; // text selection: PageMarks handles it
    setEditing(false); setPop(null);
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

  const sideDone = new Set<string>(); // a verse split across stanzas gets its notes once
  const anchored = new Set<string>(); // verse anchors (#v-11-1) go on a verse's first line only
  const verseSpan = (ch: number, v: number, t: string, showNum: boolean, key: string | number, block: boolean) => {
    const r = `${ch}:${v}`;
    const m = markOf(r);
    const on = sel.includes(r);
    const cls = `bb-vs${on ? " sel" : ""}`;
    const style = m?.color ? { background: bgOf(m.color) } : undefined;
    const anchor = showNum && !anchored.has(r) ? `v-${ch}-${v}` : undefined;
    if (anchor) anchored.add(r);
    const inner = <>{showNum && <sup className="bb-v" id={anchor}>{v}</sup>}<span className={cls} style={style} onClick={() => tap(r)}>{t}</span>{showNum && m?.note && <span className="bb-vnote-mark" title="You have a note on this verse">✎</span>}</>;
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
        {nLinks > 0 && (
          <label className="row" style={{ gap: 8, fontSize: 14 }}>
            <input type="checkbox" checked={showLinks} onChange={(e) => setShowLinks(e.target.checked)} data-no-voice />
            Show key words and cross references ({nLinks})
          </label>
        )}
        <span className="faint" style={{ fontSize: 13 }}>Tap a verse to highlight it, add a note, or ask Claude.</span>
      </div>
      {chapters.map((ch) => (
        <section key={ch} className="bb-text" aria-label={`Chapter ${ch}`}>
          <h2 className="bb-ch">Chapter {ch}</h2>
          {chapterText(bookId, ch).map((blk, bi) => {
            // One row per verse, so notes, words and links sit level with their own verse (desktop: beside it; phone: under it)
            const groups: { v: number; parts: string[] }[] = [];
            for (const [v, t] of blk.parts) {
              const g = groups[groups.length - 1];
              if (g && g.v === v) g.parts.push(t); else groups.push({ v, parts: [t] });
            }
            return (
              <div key={bi} className={`bb-blk${blk.poem ? " poem" : ""}`}>
                {groups.map((g, gi) => {
                  const r = `${ch}:${g.v}`;
                  const first = !sideDone.has(r); sideDone.add(r);
                  const notes = first && showNotes ? notesAt.get(r) ?? [] : [];
                  const links = first && showLinks ? linksAt.get(r) ?? [] : [];
                  const mine = first ? markOf(r)?.note : undefined;
                  const side = notes.length + links.length > 0;
                  return (
                    <div key={gi} className={`bb-row${side ? " has-side" : ""}`}>
                      <div className="bb-main">
                        {blk.poem ? (
                          <div className="bb-poem">{g.parts.map((t, li) => verseSpan(ch, g.v, t, li === 0, li, true))}</div>
                        ) : (
                          <p className="bb-prose">{verseSpan(ch, g.v, g.parts.join(" "), true, 0, false)}</p>
                        )}
                        {mine && <aside className="bb-mynote"><b>{r} · your note</b> {mine}</aside>}
                      </div>
                      {side && (
                        <div className="bb-side">
                          {notes.map((t, i) => (
                            <aside key={i} className="bb-note"><b>{r}</b> <Md text={t} /><RefQuotes text={t} /></aside>
                          ))}
                          {links.length > 0 && (
                            <div className="bb-sidecards">
                              {links.map((l, i) => (
                                <button key={i} type="button" className={l.kind === "word" ? "bb-wcard" : "bb-xcard"} onClick={() => { setSel([]); setPop(l); }}>
                                  {l.kind === "word" ? (
                                    <span className="row wrap" style={{ gap: 8, alignItems: "baseline" }}>
                                      <span className="bb-heb" lang="he" dir="rtl">{l.w.hebrew}</span><b>{l.w.translit}</b><span className="faint">“{l.w.word}”</span>
                                    </span>
                                  ) : <b>↗ {l.x.ref}</b>}
                                  <span className="bb-card-clip">{(l.kind === "word" ? l.w.body : l.x.note).replace(/\*\*/g, "")}</span>
                                </button>
                              ))}
                            </div>
                          )}
                          {links.length > 0 && (
                            <div className="bb-links">
                              {links.map((l, i) => l.kind === "word" ? (
                                <button key={i} type="button" className="bb-chip word" onClick={() => { setSel([]); setPop(l); }} title={`Key word at ${r}`}>
                                  <span lang="he" dir="rtl">{l.w.hebrew}</span> {l.w.translit}
                                </button>
                              ) : (
                                <button key={i} type="button" className="bb-chip xref" onClick={() => { setSel([]); setPop(l); }} title={`Cross reference for ${r}`}>
                                  ↗ {l.x.ref}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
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
      {pop && (
        <div className="bb-vbar bb-pop" role="dialog" aria-label={pop.kind === "word" ? `Key word ${pop.w.translit}` : `Cross reference ${pop.x.ref}`}>
          <div className="row" style={{ justifyContent: "space-between", gap: 8, alignItems: "baseline" }}>
            {pop.kind === "word" ? (
              <div className="row wrap" style={{ gap: 8, alignItems: "baseline" }}>
                <span className="bb-heb" lang="he" dir="rtl">{pop.w.hebrew}</span><b>{pop.w.translit}</b><span className="faint">“{pop.w.word}” · {pop.w.at}</span>
              </div>
            ) : <b>↗ {pop.x.ref} <span className="faint" style={{ fontWeight: 400 }}>· for {pop.x.at}</span></b>}
            <button type="button" className="bb-vbar-x" onClick={() => setPop(null)} aria-label="Close">✕</button>
          </div>
          <div className="bb-pop-body">
            {pop.kind === "word" ? <Md text={pop.w.body} /> : (
              <>
                <XrefContext refName={pop.x.ref} />
                <Md text={pop.x.note} />
              </>
            )}
          </div>
          <div className="row wrap" style={{ gap: 6 }}>
            <button type="button" className="btn small" onClick={() => {
              const t = pop.kind === "word" ? `The Hebrew word ${pop.w.translit} (${pop.w.hebrew}, "${pop.w.word}") at ${bookName} ${pop.w.at}` : `${pop.x.ref} as a cross reference for ${bookName} ${pop.x.at}: ${XREF_TEXT[pop.x.ref] ?? ""}`;
              window.dispatchEvent(new CustomEvent(ASK_OPEN_EVENT, { detail: t.slice(0, 1500) })); setPop(null);
            }}>? Ask Claude</button>
            {onOpenWords && <button type="button" className="btn small" onClick={() => { setPop(null); onOpenWords(); }}>All words &amp; links</button>}
          </div>
        </div>
      )}
      {toast && <div className="bb-toast" role="status">{toast}</div>}
    </div>
  );
}
