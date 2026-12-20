"use client";

import Link from "next/link";
import { useLlmTheme } from "@/lib/llm-theme";
import { topicInfo, type DojoTopic } from "@/data/dojo/channels";

export function DojoMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#0f0f0f" />
      <circle cx="24" cy="24" r="14" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeDasharray="78 10" transform="rotate(35 24 24)" />
      <path d="M21 18.5 30 24l-9 5.5z" fill="#ef4444" />
    </svg>
  );
}

const P: Record<string, string> = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
  plus: "M12 5v14M5 12h14",
  close: "M6 6l12 12M18 6 6 18",
  check: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.8 2.8L16.5 9.5",
  enough: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12h8",
  later: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2",
  trash: "M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13",
  play: "M7 4.5v15l12-7.5z",
  note: "M5 3.5h10l4 4v13H5zM9 12h6M9 16h4",
  more: "M12 5h.01M12 12h.01M12 19h.01",
  bookmark: "M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
  revisit: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5",
  fact: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5M8.5 11l2 2 3.5-4",
  full: "M8 3H3v5M21 8V3h-5M16 21h5v-5M3 16v5h5",
  history: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2",
  left: "m15 18-6-6 6-6",
  right: "m9 18 6-6-6-6",
  link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
};
export function I({ n, size = 20, w = 1.7 }: { n: keyof typeof P | string; size?: number; w?: number }) {
  const dot = n === "more";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={dot ? 3.2 : w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[n]} />
    </svg>
  );
}

export function Avatar({ name, topic, small }: { name: string; topic: DojoTopic; small?: boolean }) {
  const ini = name.split(/\s+/).filter((w) => /[A-Za-z]/.test(w[0] ?? "")).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return <span className={`dj-av${small ? " sm" : ""}`} style={{ background: topicInfo(topic).color }} aria-hidden="true">{ini}</span>;
}

/** Bytes mark: black tile, play button made of small red blocks (same as /bytes icon). */
export function BytesMark({ size = 24 }: { size?: number }) {
  const b = [[14, 6], [14, 13.5], [14, 21], [14, 28.5], [14, 36], [21.5, 13.5], [21.5, 21], [21.5, 28.5], [29, 21]];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#0f0f0f" />
      <g fill="#ef4444" transform="translate(2.5 0)">{b.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx="1.5" />)}</g>
    </svg>
  );
}

/** Light / dark switch (the app-wide setting, so Bytes follows it too). */
function ThemeButton() {
  const { theme, toggle } = useLlmTheme();
  const dark = theme === "dark";
  return (
    <button type="button" className="dj-ib" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
      {dark
        ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
        : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>}
    </button>
  );
}

export function DojoHead({ query, setQuery, onAdd, newCount, showSearch = true }: {
  query?: string; setQuery?: (q: string) => void; onAdd: () => void; newCount: number; showSearch?: boolean;
}) {
  return (
    <div className="dj-head">
      <Link href="/dojo" className="dj-logo" aria-label="DojoTV home"><DojoMark />dojo<span className="dj-tv">TV</span></Link>
      {showSearch && setQuery && (
        <label className="dj-search">
          <I n="search" size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search DojoTV" aria-label="Search DojoTV" data-no-voice />
        </label>
      )}
      <button type="button" className="dj-pill" onClick={onAdd} style={showSearch ? undefined : { marginLeft: "auto" }}><I n="plus" size={18} w={2} /><span className="dj-addt">Add</span></button>
      <Link href="/bytes" className="dj-pill dj-bytes" aria-label="Open Bytes (short clips)" title="Bytes: short clips, incl. your saved DojoTV moments"><BytesMark size={22} /><span>Bytes</span></Link>
      <Link href="/dojo/history" className="dj-ib" aria-label="History" title="History"><I n="history" /></Link>
      <ThemeButton />
      <Link href="/dojo?new=1" className="dj-ib" aria-label={newCount ? `${newCount} new videos` : "No new videos"} title={newCount ? `${newCount} new since your last visit` : "Nothing new"}>
        <I n="bell" size={22} />
        {newCount > 0 && <span className="dj-badge">{newCount > 99 ? "99+" : newCount}</span>}
      </Link>
    </div>
  );
}

/** "2 days ago" style label from an ISO date. */
export function ago(iso?: string, now = Date.now()): string {
  if (!iso) return "";
  const d = Math.max(0, now - Date.parse(iso));
  const m = Math.floor(d / 60000), h = Math.floor(m / 60), days = Math.floor(h / 24);
  if (m < 60) return `${Math.max(1, m)} min ago`;
  if (h < 24) return `${h} hour${h > 1 ? "s" : ""} ago`;
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (days < 60) return `${Math.floor(days / 7)} week${days >= 14 ? "s" : ""} ago`;
  return `${Math.floor(days / 30)} months ago`;
}
