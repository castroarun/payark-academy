import type { PhaseInfo, Track, TrackModule, VideoDef } from "@/data/tracks/types";
import { findModule, videoPartsOf } from "@/data/tracks/helpers";
import { MINDSET_DAYS, OLD_PODCAST_DAYS, PODCAST_CHAPTERS, PODCAST_DAYS } from "./schedule";

// ─────────────────────────────────────────────────────────────
// Podcast Lab: one expert podcast episode a day (built 2026-12-14)
// Arun's MEGA CHALLENGE habit "one podcast a day: nutrition, training,
// mindset", starting Day 1 = Tue 15 Dec 2026. Episodes were picked from
// evidence-based shows on YouTube (Sigma Nutrition Radio, ZOE, Iron
// Culture, Stronger By Science, Barbell Medicine, The Knowledge Project,
// Modern Wisdom) and mirror his private YouTube playlist
// "MEGA CHALLENGE · Podcasts" in the same order.
// Nutrition gets the most days, then training. Since 18 Dec 2026 the mindset
// episodes live in their own self-paced course (MINDSET below, /mindset):
// Arun wanted the daily Podcast Lab to be nutrition and health only.
// Each episode is one part (no chapters fetched); lengths are from
// YouTube search results on 2026-12-14. Education, not medical advice.
// Batches of 14 are added as the challenge goes (Days 29+ to come).
// ─────────────────────────────────────────────────────────────

type Topic = "Nutrition" | "Training" | "Mindset";

interface Episode {
  key: string;
  youtubeId: string;
  title: string;
  show: string;
  length: string;
  topic: Topic;
  goal: string;
  doneWhen: string;
  safety?: string;
}

const LABS_NOTE = "Education, not medical advice. Discuss your own blood results with a doctor.";
const SUPP_NOTE = "Supplements can interact with medicines. Check with a doctor or pharmacist before starting or changing one.";

const EPISODES: Episode[] = [
  // ── Week 1 ──
  { key: "clearHabits", youtubeId: "zChiVdbSp5M", title: "The Silent Cost of Bad Habits | James Clear", show: "The Knowledge Project", length: "2:13:27", topic: "Mindset",
    goal: "Start the 90 days with the habit engine: why small, repeated actions decide outcomes, and how to make the right action the easy one.",
    doneWhen: "You can name one bad habit you'll make harder and one good habit you'll make easier this week." },
  { key: "phillipsProtein", youtubeId: "ylMI6rleLCE", title: "Are you eating enough protein? | Prof. Stuart Phillips & Dr. Federica Amati", show: "ZOE Science & Nutrition", length: "1:12:35", topic: "Nutrition",
    goal: "How much protein you actually need, how it keeps muscle as you age, and where the high-protein hype goes too far.",
    doneWhen: "You can explain a sensible daily protein range for a lifter and why spreading it over meals helps." },
  { key: "sigma614", youtubeId: "5mduhSIfufM", title: "#614: The Human Skills of Nutrition Coaching – Krista Scott-Dixon, PhD", show: "Sigma Nutrition Radio", length: "56:30", topic: "Nutrition",
    goal: "The coaching side of nutrition: listening, behaviour change and helping a client stick to a plan, the skills your CPT work needs.",
    doneWhen: "You can describe two coaching skills you'd use with a client who keeps falling off their diet." },
  { key: "sigma613", youtubeId: "DmZKYZqsB7M", title: "#613: Supplement Safety & Medication Interactions – Giulia Guerrini, MPharm", show: "Sigma Nutrition Radio", length: "57:18", topic: "Nutrition",
    goal: "How supplements can interact with medicines and each other, and how to check a supplement stack safely.",
    doneWhen: "You can list your own supplements and say which interactions you'd ask a pharmacist about.", safety: SUPP_NOTE },
  { key: "bmLabs", youtubeId: "8vdSNsKNjtU", title: "Why healthy lifters get abnormal lab results | Out of Range Ep. 1", show: "Barbell Medicine", length: "1:38:54", topic: "Nutrition",
    goal: "Why training, creatine and high protein can push some blood results out of range, and how to read your baseline blood work in context.",
    doneWhen: "You can name two common lab results that lifting can shift, and what to tell the doctor before your test.", safety: LABS_NOTE },
  { key: "ic72", youtubeId: "gGJ8WbpCAnY", title: "Ep. 72 – Principles of Progression for Hypertrophy", show: "Iron Culture", length: "1:20:00", topic: "Training",
    goal: "How to progress load, reps and sets over time for muscle growth, without breaking form.",
    doneWhen: "You can explain how you'll progress your main lifts this month, and when to hold the weight instead." },
  { key: "bmProgram", youtubeId: "lYAfC1rvjmA", title: "How-To Program Your Training", show: "Barbell Medicine", length: "1:21:55", topic: "Training",
    goal: "The building blocks of a training programme: volume, intensity, frequency, and how to adjust them week to week.",
    doneWhen: "You can check your Tue / Thu / Sat plan against the episode and say what you'd adjust." },
  // ── Week 2 ──
  { key: "holiday", youtubeId: "IAMdQLyoK70", title: "Profound Lessons From Stoic Philosophy – Ryan Holiday", show: "Modern Wisdom", length: "1:37:48", topic: "Mindset",
    goal: "Stoic tools for staying calm under provocation: what's in your control, and responding instead of reacting.",
    doneWhen: "You can name one Stoic idea you'll use the next time you feel anger rising (traffic, work or home)." },
  { key: "ic340", youtubeId: "YZc7mJWXRG8", title: "Ep 340 – Protein: Valuable, But Overvalued", show: "Iron Culture", length: "1:21:12", topic: "Nutrition",
    goal: "A balanced look at protein: where it matters for muscle, and where extra protein stops adding anything.",
    doneWhen: "You can compare this view with Day 2's and say where they agree." },
  { key: "kpPerformance", youtubeId: "JOh-9iaPcGU", title: "No.1 Performance Psychologist: The Simple Daily Habits That Build Excellence", show: "The Knowledge Project", length: "1:08:17", topic: "Mindset",
    goal: "Daily routines that top performers use to stay consistent when motivation drops.",
    doneWhen: "You can pick one routine from the episode and fit it into your 5 AM start." },
  { key: "zoeSchoenfeld", youtubeId: "maV9BFrqmEg", title: "Resistance training: How to stay strong as you age | Dr. Brad Schoenfeld", show: "ZOE Science & Nutrition", length: "48:49", topic: "Training",
    goal: "What the research says about strength training after 40: how much, how hard, and why it matters for healthy ageing.",
    doneWhen: "You can explain why muscle matters more with age, and the minimum effective dose of training." },
  { key: "sigma628", youtubeId: "qZhWJ0R0y7Q", title: "#628: Can We Translate Controlled Nutrition Studies to the Real World? – Aaron Hengist, PhD", show: "Sigma Nutrition Radio", length: "41:56", topic: "Nutrition",
    goal: "Why results from tightly controlled feeding studies don't always hold in everyday life, a key idea for your Research Lab.",
    doneWhen: "You can explain the difference between efficacy (in a lab) and effectiveness (in real life) with one example." },
  { key: "bmWaist", youtubeId: "rwaNSFDwp4k", title: "Why Your Waist Matters More Than Your Weight — The Science of Visceral Fat", show: "Barbell Medicine", length: "44:35", topic: "Nutrition",
    goal: "Why waist size and visceral fat track health risk better than the scale, which is why the challenge measures the waist.",
    doneWhen: "You can explain why visceral fat matters and how you'll measure your waist the same way each time." },
  { key: "sbs133", youtubeId: "EogW9VAcQlg", title: "Does Lifting Really Improve Mental Health? (Episode 133)", show: "Stronger By Science", length: "2:26:15", topic: "Training",
    goal: "What the evidence says about strength training for anxiety, depression and mood, and how strong that evidence is.",
    doneWhen: "You can say what the research shows on lifting and mood, and how confident we can be." },
  // ── Week 3 ──
  { key: "sigma627", youtubeId: "6-Or_CD9dM8", title: "#627: Can Nutritional Biomarkers Resolve Diet–Disease Associations? – Fumiaki Imamura, PhD", show: "Sigma Nutrition Radio", length: "43:38", topic: "Nutrition",
    goal: "How blood and tissue markers of what people eat can make nutrition studies more reliable than food questionnaires.",
    doneWhen: "You can explain why self-reported diet is weak evidence, and what a biomarker adds." },
  { key: "ic396", youtubeId: "Dpt4oErV9YM", title: "Ep 396 – When Faster Fat Loss Wins", show: "Iron Culture", length: "1:35:14", topic: "Nutrition",
    goal: "When a faster rate of fat loss makes sense, when a slower one is better, and what happens to muscle and strength.",
    doneWhen: "You can say which rate of fat loss fits your 90 days and why." },
  { key: "kpFlow", youtubeId: "w_p-68aRdmc", title: "No.1 Flow Expert: How to Go From Zero Focus to Flow State", show: "The Knowledge Project", length: "1:06:11", topic: "Mindset",
    goal: "How to get into deep focus on purpose, useful for your study block at 5 AM.",
    doneWhen: "You can describe your own focus routine for the morning study block." },
  { key: "bmObesity", youtubeId: "PetDZyHdUTw", title: "Is Obesity a Willpower Problem? The Biology of Weight, Diets, and GLP-1s", show: "Barbell Medicine", length: "1:42:35", topic: "Nutrition",
    goal: "The biology of body weight regulation, why diets are hard to sustain, and where GLP-1 drugs fit.",
    doneWhen: "You can explain to a client why weight loss isn't only willpower, without blaming or excusing." , safety: "GLP-1 drugs are prescription medicines. Decisions about them belong with a doctor." },
  { key: "zoeMuscle", youtubeId: "mOC-6_xj4aw", title: "Losing muscle? Protein isn't enough (do THIS 3x a week instead)", show: "ZOE Science & Nutrition", length: "1:01:01", topic: "Training",
    goal: "Why training, not protein alone, is what keeps muscle as you age.",
    doneWhen: "You can explain why three strength sessions a week beat extra protein for keeping muscle." },
  { key: "sigma626", youtubeId: "1Tv7EFLHc-w", title: "#626: Practical Diet Considerations for Healthy Aging – Prof. Charlyn Black", show: "Sigma Nutrition Radio", length: "36:38", topic: "Nutrition",
    goal: "Practical diet points for staying healthy as you get older: protein, fibre, key nutrients.",
    doneWhen: "You can name two diet points from the episode that already match your meal plan, and one that doesn't." },
  { key: "kpNaval", youtubeId: "mGY2To_HW98", title: "Naval Ravikant on Reading, Making Decisions, Habits, and the Purpose of Life", show: "The Knowledge Project", length: "2:02:19", topic: "Mindset",
    goal: "How to read, think and decide well over the long run, a companion to your daily book.",
    doneWhen: "You can write one idea from Naval that changes how you'll read your book." },
  // ── Week 4 ──
  { key: "ic382", youtubeId: "sKTF9aQyM7c", title: "Ep 382 – The Science of Building Bone (ft. Dr. Lora Giangregorio)", show: "Iron Culture", length: "1:26:24", topic: "Training",
    goal: "How loading builds bone, and what that means for lifting as you age.",
    doneWhen: "You can explain how heavy lifting and impact help bone, and who needs a gentler start." },
  { key: "sigma625", youtubeId: "i2OU5DtCCq0", title: "#625: Does Changing the Microbiome Actually Improve Health? – Prof. Harry Sokol", show: "Sigma Nutrition Radio", length: "46:02", topic: "Nutrition",
    goal: "What we really know about changing the gut microbiome, and where the claims run ahead of the evidence.",
    doneWhen: "You can say which gut-health claims have good evidence and which don't yet." },
  { key: "bmStudy", youtubeId: "WHbJS4gBdQI", title: "The Biggest Resistance-Training Study in 17 Years, Explained", show: "Barbell Medicine", length: "11:12", topic: "Training",
    goal: "A short breakdown of a large new resistance-training study and what it changes in practice.",
    doneWhen: "You can summarise the study's main finding in two sentences and say if it changes your plan." },
  { key: "ic199", youtubeId: "MoQl4fJV34Q", title: "Ep. 199 – Common Misconceptions On Protein (Satiety & High Protein Diets)", show: "Iron Culture", length: "1:17:10", topic: "Nutrition",
    goal: "Protein and fullness: why high-protein diets help some people stay on plan, and the myths around them.",
    doneWhen: "You can explain how protein helps fullness and how that applies to your evening hunger." },
  { key: "jocko", youtubeId: "f9PkpSRX8lU", title: "Discipline Compounds. So Does Weakness – Jocko Willink", show: "Modern Wisdom", length: "10:01", topic: "Mindset",
    goal: "A short one on why small daily choices compound, in both directions.",
    doneWhen: "You can name the one daily choice in your eight that is easiest to let slip, and how you'll protect it." },
  { key: "sigma629", youtubeId: "3D9kPiWnMBw", title: "#629: Can Diet Prevent Cognitive Decline? – Prof. Katherine Tucker", show: "Sigma Nutrition Radio", length: "45:28", topic: "Nutrition",
    goal: "What the evidence says about diet and brain ageing, and how strong it is.",
    doneWhen: "You can say which diet patterns are linked with better brain ageing, and why that's association, not proof." },
  { key: "sbsCreatine", youtubeId: "qWnCPONcyLM", title: "Creatine, Genetics, and Dr. Peter Fitschen (Episode 1)", show: "Stronger By Science", length: "2:04:47", topic: "Training",
    goal: "The research on creatine for strength and muscle, now that it's part of your supplements.",
    doneWhen: "You can explain what creatine does, the usual evidence-based dose, and common myths.", safety: SUPP_NOTE },
];

const PHASE_COLOR = ["#0d9488", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#10b981", "#0ea5e9"];

// ── Days: each episode is cut into ~40-minute parts at chapter breaks, and
// the parts are packed into days of ~37–47 minutes (schedule.ts). A day
// that finishes an episode early starts the next one, so no day runs short.

const fmt = (sec: number) => {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`;
};
const toSec = (t: string) => t.split(":").reduce((a, b) => a * 60 + Number(b), 0);

/** Every cut point per episode → its parts, in order, for a set of day plans. */
export function partsFrom(plans: [number, number, number][][][]): [number, number][][] {
  return EPISODES.map((_, ei) => {
    const cuts = new Set<number>();
    for (const plan of plans) for (const day of plan) for (const [e, a, b] of day) if (e === ei) { cuts.add(a); cuts.add(b); }
    const sorted = [...cuts].sort((x, y) => x - y);
    return sorted.slice(0, -1).map((a, k) => [a, sorted[k + 1]] as [number, number]);
  });
}
/** Current parts (Podcast Lab + Mindset never share an episode). */
const PARTS = partsFrom([PODCAST_DAYS, MINDSET_DAYS]);
/** The parts before 18 Dec 2026, for moving saved progress (src/lib/podcast-split.ts). */
export const OLD_PARTS = partsFrom([OLD_PODCAST_DAYS]);

const chaptersOf = (e: Episode) => PODCAST_CHAPTERS[e.youtubeId]?.chapters ?? [];

/** Title for a part: the chapter it starts in, or its time range for episodes without chapters. */
function partTitle(e: Episode, a: number, b: number): string {
  const ch = chaptersOf(e).filter(([t]) => toSec(t) <= a + 5);
  const here = ch[ch.length - 1];
  return here && (a === 0 || toSec(here[0]) >= a - 5 || chaptersOf(e).length) ? here[1] : `${fmt(a)} – ${fmt(b)}`;
}

export const PODCAST_VIDEOS: Record<string, VideoDef> = Object.fromEntries(
  EPISODES.map((e, ei) => [
    e.key,
    {
      youtubeId: e.youtubeId,
      title: e.title,
      author: e.show,
      length: PODCAST_CHAPTERS[e.youtubeId]?.length ?? e.length,
      chapters: chaptersOf(e),
      parts: PARTS[ei].map(([a, b]) => ({ title: partTitle(e, a, b), start: fmt(a), end: fmt(b) })),
    },
  ]),
);

const slugify = (s: string) =>
  s.toLowerCase().replace(/[’'"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 44).replace(/-$/, "");

const shortTitle = (e: Episode) =>
  e.title.replace(/^#\d+:\s*/, "").replace(/^Ep\.? ?\d+\s*[–-]\s*/i, "").split(/ [|–—] /)[0];

const partLabel = (ei: number, n: number) => (PARTS[ei].length > 1 ? ` (part ${n} of ${PARTS[ei].length})` : "");

/** Podcast Lab day 1 is Fri 18 Dec 2026 (the day mindset moved out). */
const PODCAST_DAY1 = new Date(Date.UTC(2026, 11, 18));
const dayLabel = (n: number) =>
  new Date(PODCAST_DAY1.getTime() + (n - 1) * 86400000).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

/**
 * Turns a plan into lesson modules. `prefix` names the steps (`pd3-p2` = episode 3, part 2);
 * dated plans show a date and open one day at a time; undated ones (Mindset) are open to dip into.
 */
function buildModules(plan: [number, number, number][][], o: { prefix: string; unit: "Day" | "Session"; dated: boolean }): TrackModule[] {
  return plan.map((pieces, di) => {
    const day = di + 1;
    // The piece that takes most of the day decides the title and topic.
    const main = pieces.reduce((m, p) => (p[2] - p[1] > m[2] - m[1] ? p : m), pieces[0]);
    const e = EPISODES[main[0]];
    const partNo = (ei: number, a: number) => PARTS[ei].findIndex(([x]) => x === a) + 1;
    const mainPart = partNo(main[0], main[1]);
    const minutes = Math.round(pieces.reduce((n, p) => n + p[2] - p[1], 0) / 60);
    const others = pieces.filter((p) => p !== main).map((p) => EPISODES[p[0]]);
    const isFirstOfEp = (p: [number, number, number]) => p[1] === 0;
    const endsEp = (p: [number, number, number]) => partNo(p[0], p[1]) === PARTS[p[0]].length;

    const resources = pieces.flatMap((p) => videoPartsOf(PODCAST_VIDEOS, EPISODES[p[0]].key, `${o.prefix}${p[0] + 1}`, [partNo(p[0], p[1])]));
    const finishing = pieces.filter(endsEp).map((p) => EPISODES[p[0]]);
    const starting = pieces.filter(isFirstOfEp).map((p) => EPISODES[p[0]]);

    const goalParts = pieces.map((p) => {
      const ep = EPISODES[p[0]];
      const n = partNo(p[0], p[1]);
      const ch = chaptersOf(ep).filter(([t]) => toSec(t) >= p[1] - 5 && toSec(t) < p[2] - 30).map(([, t]) => t);
      const head = p[1] === 0 ? ep.goal : `${shortTitle(ep)}, continued${partLabel(p[0], n)}.`;
      return ch.length ? `${head} Covers: ${ch.slice(0, 6).join(" · ")}${ch.length > 6 ? " …" : ""}.` : head;
    });

    return {
      id: day,
      slug: `${o.unit.toLowerCase()}-${day}-${slugify(shortTitle(e))}${mainPart > 1 ? `-${mainPart}` : ""}`,
      title: `${o.unit} ${day} · ${shortTitle(e)}${partLabel(main[0], mainPart)}${others.length ? ` + ${shortTitle(others[0])}${main[0] < pieces[pieces.length - 1][0] ? " (start)" : " (end)"}` : ""}`,
      phase: `Week ${Math.ceil(day / 7)}`,
      durationWeeks: [1, 1],
      durationLabel: `${o.dated ? `${dayLabel(day)} · ` : ""}~${minutes} min · ${e.topic} · ${e.show}`,
      goal: goalParts.join("\n\n"),
      resources,
      build: "Write your notes as you go (the notes box beside the video), then 3 takeaways and one thing you'll apply this week.",
      doneWhen: finishing.length
        ? finishing.map((f) => f.doneWhen).join(" ")
        : `You can explain the main idea of today's part of "${shortTitle(e)}" in two sentences.`,
      prerequisites: o.dated && day > 1 ? [day - 1] : [],
      hardware: [...new Set([...starting, ...finishing, e].map((x) => x.safety).filter(Boolean))].join(" ") || undefined,
    };
  });
}

export const podcastModules: TrackModule[] = buildModules(PODCAST_DAYS, { prefix: "pd", unit: "Day", dated: true });
export const mindsetModules: TrackModule[] = buildModules(MINDSET_DAYS, { prefix: "md", unit: "Session", dated: false });

const phasesOf = (mods: TrackModule[], unit: string, dated: boolean): PhaseInfo[] =>
  Array.from({ length: Math.ceil(mods.length / 7) }, (_, w) => {
    const first = w * 7 + 1;
    const last = Math.min(mods.length, first + 6);
    return { phase: `Week ${w + 1}`, color: PHASE_COLOR[w % PHASE_COLOR.length], blurb: `${unit}s ${first}–${last}${dated ? ` · ${dayLabel(first)} – ${dayLabel(last)}` : ""}` };
  });

export const PODCAST_PHASES: PhaseInfo[] = phasesOf(podcastModules, "Day", true);

export const PODCASTS: Track = {
  id: "podcasts",
  title: "Podcast Lab",
  tagline: "One expert podcast a day on nutrition and training.",
  summary:
    "A podcast a day for the MEGA CHALLENGE, from evidence-based shows (Sigma Nutrition, ZOE, Iron Culture, Stronger By Science, Barbell Medicine). Each day is about 40 minutes: long episodes are split at chapter breaks, and a day that finishes an episode early starts the next one. Mindset episodes have their own course, Mindset. Education, not medical advice.",
  weeklyHours: "~40 min/day",
  totalDuration: `${podcastModules.length} days, from Fri 18 Dec`,
  color: "#0d9488",
  basePath: "/podcasts",
  storageKey: "payark-podcasts-progress-v1",
  buildLabel: "Takeaways",
  hardwareLabel: "Safety",
  navLabel: "Podcasts",
  category: "health",
  phases: PODCAST_PHASES,
  modules: podcastModules,
  videos: PODCAST_VIDEOS,
  notes: true,
};

export const MINDSET: Track = {
  id: "mindset",
  title: "Mindset",
  tagline: "Habits, discipline and focus: the mindset podcasts, at your own pace.",
  summary:
    "The mindset episodes from the MEGA CHALLENGE playlist (James Clear, Ryan Holiday, Naval Ravikant, flow and performance psychology, Jocko Willink), moved out of the daily Podcast Lab on 18 Dec 2026. Sessions of about 40 minutes, open in any order, no dates.",
  weeklyHours: "Self-paced",
  totalDuration: `${mindsetModules.length} sessions`,
  color: "#6366f1",
  basePath: "/mindset",
  storageKey: "payark-mindset-progress-v1",
  buildLabel: "Takeaways",
  hardwareLabel: "Note",
  navLabel: "Mindset",
  category: "health",
  phases: phasesOf(mindsetModules, "Session", false),
  modules: mindsetModules,
  videos: PODCAST_VIDEOS,
  notes: true,
};

export function getPodcastModule(slugOrId: string): TrackModule | undefined {
  return findModule(podcastModules, slugOrId);
}
export function getMindsetModule(slugOrId: string): TrackModule | undefined {
  return findModule(mindsetModules, slugOrId);
}

/** Old (before 18 Dec 2026) Podcast Lab day slugs, for moving page-keyed data (Ask Claude, highlights). */
export function oldPodcastSlug(day: number): string {
  const pieces = OLD_PODCAST_DAYS[day - 1];
  const main = pieces.reduce((m, p) => (p[2] - p[1] > m[2] - m[1] ? p : m), pieces[0]);
  const e = EPISODES[main[0]];
  const n = OLD_PARTS[main[0]].findIndex(([x]) => x === main[1]) + 1;
  return `day-${day}-${slugify(shortTitle(e))}${n > 1 ? `-${n}` : ""}`;
}
