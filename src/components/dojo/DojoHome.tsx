"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { DOJO_TOPICS, fmtTime, thumbOf, type DojoTopic, type FeedVideo } from "@/data/dojo/channels";
import { RECOMMENDED } from "@/data/dojo/recommended";
import { fetchFeed, readDojo, useDojo, type DojoChannel } from "@/lib/dojo";
import AddDialog from "./AddDialog";
import { Avatar, BytesMark, DojoHead, I, ago } from "./bits";

// ─────────────────────────────────────────────────────────────
// DojoTV home (mockup B1): Continue watching, Recommended (from the agent),
// New from your channels (their RSS feeds), Saved for later; side column with
// what's new since the last visit, the channels he follows and "Send to DojoTV".
// ─────────────────────────────────────────────────────────────

type Card = { id: string; title: string; channel: string; channelId?: string; topic: DojoTopic; published?: string; desc?: string };

function channelTopic(chs: DojoChannel[], id: string): DojoTopic {
  return chs.find((c) => c.id === id)?.topics[0] ?? "other";
}

export default function DojoHome() {
  const router = useRouter();
  const sp = useSearchParams();
  const { state, upsertVideo, hide, unfollow, seen } = useDojo();
  const [feed, setFeed] = useState<FeedVideo[] | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    window.addEventListener("click", close);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("click", close); window.removeEventListener("keydown", esc); };
  }, [menu]);
  const [failed, setFailed] = useState<string[]>([]);
  const [topic, setTopic] = useState<DojoTopic | "all" | "moments">("all");
  const [query, setQuery] = useState("");
  const [more, setMore] = useState(24);
  const shared = sp.get("add") || (sp.get("addtext") ?? "").match(/https?:\/\/\S+/)?.[0] || "";
  const [dialog, setDialog] = useState<{ text: string; tab?: "video" | "channel" } | null>(() => (shared ? { text: shared } : null));
  // When he last looked, read once: what came after it is "new".
  const [prevSeen] = useState(() => (typeof window === "undefined" ? 0 : readDojo().lastSeen));
  const bookmarklet = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);
  const copyCode = async () => {
    const code = `javascript:(()=>{location.href='${window.location.origin}/dojo?add='+encodeURIComponent(location.href)})()`;
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { window.prompt("Copy this code:", code); }
  };

  const followIds = useMemo(() => state.channels.filter((c) => c.bring === "all").map((c) => c.id), [state.channels]);
  useEffect(() => {
    let live = true;
    fetchFeed(followIds).then((r) => { if (live) { setFeed(r.videos); setFailed(r.failed); } });
    return () => { live = false; };
  }, [followIds]);
  useEffect(() => {
    const t = setTimeout(() => seen(Date.now()), 4000);
    return () => clearTimeout(t);
  }, [seen]);
  useEffect(() => {
    // React blocks javascript: links in markup, so the bookmarklet's address is set here.
    bookmarklet.current?.setAttribute("href", `javascript:(()=>{location.href='${window.location.origin}/dojo?add='+encodeURIComponent(location.href)})()`);
  }, []);
  useEffect(() => {
    if (sp.get("new") === "1") document.getElementById("dj-new")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [sp]);

  const vids = state.videos;
  const inbox: Card[] = useMemo(() => (feed ?? []).filter((v) => {
    const ch = state.channels.find((c) => c.id === v.channelId);
    if (!ch || ch.bring !== "all") return false;
    if (ch.since && Date.parse(v.published) < ch.since) return false;
    if (state.hidden.includes(v.id)) return false;
    const s = vids[v.id]?.status;
    return !s || s === "new";
  }).map((v) => ({ ...v, topic: channelTopic(state.channels, v.channelId) })), [feed, state.channels, state.hidden, vids]);
  const newSince = inbox.filter((v) => v.published && Date.parse(v.published) > prevSeen && prevSeen > 0);
  const firstVisit = prevSeen === 0;

  const byTopic = <T extends { topic: DojoTopic }>(xs: T[]) => (topic === "all" || topic === "moments" ? xs : xs.filter((x) => x.topic === topic));
  const q = query.trim().toLowerCase();
  const match = (c: { title: string; channel: string }) => !q || c.title.toLowerCase().includes(q) || c.channel.toLowerCase().includes(q);

  const cont = byTopic(Object.values(vids).filter((v) => v.status === "progress")).filter(match).sort((a, b) => b.updatedAt - a.updatedAt);
  const later = byTopic(Object.values(vids).filter((v) => v.status === "later")).filter(match).sort((a, b) => b.updatedAt - a.updatedAt);
  const recs = byTopic(RECOMMENDED.filter((r) => !state.hidden.includes(r.id) && !vids[r.id])).filter(match);
  const fresh = byTopic(inbox).filter(match);

  const open = (c: Card) => {
    if (!vids[c.id]) upsertVideo({ id: c.id, title: c.title, channel: c.channel, channelId: c.channelId, topic: c.topic, published: c.published, desc: c.desc });
    router.push(`/dojo/watch/${c.id}`);
  };
  const followHandle = (handle?: string) => setDialog({ text: handle ?? "", tab: "channel" });

  const card = (c: Card, opts: { left?: string; share?: number; why?: string; isNew?: boolean; hideable?: boolean; follow?: string }) => (
    <div key={c.id} className="dj-card">
      <a href={`/dojo/watch/${c.id}`} onClick={(e) => { e.preventDefault(); open(c); }} className="dj-thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumbOf(c.id)} alt="" loading="lazy" />
        {opts.left && <span className="dj-dur" style={{ bottom: opts.share ? 10 : 8 }}>{opts.left}</span>}
        {opts.share !== undefined && <span className="dj-bar"><span style={{ width: `${Math.min(100, Math.round(opts.share * 100))}%` }} /></span>}
      </a>
      <div className="dj-meta">
        <Avatar name={c.channel} topic={c.topic} />
        <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0, flex: 1 }}>
          <a href={`/dojo/watch/${c.id}`} onClick={(e) => { e.preventDefault(); open(c); }} className="dj-title" style={{ textDecoration: "none" }}>{c.title}</a>
          <span className="dj-sub" style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            <span>{c.channel}{c.published ? ` · ${ago(c.published)}` : ""}</span>
            {opts.isNew && <span className="dj-tag">New</span>}
          </span>
          {opts.why && <span className="dj-why">{opts.why}</span>}
        </div>
        {/* ⋮ menu, YouTube-style: "Not interested", "Follow channel" etc. live here instead of buttons under every video */}
        <span className="dj-more">
          <button type="button" className="dj-ib sm" aria-label="More actions" aria-haspopup="menu" aria-expanded={menu === c.id} onClick={(e) => { e.stopPropagation(); setMenu(menu === c.id ? null : c.id); }}><I n="more" /></button>
          {menu === c.id && (
            <div className="dj-menu" role="menu" onClick={(e) => e.stopPropagation()}>
              {vids[c.id]?.status !== "later" && <button type="button" role="menuitem" onClick={() => { upsertVideo({ id: c.id, title: c.title, channel: c.channel, channelId: c.channelId, topic: c.topic, published: c.published, desc: c.desc, status: "later" }); setMenu(null); }}><I n="later" />Save for later</button>}
              {opts.follow !== undefined && <button type="button" role="menuitem" onClick={() => { setMenu(null); followHandle(opts.follow); }}><I n="plus" />Follow this channel</button>}
              <a role="menuitem" href={`https://www.youtube.com/watch?v=${c.id}`} target="_blank" rel="noreferrer" onClick={() => setMenu(null)}><I n="play" />Open on YouTube</a>
              {opts.hideable && <button type="button" role="menuitem" onClick={() => { hide(c.id); setMenu(null); }}><I n="enough" />Not interested</button>}
            </div>
          )}
        </span>
      </div>
    </div>
  );

  return (
    <div className="dj-wrap">
      <DojoHead query={query} setQuery={setQuery} onAdd={() => setDialog({ text: "" })} newCount={firstVisit ? 0 : newSince.length} />
      <div className="dj-chips" role="tablist" aria-label="Topics">
        <button type="button" className={`dj-chip${topic === "all" ? " on" : ""}`} onClick={() => setTopic("all")}>All</button>
        {DOJO_TOPICS.map((t) => <button key={t.id} type="button" className={`dj-chip${topic === t.id ? " on" : ""}`} onClick={() => setTopic(t.id)}>{t.label}</button>)}
        <button type="button" className={`dj-chip${topic === "moments" ? " on" : ""}`} onClick={() => setTopic("moments")}>Saved moments{state.moments.length ? ` · ${state.moments.length}` : ""}</button>
      </div>

      <div className="dj-main">
        <section className="dj-col">
          {topic === "moments" ? (
            <>
              <h2 className="dj-h">Saved moments <small>{state.moments.length ? "tap one to play from that second" : ""}</small><Link href="/dojo/history?tab=moments" className="dj-note" style={{ marginLeft: "auto", fontSize: 14 }}>All in History →</Link></h2>
              {state.moments.filter((m) => match({ title: `${m.text} ${m.title}`, channel: m.channel })).length === 0 ? (
                <div className="dj-empty">{q ? "No moments match that search." : "No saved moments yet. While watching, press Save moment, Revisit later or Fact-check under the video. They show up here, and saved ones also play as one-minute Bytes."}</div>
              ) : (
                <div className="dj-grid">
                  {state.moments.filter((m) => match({ title: `${m.text} ${m.title}`, channel: m.channel })).map((m) => (
                    <Link key={m.id} href={`/dojo/watch/${m.vid}?t=${m.at}`} className="dj-card">
                      <span className="dj-thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={thumbOf(m.vid)} alt="" loading="lazy" />
                        <span className="dj-dur" style={{ left: 8, right: "auto" }}>▶ {fmtTime(m.at)}</span>
                        <span className="dj-dur">{m.kind === "check" ? "Fact-check" : m.kind === "revisit" ? "Revisit" : "Saved"}</span>
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        <span className="dj-title">{m.text ? (m.kind === "check" ? `"${m.text}"` : m.text) : m.title}</span>
                        <span className="dj-sub">{m.text ? `${m.title} · ` : ""}{m.channel}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (<>
          {cont.length > 0 && (
            <>
              <h2 className="dj-h">Continue watching</h2>
              <div className="dj-grid">
                {cont.map((v) => card(v, { left: v.dur ? `${fmtTime(Math.max(0, v.dur - v.pos))} left` : v.pos ? `at ${fmtTime(v.pos)}` : undefined, share: v.dur ? v.pos / v.dur : 0 }))}
              </div>
              <hr className="dj-sep" />
            </>
          )}

          {recs.length > 0 && (
            <>
              <h2 className="dj-h">Recommended <small>found for you outside your channels</small></h2>
              <div className="dj-grid">
                {recs.slice(0, 6).map((r) => card({ id: r.id, title: r.title, channel: r.channel, topic: r.topic }, { why: r.why, hideable: true, follow: r.handle ?? "" }))}
              </div>
              <hr className="dj-sep" />
            </>
          )}

          <h2 className="dj-h" id="dj-new">New from your channels <small>{feed === null ? "loading…" : `${fresh.length} video${fresh.length === 1 ? "" : "s"}`}</small></h2>
          {feed !== null && fresh.length === 0 && (
            <div className="dj-empty">{q ? "Nothing matches that search." : inbox.length ? "Nothing for this topic right now." : "You're all caught up. New uploads from the channels you follow will show up here."}</div>
          )}
          <div className="dj-grid">
            {fresh.slice(0, more).map((v) => card(v, { isNew: !firstVisit && Boolean(v.published && Date.parse(v.published) > prevSeen), hideable: true }))}
          </div>
          {fresh.length > more && <button type="button" className="dj-pill" style={{ alignSelf: "center" }} onClick={() => setMore((m) => m + 24)}>Show more</button>}
          {failed.length > 0 && <span className="dj-note">Couldn&apos;t read {failed.length} channel feed{failed.length > 1 ? "s" : ""} just now; they&apos;ll come back on the next refresh.</span>}

          {later.length > 0 && (
            <>
              <hr className="dj-sep" />
              <h2 className="dj-h">Saved for later</h2>
              <div className="dj-grid">{later.map((v) => card(v, {}))}</div>
            </>
          )}
          </>)}
        </section>

        <aside className="dj-rail">
          <div className="dj-railbox">
            <b>{firstVisit ? "Latest uploads" : "New since your last visit"}{!firstVisit && newSince.length > 0 && <span className="dj-tag" style={{ background: "#cc0000", color: "#fff" }}>{newSince.length}</span>}</b>
            {(firstVisit ? inbox.slice(0, 5) : newSince.slice(0, 6)).map((v) => (
              <a key={v.id} href={`/dojo/watch/${v.id}`} className="dj-row" onClick={(e) => { e.preventDefault(); open(v); }}>
                <Avatar name={v.channel} topic={v.topic} small />
                <span style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 14, lineHeight: "20px", minWidth: 0 }}><span className="dj-title" style={{ fontSize: 14, fontWeight: 400, lineHeight: "20px" }}>{v.title}</span><span className="dj-note">{v.channel} · {ago(v.published)}</span></span>
              </a>
            ))}
            {!firstVisit && newSince.length === 0 && <span className="dj-note">Nothing new since you last looked.</span>}
          </div>
          <hr className="dj-sep" />
          <div className="dj-railbox">
            <b>Your channels<button type="button" className="dj-pill" style={{ marginLeft: "auto", height: 32 }} onClick={() => setDialog({ text: "", tab: "channel" })}>Add</button></b>
            {state.channels.map((c) => (
              <div key={c.id} className="dj-row" style={{ padding: "6px 8px" }}>
                <Avatar name={c.name} topic={c.topics[0] ?? "other"} small />
                <span style={{ flex: 1, minWidth: 0 }}>{c.name}<span className="dj-note"> · {c.topics.map((t) => DOJO_TOPICS.find((x) => x.id === t)?.label).join(", ")}{c.bring === "manual" ? " · only what I add" : ""}</span></span>
                <button type="button" className="dj-ib sm" title={`Unfollow ${c.name}`} aria-label={`Unfollow ${c.name}`} onClick={() => { if (window.confirm(`Stop following ${c.name}? Videos you saved stay.`)) unfollow(c.id); }}><I n="close" size={16} /></button>
              </div>
            ))}
          </div>
          <hr className="dj-sep" />
          <Link href="/bytes" className="dj-row">
            <BytesMark size={22} />
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><span style={{ fontWeight: 500 }}>Bytes</span><span className="dj-note">Short clips to scroll, incl. your saved moments</span></span>
          </Link>
          <Link href="/dojo/history" className="dj-row">
            <I n="history" size={22} />
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><span style={{ fontWeight: 500 }}>History</span><span className="dj-note">{Object.values(vids).filter((v) => v.status === "progress").length} unfinished · {state.moments.length} saved moments</span></span>
          </Link>
          <hr className="dj-sep" />
          <div className="dj-railbox">
            <b>Send videos to DojoTV</b>
            <span className="dj-note">Laptop: drag this button to your bookmarks bar. On any YouTube video, click it and the video opens here at the same second.</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
              <a ref={bookmarklet} className="dj-pill" onClick={(e) => e.preventDefault()} title="Drag me to your bookmarks bar">＋ Send to DojoTV</a>
              <button type="button" className="dj-pill" onClick={copyCode}>{copied ? "Copied" : "Copy code"}</button>
            </div>
            <details style={{ marginTop: 6 }}>
              <summary className="dj-note" style={{ cursor: "pointer" }}>Want the DojoTV icon on it instead of a globe?</summary>
              <ol className="dj-note" style={{ margin: "6px 0 0", paddingLeft: 18, display: "grid", gap: 4 }}>
                <li>Bookmark this page (Ctrl+D) into your bookmarks bar. It gets the DojoTV icon.</li>
                <li>Press <b>Copy code</b> above.</li>
                <li>Right-click that new bookmark → Edit. Name it &quot;Send to DojoTV&quot;, paste the code into the URL box, Save.</li>
                <li>Delete the old globe one. Edge and Chrome usually keep the icon; if it turns back into a globe, that&apos;s the browser, not the button.</li>
              </ol>
            </details>
            <span className="dj-note" style={{ marginTop: 6 }}>Phone: add DojoTV to your home screen (browser menu → Add to Home screen / Install). Then in the YouTube app tap Share → DojoTV.</span>
          </div>
        </aside>
      </div>
      {dialog && <AddDialog initial={dialog} onClose={() => { setDialog(null); if (shared) router.replace("/dojo"); }} />}
    </div>
  );
}
