"""Turn a Mira/Joel script (M:/J: lines, optional {{notes:a,b|words:x|xrefs:y}} tags) into a Podcast .ts file."""
import json, re, sys
src, out, const, day_id, title, audio, header = sys.argv[1:8]
lines, links = [], []
for raw in open(src):
    raw = raw.strip()
    if not raw: continue
    who = {"M": "Mira", "J": "Joel"}[raw[0]]
    text = raw[2:].strip()
    m = re.search(r"\s*\{\{(.+?)\}\}\s*$", text)
    if m:
        text = text[:m.start()].rstrip()
        link = {"line": len(lines)}
        for part in m.group(1).split("|"):
            k, v = part.split(":", 1)
            link[k] = [x.strip() for x in v.split(";")]
        links.append(link)
    lines.append({"who": who, "text": text})
def js(o): return json.dumps(o, ensure_ascii=False)
s = 'import type { Podcast } from "../podcast";\n\n' + header + "\n\n"
s += f"export const {const}: Podcast = {{\n  dayId: {js(day_id)},\n  title: {js(title)},\n"
s += f'  audio: {{ src: {js(audio)}, seconds: 0, starts: [] }},\n'
s += "  // Line numbers (0-based) where each note, word or cross reference is discussed; shown under the player.\n  links: [\n"
for l in links:
    parts = [f"line: {l['line']}"] + [f"{k}: {js(l[k])}" for k in ("notes", "words", "xrefs") if k in l]
    s += "    { " + ", ".join(parts) + " },\n"
s += "  ],\n  lines: [\n"
for l in lines: s += f"    {{ who: {js(l['who'])}, text: {js(l['text'])} }},\n"
s += "  ],\n};\n"
open(out, "w").write(s)
print(len(lines), "lines,", len(links), "links,", sum(len(l['text'].split()) for l in lines), "words")
