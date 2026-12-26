// ─────────────────────────────────────────────────────────────
// Bible Study podcast episodes (Listen tab). Arun, 26 Dec 2026: every Bible day as a podcast with
// NotebookLM-like quality, opening on a question, not a quiz show. Claude writes the two-host script
// (facts only from that day's study file; verse quotes copied from the WEB text; [cues] not spoken),
// then makes the audio with Gemini two-speaker TTS (scripts/bible/podcast_tts.py) into
// public/audio/bible/<book>-<day>.mp3. Played by components/bible/Podcast.tsx.
// ─────────────────────────────────────────────────────────────

export interface PodcastLine { who: "Mira" | "Joel"; text: string }

export interface Podcast {
  dayId: string;
  title: string;
  audio: { src: string; seconds: number; starts: number[] };
  lines: PodcastLine[];
}
