"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { fmtTime, thumbOf } from "@/data/dojo/channels";
import { useDojo, type DojoVideo, type VideoStatus } from "@/lib/dojo";
import AddDialog from "./AddDialog";
import { DojoHead, I } from "./bits";

// ─────────────────────────────────────────────────────────────
// DojoTV history (mockup 3, the look Arun chose). Every video he started, by state;
// "Done" or "Enough" takes it off his list. Saved moments and fact-checks too.
// ─────────────────────────────────────────────────────────────

type Tab = "progress" | "later" | "done" | "enough" | "moments" | "checks";
const TABS: { id: Tab; label: string }[] = [
  { id: "progress", label: "Unfinished" }, { id: "later", label: "Later" }, { id: "done", label: "Done" },
  { id: "enough", label: "Enough" }, { id: "moments", label: "Saved moments" }, { id: "checks", label: "Fact-checks" },
];
const GROUP: Record<Tab, string> = { progress: "Not finished", later: "Saved for later", done: "Finished", enough: "Marked \"Enough\"", moments: "Saved and revisit moments (they also play in Bytes)", checks: "Claims you sent to Claude" };

export default function DojoHistory() {
  const sp = useSearchParams();
  const first = (sp.get("tab") as Tab) || "progress";
  const [tab, setTab] = useState<Tab>(TABS.some((t) => t.id === first) ? first : "progress");
  const [menu, setMenu] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);
  const { state, setStatus, removeVideo, removeMoment } = useDojo();
  const q = query.trim().toLowerCase();
  const hit = (s: string) => !q || s.toLowerCase().includes(q);

  const vids = Object.values(state.videos);
  const count = (t: Tab) => (t === "moments" ? state.moments.filter((m) => m.kind !== "check").length : t === "checks" ? state.moments.filter((m) => m.kind === "check").length : vids.filter((v) => v.status === t).length);
  const rows = vids.filter((v) => v.status === tab && hit(`${v.title} ${v.channel}`)).sort((a, b) => b.updatedAt - a.updatedAt);
  const moments = state.moments.filter((m) => (tab === "checks" ? m.kind === "check" : m.kind !== "check") && hit(`${m.text} ${m.title} ${m.channel}`));

  const act = (v: DojoVideo, s: VideoStatus | "remove") => {
    setMenu(null);
    if (s === "remove") { if (window.confirm(`Remove "${v.title}" from your history? Its notes stay in My notes.`)) removeVideo(v.id); return; }
    setStatus(v.id, s);
  };
  const quick = (v: DojoVideo) => (
    <div style={{ display: "flex", gap: 2, flex: "none", marginTop: 2 }}>
      {v.status !== "done" && <button type="button" className="dj-ib sm" title="Mark as done" aria-label="Mark as done" onClick={() => act(v, "done")}><I n="check" /></button>}
      {v.status !== "enough" && <button type="button" className="dj-ib sm" title="Enough: take off my list" aria-label="Enough: take off my list" onClick={() => act(v, "enough")}><I n="enough" /></button>}
      <button type="button" className="dj-ib sm" title="Remove from history" aria-label="Remove from history" onClick={() => act(v, "remove")}><I n="trash" /></button>
    </div>
  );

  return (
    <div className="dj-wrap">
      <DojoHead query={query} setQuery={setQuery} onAdd={() => setDialog(true)} newCount={0} />
      <div style={{ display: "flex", gap: 48, flexWrap: "wrap", maxWidth: 1120, margin: "0 auto" }}>
        <section style={{ flex: "999 1 620px", minWidth: 0 }}>
          <h1 style={{ margin: "8px 0 16px", fontSize: 36, fontWeight: 700, letterSpacing: "-0.5px" }}>History</h1>
          <nav className="dj-tabs" role="tablist">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={`dj-tab${tab === t.id ? " on" : ""}`} onClick={() => { setTab(t.id); setMenu(null); }}>
                {t.label}<span style={{ marginLeft: 6, color: "var(--dj-muted)", fontWeight: 400 }}>{count(t.id)}</span>
              </button>
            ))}
          </nav>
          <div style={{ fontSize: 16, fontWeight: 700, margin: "16px 0 8px" }}>{GROUP[tab]}</div>

          {tab !== "moments" && tab !== "checks" && (
            <>
              {rows.length === 0 && <div className="dj-empty">Nothing here{q ? " for that search" : " yet"}.</div>}
              {rows.map((v) => (
                <div key={v.id} className="dj-hrow">
                  <Link href={`/dojo/watch/${v.id}`} className="dj-thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumbOf(v.id)} alt="" loading="lazy" />
                    {v.dur ? <span className="dj-dur" style={{ bottom: 10 }}>{fmtTime(v.dur)}</span> : null}
                    <span className="dj-bar"><span style={{ width: `${v.dur ? Math.min(100, Math.round((v.pos / v.dur) * 100)) : v.status === "done" ? 100 : 0}%`, background: v.status === "done" ? "#16a34a" : undefined }} /></span>
                  </Link>
                  <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 6, paddingTop: 2 }}>
                    <Link href={`/dojo/watch/${v.id}`} style={{ textDecoration: "none", fontSize: 18, lineHeight: "26px" }} className="dj-title">{v.title}</Link>
                    <span className="dj-note">{v.channel} · {new Date(v.updatedAt).toLocaleDateString([], { day: "numeric", month: "short" })}</span>
                    <span className="dj-note">{v.status === "done" ? "Finished" : v.status === "later" ? "Not started" : `Stopped at ${fmtTime(v.pos)}${v.dur ? ` of ${fmtTime(v.dur)}` : ""}`}{state.moments.some((m) => m.vid === v.id) ? ` · ${state.moments.filter((m) => m.vid === v.id).length} moments` : ""}{v.note ? ` · "${v.note}"` : ""}</span>
                  </div>
                  {quick(v)}
                  <button type="button" className="dj-ib" aria-label="More actions" aria-haspopup="menu" aria-expanded={menu === v.id} onClick={() => setMenu(menu === v.id ? null : v.id)}><I n="more" /></button>
                  {menu === v.id && (
                    <div className="dj-menu" role="menu">
                      <Link role="menuitem" href={`/dojo/watch/${v.id}`}><I n="play" />{v.status === "later" ? "Start watching" : v.status === "done" ? "Watch again" : "Resume from where I stopped"}</Link>
                      {v.status !== "done" && <button type="button" role="menuitem" onClick={() => act(v, "done")}><I n="check" />Mark as done</button>}
                      {v.status !== "enough" && <button type="button" role="menuitem" onClick={() => act(v, "enough")}><I n="enough" />Enough: take off my list</button>}
                      {v.status !== "later" && <button type="button" role="menuitem" onClick={() => act(v, "later")}><I n="later" />Save for later</button>}
                      {v.status !== "progress" && <button type="button" role="menuitem" onClick={() => act(v, "progress")}><I n="revisit" />Back to Continue watching</button>}
                      <Link role="menuitem" href="/notes"><I n="note" />Open My notes</Link>
                      <button type="button" role="menuitem" onClick={() => act(v, "remove")}><I n="trash" />Remove from history</button>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}

          {(tab === "moments" || tab === "checks") && (
            <>
              {moments.length === 0 && <div className="dj-empty">{tab === "checks" ? "Use Fact-check under a video to send a claim to Claude. It's listed here." : "Use Save moment or Revisit later under a video. Moments are listed here and play as one-minute Bytes."}</div>}
              {moments.map((m) => (
                <div key={m.id} className="dj-hrow">
                  <Link href={`/dojo/watch/${m.vid}?t=${m.at}`} className="dj-thumb" style={{ width: 168 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumbOf(m.vid)} alt="" loading="lazy" />
                    <span className="dj-dur" style={{ left: 6, right: "auto" }}>▶ {fmtTime(m.at)}</span>
                  </Link>
                  <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ fontSize: 16, lineHeight: "22px" }}>{m.text ? (m.kind === "check" ? `"${m.text}"` : m.text) : <span className="dj-note">(no note) {m.kind === "revisit" ? "Revisit" : "Saved"} moment</span>}</span>
                    <span className="dj-note">{m.title} · {m.channel}</span>
                    <span className="dj-note">{m.kind === "check" ? "Open the video to see Claude's answer in Ask Claude" : m.kind === "revisit" ? "Comes back in Bytes" : "In Bytes"} · {new Date(m.created).toLocaleDateString([], { day: "numeric", month: "short" })}</span>
                  </div>
                  <button type="button" className="dj-ib sm" title="Remove" aria-label="Remove moment" onClick={() => removeMoment(m.id)}><I n="trash" /></button>
                </div>
              ))}
            </>
          )}
        </section>
        <aside style={{ flex: "1 1 220px", paddingTop: 64, display: "flex", flexDirection: "column", gap: 6 }}>
          <span className="dj-note" style={{ textTransform: "uppercase", letterSpacing: ".06em" }}>Totals</span>
          <span>{count("progress")} unfinished</span>
          <span>{count("done")} finished</span>
          <span>{count("enough")} marked &quot;Enough&quot;</span>
          <span>{count("moments")} moments saved</span>
          <span style={{ marginBottom: 12 }}>{count("checks")} claims sent to Claude</span>
          {count("progress") > 0 && (
            <button type="button" className="dj-pill" style={{ alignSelf: "flex-start" }} onClick={() => {
              const old = vids.filter((v) => v.status === "progress" && Date.now() - v.updatedAt > 30 * 86_400_000);
              if (!old.length) { window.alert("Nothing unfinished is older than 30 days."); return; }
              if (window.confirm(`Mark ${old.length} unfinished video${old.length > 1 ? "s" : ""} older than 30 days as "Enough"?`)) old.forEach((v) => setStatus(v.id, "enough"));
            }}>Clear unfinished over 30 days old</button>
          )}
        </aside>
      </div>
      {dialog && <AddDialog onClose={() => setDialog(false)} />}
    </div>
  );
}
