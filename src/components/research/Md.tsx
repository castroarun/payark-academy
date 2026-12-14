import { Fragment, type ReactNode } from "react";

// Tiny renderer for the light markdown used in Research Lab material and
// chat replies: paragraphs, "- " bullets, "1. " numbered lists, **bold**,
// *italic*, `code` and [links](https://…). Nothing else, no HTML.

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\(((?:https?:\/\/|\/)[^)\s]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    const k = `${keyBase}-${i++}`;
    if (t.startsWith("**")) out.push(<b key={k}>{t.slice(2, -2)}</b>);
    else if (t.startsWith("`")) out.push(<code key={k}>{t.slice(1, -1)}</code>);
    else if (t.startsWith("[")) {
      const label = t.slice(1, t.indexOf("]("));
      out.push(m[2].startsWith("/") ? <a key={k} href={m[2]}>{label}</a> : <a key={k} href={m[2]} target="_blank" rel="noreferrer">{label}</a>);
    } else out.push(<i key={k}>{t.slice(1, -1)}</i>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Run = { kind: "p" | "ul" | "ol"; lines: string[] };

/** Split a block into runs of plain lines, bullet lines and numbered lines. */
function runs(lines: string[]): Run[] {
  const out: Run[] = [];
  for (const l of lines) {
    const kind = /^\s*[-•]\s+/.test(l) ? "ul" : /^\s*\d+[.)]\s+/.test(l) ? "ol" : "p";
    const last = out[out.length - 1];
    if (last && last.kind === kind) last.lines.push(l);
    else out.push({ kind, lines: [l] });
  }
  return out;
}

export default function Md({ text }: { text: string }) {
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/);
  return (
    <div className="rl-md">
      {blocks.flatMap((block, bi) =>
        runs(block.split("\n").filter((l) => l.trim())).map((r, ri) => {
          const key = `${bi}-${ri}`;
          if (r.kind === "ul") return <ul key={key}>{r.lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*[-•]\s+/, ""), `${key}-${li}`)}</li>)}</ul>;
          if (r.kind === "ol") return <ol key={key}>{r.lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*\d+[.)]\s+/, ""), `${key}-${li}`)}</li>)}</ol>;
          if (r.lines.length === 1 && /^#{1,4}\s/.test(r.lines[0])) return <p key={key}><b>{inline(r.lines[0].replace(/^#+\s/, ""), key)}</b></p>;
          return (
            <p key={key}>
              {r.lines.map((l, li) => <Fragment key={li}>{li > 0 && <br />}{inline(l, `${key}-${li}`)}</Fragment>)}
            </p>
          );
        }),
      )}
    </div>
  );
}
