"""Quiz check for every module (Arun, 27 Dec 2026: "options should be convincing… close enough that I have to think").
Flags (1) a right answer that's clearly the longest or shortest, (2) wrong options with giveaway words
(always, never, at all, ignore, proves, nothing, completely…). A flag is a prompt to look, not an automatic fail.
Usage: python3 scripts/quizcheck.py [files…]   (default: research days, bible, shorts, practice)"""
import glob, re, sys
GIVE = re.compile(r"\b(always|never|at all|ignore[sd]?|proves?|proven|nothing|completely|guarantee[sd]?|forever|exactly|every single|can't be trusted|waste)\b", re.I)
files = sys.argv[1:] or sorted(glob.glob("src/data/research/days/day*.ts") + glob.glob("src/data/bible/**/day*.ts", recursive=True) + glob.glob("src/data/shorts/*.ts") + ["src/data/practice/cpt.ts"])
n = flags = 0
def check(where, opts, ans):
    global n, flags
    n += 1
    L = [len(o) for o in opts]; out = []
    s = sorted(L)
    if L[ans] == s[-1] and L.count(s[-1]) == 1 and s[-1] - s[-2] > 8: out.append("right answer longest")
    if L[ans] == s[0] and L.count(s[0]) == 1 and s[1] - s[0] > 12: out.append("right answer shortest")
    for i, o in enumerate(opts):
        if i != ans and GIVE.search(o): out.append(f"giveaway in {i}: {o[:70]}")
    if out: flags += 1; print(where, "|", "; ".join(out))
for f in files:
    s = open(f).read()
    for m in re.finditer(r'(?:id: "([^"]+)",\s*)?q: "((?:[^"\\]|\\.)*)",\s*options: \[(.*?)\],\s*answer: (\d)', s, re.S):
        opts = re.findall(r'text: "((?:[^"\\]|\\.)*)"', m.group(3))
        if len(opts) >= 2: check(f"{f}:{m.group(1) or m.group(2)[:40]}", opts, int(m.group(4)))
    for m in re.finditer(r'"q": "((?:[^"\\]|\\.)*)",\s*"o": \[(.*?)\],\s*"a": (\d)', s, re.S):
        check(f"{f}:{m.group(1)[:50]}", re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(2)), int(m.group(3)))
print(f"{n} questions, {flags} flagged")
