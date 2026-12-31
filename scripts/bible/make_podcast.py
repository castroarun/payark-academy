"""Make a Bible podcast MP3 from a script file and write its length and line times back into that file.
Usage: python3 scripts/bible/make_podcast.py <script .ts> <out .mp3>
Needs ffmpeg and podcast_tts.py (Gemini key in ~/.secrets/gemini). The .ts must contain
`audio: { src: "...", seconds: 0, starts: [] }` (or earlier values, which get replaced)."""
import json, os, re, subprocess, sys, tempfile, time, wave
here = os.path.dirname(os.path.abspath(__file__))
ts, out = sys.argv[1], sys.argv[2]
s = open(ts).read()
lines = [(w, json.loads('"' + t + '"')) for w, t in re.findall(r'\{ who: "(Mira|Joel)", text: "((?:[^"\\]|\\.)*)" \}', s)]
chunks, cur, n = [], [], 0
for w, t in lines:
    cur.append(f"{w}: {t}"); n += len(t)
    if n > int(os.environ.get("CHUNK", "1400")): chunks.append(cur); cur, n = [], 0
if cur: chunks.append(cur)
tmp = tempfile.mkdtemp()
gap = 0.35; starts = []; t0 = 0.0; parts = []
for i, c in enumerate(chunks):
    txt, wav = f"{tmp}/c{i:02d}.txt", f"{tmp}/c{i:02d}.wav"
    open(txt, "w").write("\n".join(c))
    for attempt in range(3):
        r = subprocess.run([sys.executable, os.path.join(here, "podcast_tts.py"), txt, wav], capture_output=True, text=True)
        if r.returncode == 0: break
        err = (r.stderr or r.stdout)
        if "per day" in err or "PerDay" in err: sys.exit(f"part {i}: daily free limit reached for this model")
        print("retry", i, err[-120:].strip()); time.sleep(65)  # free tier: requests per minute
    else: sys.exit(f"part {i} failed")
    w = wave.open(wav); d = w.getnframes() / w.getframerate()
    wc = [max(1, len(re.sub(r"\[[^\]]*\]", "", l.split(":", 1)[1]).split())) for l in c]
    acc = 0
    for k in wc: starts.append(round(t0 + d * acc / sum(wc), 2)); acc += k
    t0 += d + gap; parts.append(wav); print(f"part {i}: {d:.1f}s", flush=True); time.sleep(12)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(gap), f"{tmp}/gap.wav"], check=True)
open(f"{tmp}/list.txt", "w").write("".join(f"file '{p}'\nfile '{tmp}/gap.wav'\n" for p in parts))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{tmp}/list.txt", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "24000", "-ac", "1", "-b:a", "64k", out], check=True)
secs = round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], capture_output=True, text=True).stdout))
s = re.sub(r"seconds: [\d.]+, starts: \[[^\]]*\]", f"seconds: {secs}, starts: {json.dumps(starts)}", s, count=1)
open(ts, "w").write(s)
print(f"{out}: {secs}s, {len(lines)} lines")

# Start times above are estimated inside each request; measure them from the audio instead (Arun, 31 Dec 2026:
# the caption didn't match the voice). Needs faster-whisper; skipped with a note if it isn't installed.
try:
    subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), "align_starts.py"), ts, out], check=True)
except Exception as e:  # noqa: BLE001
    print("align_starts skipped:", e)
