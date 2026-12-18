import { mindsetModules, OLD_PARTS, oldPodcastSlug, podcastModules } from "@/data/podcasts/curriculum";
import { OLD_PODCAST_DAYS } from "@/data/podcasts/schedule";
import type { TrackModule } from "@/data/tracks/types";

// ─────────────────────────────────────────────────────────────
// One-time move of saved data when the Podcast Lab was split (18 Dec 2026):
// mindset episodes went to the new Mindset course (/mindset), the rest were
// re-planned into new days. Arun asked to keep every note and every tick.
//
// Runs once per browser, as an inline script in <head> (src/app/layout.tsx),
// before any page code reads storage. It moves, by matching time ranges in
// each episode:
//   - ticks, partly watched positions, "day done" and "takeaways done"
//       payark-podcasts-progress-v1 (old pc*/day ids) → new Podcast Lab ids (pd*)
//                                                     + payark-mindset-progress-v1 (md*)
//   - notes   podcasts:<old day> → podcasts:<new day> and/or mindset:<session>
//             (copied to every new day/session that holds part of the old day;
//             when several old days land in one, they're joined with a heading)
//   - Ask Claude chats and page highlights, keyed by page address
// Nothing is removed until its copy is written. A backup of every key it
// touches is kept in localStorage as payark-backup-podcast-split-2026-12-18.
// ─────────────────────────────────────────────────────────────

type Range = [number, number];
interface NewMod { track: "podcasts" | "mindset"; id: number; path: string; title: string; res: [string, number, Range][] }
interface Data {
  flag: string;
  backupKey: string;
  oldParts: Range[][];
  oldDays: { day: number; path: string; pieces: [number, number, number][] }[];
  mods: NewMod[];
}

const toMods = (mods: TrackModule[], track: "podcasts" | "mindset"): NewMod[] =>
  mods.map((m) => ({
    track,
    id: m.id,
    path: `/${track}/${m.slug}`,
    title: m.title,
    res: m.resources.map((r) => {
      const ei = Number(r.id.match(/^[a-z]+(\d+)-/)?.[1]) - 1;
      return [r.id, ei, [r.video?.start ?? 0, r.video?.end ?? 0]] as [string, number, Range];
    }),
  }));

export const PODCAST_SPLIT_DATA: Data = {
  flag: "payark-podcast-split-2026-12-18",
  backupKey: "payark-backup-podcast-split-2026-12-18",
  oldParts: OLD_PARTS,
  oldDays: OLD_PODCAST_DAYS.map((pieces, i) => ({ day: i + 1, path: `/podcasts/${oldPodcastSlug(i + 1)}`, pieces })),
  mods: [...toMods(podcastModules, "podcasts"), ...toMods(mindsetModules, "mindset")],
};

/** The migration itself. Kept free of imports and closures: it's sent to the browser as text. */
function migrate(D: Data) {
  try {
    const ls = window.localStorage;
    if (ls.getItem(D.flag)) return;
    const get = (k: string) => { try { return JSON.parse(ls.getItem(k) || "null"); } catch { return null; } };
    const PK = "payark-podcasts-progress-v1", MK = "payark-mindset-progress-v1", NK = "payark-notes-v1", AK = "payark-ask-v1", HK = "payark-highlights-v1";
    const old = get(PK) || { resources: {}, watch: {}, built: {}, done: {} };
    old.resources = old.resources || {}; old.watch = old.watch || {}; old.built = old.built || {}; old.done = old.done || {};
    // Backup first.
    const backup: Record<string, string | null> = {};
    [PK, MK, NK, AK, HK].forEach((k) => { backup[k] = ls.getItem(k); });
    ls.setItem(D.backupKey, JSON.stringify({ at: Date.now(), keys: backup }));

    const overlap = (a: Range, b: Range) => Math.max(0, Math.min(a[1], b[1]) - Math.max(a[0], b[0]));
    // Per episode: stretches already played (watch ranges + whole ticked parts), seconds of the full video.
    const played: Range[][] = D.oldParts.map(() => []);
    const lastPos: number[] = D.oldParts.map(() => 0);
    D.oldParts.forEach((parts, ei) => parts.forEach((pr, k) => {
      const id = `pc${ei + 1}-p${k + 1}`;
      if (old.resources[id]) played[ei].push([pr[0], pr[1]]);
      const w = old.watch[id];
      if (w) {
        (w.ranges || [[pr[0], w.max || 0]]).forEach((r: Range) => played[ei].push([r[0], r[1]]));
        lastPos[ei] = Math.max(lastPos[ei], w.pos || 0);
      }
    }));
    const covered = (ei: number, r: Range) => {
      const parts = played[ei].map((x) => [Math.max(x[0], r[0]), Math.min(x[1], r[1])] as Range).filter((x) => x[1] > x[0]).sort((a, b) => a[0] - b[0]);
      let sum = 0, end = r[0];
      parts.forEach((x) => { if (x[1] > end) { sum += x[1] - Math.max(x[0], end); end = x[1]; } });
      return { sum, clipped: parts };
    };

    // Which old days overlap each new day/session.
    const sources = (m: NewMod) => D.oldDays.filter((d) => d.pieces.some((p) => m.res.some((r) => r[1] === p[0] && overlap([p[1], p[2]], r[2]) > 0)));

    const fresh = () => ({ resources: {} as Record<string, boolean>, watch: {} as Record<string, unknown>, built: {} as Record<string, boolean>, done: {} as Record<string, boolean> });
    const out: Record<string, ReturnType<typeof fresh>> = { podcasts: fresh(), mindset: fresh() };
    const prevM = get(MK);
    if (prevM) Object.assign(out.mindset, prevM);

    D.mods.forEach((m) => {
      const t = out[m.track];
      let allTicked = m.res.length > 0;
      m.res.forEach(([id, ei, r]) => {
        const c = covered(ei, r);
        const len = r[1] - r[0];
        if (len > 0 && c.sum / len >= 0.9) t.resources[id] = true; else allTicked = false;
        if (c.clipped.length) {
          const max = Math.max(...c.clipped.map((x) => x[1]));
          const pos = lastPos[ei] >= r[0] && lastPos[ei] <= r[1] ? lastPos[ei] : max;
          t.watch[id] = { pos, max, ranges: c.clipped };
        }
      });
      const src = sources(m);
      const k = String(m.id);
      if (src.some((d) => old.built[String(d.day)])) t.built[k] = true;
      if (allTicked && src.length && src.every((d) => old.done[String(d.day)])) t.done[k] = true;
    });

    // Notes: copy each old day's note to every new day/session holding part of it.
    const notesStore = get(NK) || { notes: {}, v: 1 };
    const notes = notesStore.notes || {};
    const add: Record<string, { html: string; parts: string[]; course: string; title: string; href: string; createdAt: number }> = {};
    D.mods.forEach((m) => {
      sources(m).forEach((d) => {
        const n = notes[`podcasts:${d.day}`];
        if (!n || !n.html) return;
        const key = `${m.track}:${m.id}`;
        const course = m.track === "podcasts" ? "Podcast Lab" : "Mindset";
        const a = add[key] || (add[key] = { html: "", parts: [], course, title: m.title, href: m.path, createdAt: n.createdAt || Date.now() });
        a.parts.push(`<p><i>From old Podcast Lab Day ${d.day}</i></p>${n.html}`);
        a.createdAt = Math.min(a.createdAt, n.createdAt || a.createdAt);
      });
    });
    const nextNotes: Record<string, unknown> = {};
    Object.keys(notes).forEach((k) => { if (!/^podcasts:\d+$/.test(k)) nextNotes[k] = notes[k]; });
    Object.keys(add).forEach((k) => {
      const a = add[k];
      const prev = nextNotes[k] as { html?: string } | undefined;
      nextNotes[k] = { html: (prev?.html || "") + a.parts.join("<hr>"), course: a.course, title: a.title, href: a.href, createdAt: a.createdAt, updatedAt: Date.now() };
    });
    // An old note with no new home is kept under podcasts-old:<day>.
    D.oldDays.forEach((d) => {
      const k = `podcasts:${d.day}`;
      if (!notes[k]) return;
      const moved = D.mods.some((m) => sources(m).some((s) => s.day === d.day));
      if (!moved) nextNotes[`podcasts-old:${d.day}`] = notes[k];
    });

    // Ask Claude chats and page highlights follow the page.
    const movePaths = (store: Record<string, unknown[]> | null) => {
      if (!store) return store;
      const next: Record<string, unknown[]> = {};
      Object.keys(store).forEach((p) => { if (!D.oldDays.some((d) => d.path === p)) next[p] = store[p]; });
      D.mods.forEach((m) => sources(m).forEach((d) => {
        const v = store[d.path];
        if (Array.isArray(v) && v.length) next[m.path] = [...(next[m.path] || []), ...v];
      }));
      // Anything that couldn't be placed stays under its old address.
      D.oldDays.forEach((d) => { if (store[d.path] && !D.mods.some((m) => sources(m).some((s) => s.day === d.day))) next[d.path] = store[d.path]; });
      return next;
    };
    const ask = movePaths(get(AK));
    const hl = movePaths(get(HK));

    ls.setItem(PK, JSON.stringify(out.podcasts));
    ls.setItem(MK, JSON.stringify(out.mindset));
    ls.setItem(NK, JSON.stringify({ ...notesStore, notes: nextNotes }));
    if (ask) ls.setItem(AK, JSON.stringify(ask));
    if (hl) ls.setItem(HK, JSON.stringify(hl));
    ls.setItem(D.flag, String(Date.now()));
  } catch (e) {
    // Leave everything as it was; the backup key holds the originals.
    console.error("Podcast split migration failed", e);
  }
}

/** The inline script for <head>: runs once, before any storage is read. */
export const podcastSplitScript = `(${migrate.toString()})(${JSON.stringify(PODCAST_SPLIT_DATA)});`;
