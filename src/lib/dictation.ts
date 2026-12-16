// ─────────────────────────────────────────────────────────────
// Cleans up dictated speech before it goes into a text box (Arun, 16 Dec:
// "the silences and the filler words to be removed").
// The speech engine already leaves out pauses; this removes filler sounds and
// stutters, turns spoken punctuation into marks, and fixes capitals.
// Used by src/components/voice/VoiceInput.tsx.
// ─────────────────────────────────────────────────────────────

const FILLERS = [
  /\b(?:u+m+|u+h+m*|e+r+m*|a+h+|h+m+|h+u+m{2,}|m+h*m+|e+h+)\b[,.]?/gi, // um, uh, uhm, er, erm, ah, hmm, mm, mhm, eh
  /\byou know\b[,]?/gi,
];

const SPOKEN_PUNCTUATION: [RegExp, string][] = [
  [/\s*\b(?:full stop|period)\b/gi, "."],
  [/\s*\bcomma\b/gi, ","],
  [/\s*\bquestion mark\b/gi, "?"],
  [/\s*\bexclamation (?:mark|point)\b/gi, "!"],
  [/\s*\bcolon\b/gi, ":"],
  [/\s*\b(?:new line|next line)\b\s*/gi, "\n"],
  [/\s*\bnew paragraph\b\s*/gi, "\n\n"],
];

/** Tidy one finished chunk of speech. `before` is the text just before the cursor (for spacing and capitals). */
export function tidyDictation(raw: string, before = ""): string {
  let t = ` ${raw} `;
  for (const re of FILLERS) t = t.replace(re, " ");
  // Stutters: "the the", "I I I" → one copy.
  t = t.replace(/\b(\w+)(?:\s+\1\b)+/gi, "$1");
  for (const [re, mark] of SPOKEN_PUNCTUATION) t = t.replace(re, mark);
  t = t.replace(/[ \t]+/g, " ").replace(/ ([,.?!:])/g, "$1").replace(/([,.?!:])(?=[^\s\d])/g, "$1 ");
  t = t.replace(/^[ ,]+/, "").replace(/[ \t]+$/g, "").replace(/\n /g, "\n");
  if (!t.trim()) return "";

  // Capitals: at the start of the box, after a line break, and after . ? !
  const startsSentence = !before.trim() || /[.?!\n]\s*$/.test(before);
  if (startsSentence) t = t.replace(/^(\s*)([a-z])/, (_, s: string, c: string) => s + c.toUpperCase());
  t = t.replace(/([.?!]\s+|\n)([a-z])/g, (_, p: string, c: string) => p + c.toUpperCase());
  t = t.replace(/\bi\b/g, "I").replace(/\bi'(m|ve|ll|d)\b/g, "I'$1");

  // A space between the old text and the new, unless one is a line break.
  const needsSpace = before.length > 0 && !/\s$/.test(before) && !/^[\n,.?!:]/.test(t);
  return (needsSpace ? " " : "") + t;
}
