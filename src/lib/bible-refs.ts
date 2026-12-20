// Finds Bible references with a book name ("John 3:8", "Psalm 139:13", "1 Kings 8:46", "Proverbs 6:10–11")
// in study text, so the verse can be shown right under the note that mentions it (Arun, 20 Dec 2026).
// scripts/bible/build_xrefs.py uses the same pattern to fetch their WEB text into xrefs.ts: keep them in step.

const BOOKS = "Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song of Songs|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation";
const RE = new RegExp(`\\b((?:[123] )?(?:${BOOKS})) (\\d+):(\\d+)(?:\\s?[–-]\\s?(\\d+))?(?![\\d:])`, "g");

/** References in the text, normalised like the keys of XREF_TEXT ("Proverbs 6:10-11"), in order, no repeats. */
export function findRefs(text: string): string[] {
  const out: string[] = [];
  for (const m of text.matchAll(RE)) {
    const key = `${m[1]} ${m[2]}:${m[3]}${m[4] ? `-${m[4]}` : ""}`;
    if (!out.includes(key)) out.push(key);
  }
  return out;
}
