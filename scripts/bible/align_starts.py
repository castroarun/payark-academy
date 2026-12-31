"""Re-time each line of a Mira-and-Joel episode from the audio itself.

make_podcast.py voices several lines per request, so start times inside a request were estimated. This transcribes
the MP3 with word timestamps (faster-whisper) and lines the words up with the script, then writes the measured
`starts` back into the .ts file. Usage: python3 scripts/bible/align_starts.py <episode.ts> <audio.mp3>
"""
import difflib, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

ts, mp3 = sys.argv[1], sys.argv[2]
src = open(ts).read()
lines = [re.sub(r"\[[^\]]*\]", " ", l.encode().decode("unicode_escape")) for l in re.findall(r'text: "((?:[^"\\]|\\.)*)"', src)]
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
script = [(i, norm(w)) for i, l in enumerate(lines) for w in l.split() if norm(w)]

raw = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-ar", "16000", "-ac", "1", "-f", "s16le", "-"], capture_output=True).stdout
audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel("base.en", device="cpu", compute_type="int8").transcribe(audio, word_timestamps=True)
heard = [(w.start, norm(w.word)) for s in segs for w in s.words if norm(w.word)]

# Match script words to heard words; each line starts at its first matched word (minus a small lead).
sm = difflib.SequenceMatcher(None, [w for _, w in script], [w for _, w in heard], autojunk=False)
first = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        i = script[a + k][0]
        if i not in first: first[i] = (a + k, heard[b + k][0])
old = [float(x) for x in re.search(r"starts: \[([^\]]*)\]", src).group(1).split(",")]
starts = []
for i in range(len(lines)):
    if i == 0: starts.append(0.0); continue
    if i in first:
        pos, t = first[i]
        # words of this line before the first match: step back ~0.35 s for each
        lead = pos - next(k for k, (li, _) in enumerate(script) if li == i)
        starts.append(round(max(starts[-1], t - 0.25 - 0.35 * lead), 2))
    else:
        starts.append(round(max(starts[-1], old[i]), 2))
missed = [i for i in range(1, len(lines)) if i not in first]
# A line the transcriber didn't catch (often a one- or two-word reply): place it just before the next line.
for i in missed:
    if i + 1 < len(starts):
        guess = starts[i + 1] - (0.3 + 0.35 * len(lines[i].split()))
        starts[i] = round(min(max(starts[i - 1] + 0.3, guess), starts[i + 1] - 0.2), 2)
moved = sorted(((abs(a - b), i) for i, (a, b) in enumerate(zip(old, starts))), reverse=True)[:5]
src = re.sub(r"starts: \[[^\]]*\]", "starts: [" + ", ".join(str(s) for s in starts) + "]", src, count=1)
open(ts, "w").write(src)
print(f"{len(lines)} lines re-timed; unmatched lines kept old time: {missed}; biggest moves: {[(i, round(d, 1)) for d, i in moved]}")
