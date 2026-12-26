# Gemini two-speaker TTS for Bible podcasts: script chunk ("Mira: …" / "Joel: …" lines) -> WAV. Key in ~/.secrets/gemini.
# Usage: python3 podcast_tts.py <in.txt> <out.wav>
import base64, json, os, sys, urllib.request
key = open(os.path.expanduser("~/.secrets/gemini")).read().strip()
model = os.environ.get("TTS_MODEL", "gemini-3.8-flash-tts")
text = open(sys.argv[1]).read()
prompt = ("Read this as a relaxed, natural two-host podcast, like two friends who love the subject: warm, curious, "
          "real reactions, small laughs where marked, natural pace, no announcer voice. Mira is the knowledgeable host, "
          "Joel the curious co-host. Words in [brackets] are delivery cues, do not read them aloud.\n\n" + text)
lines = [l.split(":", 1) for l in text.splitlines() if ":" in l]
parts_in = [{"text": t.strip(), "speechMetadata": {"speaker": w.strip()}} for w, t in lines]
body = {"contents": [{"parts": parts_in}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"multiSpeakerVoiceConfig": {"speakerVoiceConfigs": [
            {"speaker": "Mira", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": os.environ.get("V_MIRA", "Aoede")}}},
            {"speaker": "Joel", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": os.environ.get("V_JOEL", "Puck")}}}]}}}}
req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                             data=json.dumps(body).encode(), headers={"content-type": "application/json", "x-goog-api-key": key})
try:
    r = json.load(urllib.request.urlopen(req, timeout=300))
except urllib.error.HTTPError as e:
    sys.exit(f"HTTP {e.code}: {e.read()[:400]!r}")
parts = r["candidates"][0]["content"]["parts"]
pcm = b"".join(base64.b64decode(p["inlineData"]["data"]) for p in parts if "inlineData" in p)
open(sys.argv[2], "wb").write(pcm)
print(sys.argv[2], round(len(pcm) / 48000, 1), "s", parts[0].get("inlineData", {}).get("mimeType"))
