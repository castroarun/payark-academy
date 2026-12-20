// Shared by Ask Claude and page highlights: which My notes entry belongs to a page,
// and how text is written into it.

export type AskCourse = "research" | "bloodwork" | "healthspan" | "podcasts" | "mindset" | "practice" | "bible" | "dojo";

export const COURSE_NAME: Record<AskCourse, string> = {
  research: "Research Lab",
  bloodwork: "Bloodwork",
  healthspan: "Longevity & Healthspan",
  podcasts: "Podcast Lab",
  mindset: "Mindset",
  practice: "INFS CPT Practice",
  bible: "Bible Study",
  dojo: "DojoTV",
};

/** Which course a path belongs to, for Ask Claude and page highlights (null = neither is shown). */
export function askCourseFor(path: string): AskCourse | null {
  const hit = (Object.keys(COURSE_NAME) as AskCourse[]).find((c) => path === `/${c}` || path.startsWith(`/${c}/`));
  return hit ?? null;
}

/**
 * The My notes entry that belongs to this page: the page's own notes box if it has one
 * (it carries data-note-key), otherwise a note just for this page.
 */
export function noteFor(path: string, course: AskCourse) {
  const box = typeof document === "undefined" ? null : document.querySelector<HTMLElement>("[data-note-key]");
  if (box?.dataset.noteKey) return { key: box.dataset.noteKey, course: box.dataset.noteCourse || COURSE_NAME[course] };
  return { key: `ask:${path}`, course: COURSE_NAME[course] };
}

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Plain answer text → simple note HTML: paragraphs, with **bold** kept. */
export function toNoteHtml(text: string, from: "answer" | "highlight" | "page") {
  const paras = text.split(/\n{2,}/).map((p) => `<p>${esc(p.trim()).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>")}</p>`).join("");
  const when = new Date().toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  return from !== "answer" ? `<blockquote>${paras}</blockquote><p><i>${from === "page" ? "From the page" : "From Ask Claude"}, ${when}</i></p>` : `<p><b>Ask Claude (${when}):</b></p>${paras}`;
}

/** Fired to open the Ask Claude panel with some text (detail: the text). */
export const ASK_OPEN_EVENT = "payark-ask-open";
