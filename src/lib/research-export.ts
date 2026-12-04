import { RESEARCH, dayTitle, journalFields, materialForDay, paperForDay } from "@/data/research";
import { dayRecord, isDayComplete, type ResearchProgress } from "./research-progress";

// Your Research Lab journal as a Markdown file (readable anywhere) and the
// raw progress as JSON (to move to another browser with "Import").

export function exportMarkdown(p: ResearchProgress): string {
  const out: string[] = [`# ${RESEARCH.title}: my journal`, "", `Exported ${new Date().toLocaleString()}`, ""];
  for (let day = 1; day <= RESEARCH.totalDays; day++) {
    const r = dayRecord(p, day);
    const hasAny = Object.values(r.journal).some((v) => v?.trim()) || r.chat.length || Object.keys(r.quiz).length;
    if (!hasAny) continue;
    const paper = paperForDay(day);
    out.push(`## Day ${day}: ${dayTitle(day)}`);
    if (paper) out.push(`${paper.firstAuthor} et al., *${paper.journal}* ${paper.year}. PMID ${paper.pmid}. ${paper.freeUrl}`);
    out.push(isDayComplete(p, day) ? "Status: complete" : "Status: in progress", "");
    for (const f of journalFields(day)) {
      const v = r.journal[f.id]?.trim();
      if (v) out.push(`**${f.label}:** ${f.kind === "trust" ? `${v}/5` : v}`, "");
    }
    const m = materialForDay(day);
    const asked = m?.quiz.filter((q) => r.quiz[q.id] !== undefined) ?? [];
    if (asked.length) {
      const right = asked.filter((q) => r.quiz[q.id] === q.answer).length;
      out.push(`**Quiz:** ${right}/${asked.length}`, "");
    }
    if (r.chat.length) {
      out.push("**Discussion with Claude**", "");
      for (const c of r.chat) out.push(`> **${c.role === "user" ? "Me" : "Claude"}:** ${c.content.replace(/\n/g, "\n> ")}`, "");
    }
  }
  return out.join("\n");
}

export function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
