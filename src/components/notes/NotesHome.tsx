"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { allNotesMarkdown, download, sanitizeNoteHtml, useNotes, type NoteRecord, type NotesStore } from "@/lib/notes";
import { SiteTopBar } from "@/components/site/SiteParts";

// ─────────────────────────────────────────────────────────────
// /notes: every note from every course in one place, newest first,
// filterable by course, with Markdown export and a JSON backup that
// merges back in (newer edit wins), so notes aren't stuck in one browser.
// ─────────────────────────────────────────────────────────────

const noopSubscribe = () => () => {};

export default function NotesHome() {
  const { store, replaceAll } = useNotes();
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [course, setCourse] = useState<string>("All");
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const entries = useMemo(
    () => Object.entries(store.notes).sort((a, b) => b[1].updatedAt - a[1].updatedAt),
    [store],
  );
  const courses = ["All", ...Array.from(new Set(entries.map(([, n]) => n.course)))];
  const shown = entries.filter(([, n]) =>
    (course === "All" || n.course === course) &&
    (!q.trim() || `${n.title} ${n.html.replace(/<[^>]*>/g, " ")}`.toLowerCase().includes(q.trim().toLowerCase())),
  );

  const importJson = async (f: File) => {
    try {
      const data = JSON.parse(await f.text()) as NotesStore;
      if (!data || typeof data.notes !== "object") throw new Error();
      const merged: Record<string, NoteRecord> = { ...store.notes };
      let added = 0;
      for (const [k, n] of Object.entries(data.notes)) {
        if (!merged[k] || merged[k].updatedAt < n.updatedAt) { merged[k] = n; added++; }
      }
      replaceAll({ notes: merged, v: 1 });
      setMsg(`Imported: ${added} note${added === 1 ? "" : "s"} added or updated.`);
    } catch {
      setMsg("That file isn't a notes backup.");
    }
  };

  const stamp = new Date().toLocaleDateString("en-CA");

  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">← All courses</Link></nav>
        <div className="row wrap" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
          <div className="stack" style={{ gap: 6 }}>
            <span className="label">Your learning</span>
            <h1>My notes</h1>
            <p className="muted" style={{ maxWidth: 720 }}>
              Everything you&apos;ve written under a podcast, a research paper or a Bloodwork lesson. Notes are saved in this browser;
              download them now and then so they&apos;re safe.
            </p>
          </div>
          <div className="row wrap" style={{ gap: 8 }}>
            <button type="button" className="btn small" disabled={!entries.length} onClick={() => download(`my-notes-${stamp}.md`, allNotesMarkdown(store))}>Download as Markdown</button>
            <button type="button" className="btn small" disabled={!entries.length} onClick={() => download(`my-notes-backup-${stamp}.json`, JSON.stringify(store, null, 1), "application/json")}>Backup (.json)</button>
            <button type="button" className="btn small" onClick={() => fileRef.current?.click()}>Import backup</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) importJson(f); e.target.value = ""; }} />
          </div>
        </div>
        {msg && <p className="notice">{msg}</p>}

        {hydrated && entries.length > 0 && (
          <div className="filters" style={{ alignItems: "center", marginBottom: 0 }}>
            {courses.map((c) => (
              <button key={c} type="button" aria-pressed={course === c} onClick={() => setCourse(c)}>
                {c}{c !== "All" ? ` ${entries.filter(([, n]) => n.course === c).length}` : ` ${entries.length}`}
              </button>
            ))}
            <label className="sr-only" htmlFor="notes-q">Search notes</label>
            <input id="notes-q" type="search" className="notes-search" placeholder="Search your notes" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        )}

        {hydrated && entries.length === 0 && (
          <div className="card pad stack" style={{ gap: 8 }}>
            <h2 style={{ fontSize: 18 }}>No notes yet</h2>
            <p className="muted">Open a lesson and write in the &ldquo;My notes&rdquo; box under it. It saves as you type.</p>
            <div className="row wrap" style={{ gap: 8 }}>
              <Link className="btn small" href="/podcasts">Podcast Lab</Link>
              <Link className="btn small" href="/research">Research Lab</Link>
              <Link className="btn small" href="/bloodwork">Bloodwork</Link>
            </div>
          </div>
        )}

        <div className="stack" style={{ gap: 12 }}>
          {shown.map(([k, n]) => (
            <article key={k} className="card pad stack notes-item" style={{ gap: 8 }}>
              <div className="row wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                <div className="stack" style={{ gap: 2 }}>
                  <span className="label">{n.course}</span>
                  <h2 style={{ fontSize: 18 }}><Link href={n.href}>{n.title}</Link></h2>
                </div>
                <span className="faint mono" style={{ fontSize: 12 }}>
                  Edited {new Date(n.updatedAt).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <div className="note-editor note-read" dangerouslySetInnerHTML={{ __html: sanitizeNoteHtml(n.html) }} />
              <div><Link className="btn small" href={n.href}>Open and edit →</Link></div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
