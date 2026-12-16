// Shared by Ask Claude and page highlights: which My notes entry belongs to a page,
// and how text is written into it.

/** The My notes entry that belongs to this page (the same one the page's own notes box uses). */
export function noteFor(path: string, course: "research" | "bloodwork") {
  const day = path.match(/^\/research\/day\/(\d+)/);
  if (day) return { key: `research:${day[1]}`, course: "Research Lab" };
  const lesson = path.match(/^\/bloodwork\/learn\/([^/]+)\/([^/]+)/);
  if (lesson) return { key: `bloodwork:${lesson[1]}/${lesson[2]}`, course: "Bloodwork" };
  return { key: `ask:${path}`, course: course === "research" ? "Research Lab" : "Bloodwork" };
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
