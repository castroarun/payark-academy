# PayArk Academy: context for every Claude session

Read this first, then `TODO.md` (the detailed, dated log of what each course has, what was checked and
what is still open). Keep both up to date when you change something: a decision or a finished piece of
work goes into `TODO.md` under its course, and anything that changes the big picture goes here.

## Who it's for

Arun Castro (@arun_castro), Chennai, India (IST, UTC+05:30). PayArk Academy is his private learning app.
It started as a payments-architecture course and is now mostly his health, fitness and coaching study,
built around his **MEGA CHALLENGE**: 90 days, Day 1 = Tue 15 Dec 2026, Day 45 = Thu 28 Jan 2027,
Day 90 = Sun 14 Mar 2027. Under "01 Up at 5 AM" his plan says he will, every morning:

- study and prep for the INFS CPT certificate and the Advanced Nutrition course → **Practice** (`/practice`)
- listen to one podcast a day (nutrition and training) → **Podcast Lab** (`/podcasts`); mindset episodes moved to their
  own self-paced course **Mindset** (`/mindset`) on 18 Dec 2026 (his choice)
- study one health research paper a day for 90 days → **Research Lab** (`/research`)
- learn complete blood work, case by case → **Bloodwork** (`/bloodwork`, replacing the Blood Panel Case
  Trainer artifact https://claude.ai/artifact/KuBvR78JPUXADfjEW2UN8i)
- later: human anatomy & physiology (not built yet; podcasts and resources to be curated)

The challenge itself (plan PDF, posters, daily Excel tracker, launch video) lives in his claude.ai project
"90 days Mega Challenge", not in this repo.

## Courses in the app

| Course | Route | Data | Progress (localStorage) |
|---|---|---|---|
| Payments (PAKF…PAKA, 44 modules; only M01 written) | `/curriculum`, `/module/[id]` | `src/data/curriculum.ts`, `src/content/` | Supabase-ready, preview mode |
| Build an LLM from Scratch | `/llm` | `src/data/llm/` | `payark-llm-progress-v1` |
| Longevity & Healthspan | `/healthspan` | `src/data/healthspan/` | `payark-healthspan-progress-v1` |
| Podcast Lab | `/podcasts` | `src/data/podcasts/` | `payark-podcasts-progress-v1` |
| Mindset (podcasts, self-paced) | `/mindset` | `src/data/podcasts/` (MINDSET) | `payark-mindset-progress-v1` |
| Research Lab | `/research` | `src/data/research/` | `payark-research-v1` |
| Bloodwork: read your lab report | `/bloodwork` | `src/data/bloodwork/` | `payark-bloodwork-v1` |
| Practice: INFS CPT exam coach | `/practice` | `src/data/practice/` | `payark-practice-cpt-v1` |
| Bible Study (Theology section) | `/bible`, `/theology` | `src/data/bible/` | `payark-bible-v1` |
| **Bytes** (was Nuggets; short swipe feed) | `/bytes` (`/nuggets` redirects) | `src/data/shorts/` | `payark-nuggets-v1` (kept) |
| **DojoTV** (his own YouTube) | `/dojo`, `/dojo/watch/[id]`, `/dojo/history` | `src/data/dojo/`, APIs `/api/dojo/feed`, `/api/dojo/lookup` | `payark-dojo-v1` (+ `payark-dojo-layout`) |
| **Posters** (library, revision, make with Claude) | `/posters`, `/posters/[id]`, `/posters/revise`, `/posters/make` | `src/data/posters/`, APIs `/api/posters/*` → PayArk store on Contabo | server (store) + caches `payark-posters-cache-v1`, `payark-posters-links-v1` |
| My notes (all courses) | `/notes` | `src/lib/notes.ts` | `payark-notes-v1` |

Categories (dashboard tabs): `src/data/categories.ts`. Health courses sit under "Health & nutrition";
`/health` lists them.

### Research Lab, in Arun's words (agreed brief)

1. Goal: learn to read, judge and use health research, one paper a day for 90 days.
2. Day 1 is a foundations lesson: parts of a paper, reading in three passes, PICO, every study design
   (systematic review, meta-analysis, RCT, cohort…), a 10-question "strong or weak?" scorecard, bias and
   the key statistics.
3. Days 2–30 reviews (meta-analyses, systematic reviews) → Days 31–60 randomised trials (often the ones
   those reviews pooled) → Days 61–85 real-world cohort/observational studies and their traps
   (confounding, healthy-user bias) → Days 86–90 capstone: he picks five papers and appraises them alone.
4. Topics: strength training, nutrition, supplements and multivitamins, blood markers, heart health,
   sleep, longevity, pregnancy, postpartum, menopause, children and teens, and conditions (knee pain,
   back pain, cancer).
5. List: 100 papers (84 scheduled + 16 spares), each checked on PubMed as genuine, not retracted, free to
   read. Review copy in his Sheet https://claude.ai/artifact/9cWE4Z4fZvEiuoXM2KChZv (Keep / Swap).
   `src/data/research/papers.ts` is generated from it: regenerate, don't hand-edit.
6. Each day: short brief → read in three timed passes → journal (PICO, results, red flags, trust 1–5) →
   compare with the worked appraisal → short quiz → discuss with Claude in the app.
7. The next day opens when the current one is finished. A field guide stays open as reference.
8. Status: material written for Days 1–12 (Day 4 on 18 Dec, after Arun hit an empty Compare tab); later days are
   written in batches, always ahead of the day he's on. Quiz rule: the right option must not stand out (similar
   length and tone; wrong options are real misconceptions); check lengths before publishing.
   His open action item: review the 100-paper list and finalise it.
9. **Paper + study (27 Dec, Arun's design):** the Read tab shows the paper itself on the left, word for word from PMC
   (`scripts/research/build_papertext.py PMCxxxxx` → `src/data/research/papertext/`, regenerate, don't hand-edit), and beside
   each block the study (`src/data/research/study/dayNN.ts`, `components/research/PaperStudy.tsx`): a tag, bullets with key
   words in bold, and a tree / funnel / scale / table wherever numbers have a shape. Trees show SMD, 95% CI, trials, P and
   certainty in every box. Paragraphs that only repeat are left out whole (listed in `repeats`); with CC BY-NC-ND papers
   never trim inside a paragraph. Contradictions inside a paper are pointed out, not smoothed over. Days 6 and 7 done (31 Dec); do Days 8–12 next, he's reading them now. Trees with risk ratios use `nullAt: "1"`.
   Each study card has "Ask Claude about this block" (`BlockChat.tsx`, `/api/research/chat` with a `block` focus); every question and answer is kept per day and block in `payark-research-blockchat-v1`.

### Bible Study (Theology), in Arun's words (19 Dec 2026)

- New section "Theology" (`/theology`, dashboard and top nav), starting with Bible Study (`/bible/<book>/<day>`).
- Two chapters a day, "a study, not a read": cross references, what the author is saying, the setting, anything
  interesting; fun to learn; videos where they help. Quizzes with no easy options (same balance rule and
  `quizcheck.py` check as Research Lab). Can open with a quiz: each day starts with a short unscored warm-up.
- Tabs: Warm-up → Read (WEB text; desktop two columns, one row per verse: study notes, key words and cross references beside their verse, tap for a pop-out with the passage before/after; phone: under the verse as tags. Each word/xref has `at` "c:v") → Study → Words & links → Watch → Quiz → Reflect.
  All days open (he jumps to where he is in his own reading). Notes key `bible:<book>/<day>`; Ask Claude has a
  Bible-specific prompt (gives main views fairly where traditions disagree).
- Text: World English Bible (public domain) from github.com/TehShrike/world-english-bible; cross-reference
  texts (and ±2 verses of context, XREF_CONTEXT) are generated by `scripts/bible/build_xrefs.py` into `src/data/bible/xrefs.ts` (regenerate, don't hand-edit).
- Started with Ecclesiastes: 12 chapters = 6 days, all written (20 Dec 2026). **Acts** added 22 Dec (28 chapters = 14 days, listed first): Days 1–2 (Acts 1–4) written; Days 3–14 to come. Text built by `scripts/bible/build_text.py` (checks all verses are present).
- **Listen** (26 Dec): a day can have a two-host podcast (Mira and Joel), NotebookLM-style: opens on a puzzle question, questions stay in the conversation (no quiz-show mechanics: Arun rejected v1 with phone voices and "options A–D"). Script `src/data/bible/<book>/dayNN-podcast.ts` (type in `podcast.ts`, registered in `PODCASTS` in index.ts); audio made with Gemini two-speaker TTS (`scripts/bible/podcast_tts.py`, model gemini-3.8-flash-tts, voices Sulafat (Mira) / Charon (Joel) from 29 Dec 2026 (his pick; earlier episodes Aoede/Puck), key in `~/.secrets/gemini` of the session, ~1,400-character parts joined with ffmpeg, loudnorm, 64k MP3) into `public/audio/bible/<book>-<day>.mp3`; player `components/bible/Podcast.tsx`. First episode: Acts Day 2 (10:23).
- **Daily devotions** (26 Dec, `/bible/devotions`, `/bible/devotions/<YYYY-MM-DD>`): Arun follows a one-year devotions calendar that goes by sections (e.g. "Genesis 1:1–2, Job 12:7–10"). One episode per day covers all that day's passages together, with setting first if needed. Data `src/data/bible/devotions/<date>.ts` (registered in `devotions.ts`); passage text `passages.ts` generated by `scripts/bible/build_passages.py` (regenerate after adding a day); audio by `scripts/bible/make_podcast.py <ts> <mp3>` (writes seconds and line times back into the .ts, then measures the line times from the audio with `align_starts.py` so captions match the voice). The player has a light animation (two hosts, the speaker glows, caption), CSS only so it still plays with the screen off. Gemini free tier = **10 requests a day per model** (an episode is ~5–7); 26 Dec episodes were made on gemini-3.1-flash-tts-preview (older format: one prompt, raw PCM) after 3.8's daily limit ran out. Free tier ends 31 Dec 2026. Episode length follows the content (Arun 29 Dec): judge each day by how much there is to discuss, not minutes per chapter and not padded to 20 min; dense passages can run 20–30, never over 45. Genesis 1–3 was cut from 21 min to ~14. (27 Dec: 7 min for Acts 2:41–47 was "way too short"; long chunks: `CHUNK=3600`, check the first words: a cue like [curious] can be spoken).
- **Bible in a Year** (27 Dec, Arun chose The Bible Recap's order after comparing it with Fr. Mike, Daily Audio Bible, M'Cheyne/Carson and BibleProject): separate module at `/bible/year`, `/bible/year/<day>` (Theology page links it). Reading order only from the Recap's chronological plan (check each day on its YouVersion plan, 42399); study and Mira-and-Joel episode are ours. Data `src/data/bible/year/` (`index.ts` YEAR_DAYS, `dayNNN.ts` BibleStudy, `dayNNN-podcast.ts`); text of any book used must be in TEXT in `src/data/bible/index.ts` (built with build_text.py). Day page = `BibleDay` with a `plan` context (`YearDayView`), Listen tab first. No Read or Words & links tabs (Arun 29 Dec): under the player, `ListenNotes` shows only the verse notes, words and cross references the hosts are discussing (`links` in the podcast file: line → notes/words/xrefs; current one highlighted, tap to play from there), full transcript folded; notes not discussed in a closed "Other notes" box. Progress key `year/<day>`. Day 1 (Genesis 1–3) written 27 Dec for his review.
- Faith stays coded only in his PUBLIC content (THE LONG WAY); this private app can name it plainly.

### Bytes (named Nuggets until 20 Dec), in Arun's words (19 Dec 2026)

- His idea: YouTube-Shorts-style 30–60 s pieces from his own topics, to replace idle scrolling. Name chosen by him:
  **Nuggets** ("Atoms" was taken by James Clear's own app). Phone first, works on desktop.
- Two kinds: **made** (animated scenes + the phone's own voice via speechSynthesis; numbers only from checked course
  material, each with its source) and **clips** (one minute of a course video via the YouTube player, start/end; nothing
  downloaded). Clips currently start at chapter breaks (no transcripts here); refine with transcripts later.
- Mixed by topic, never two from the same paper or video back to back; sets of 12 then a stop card ("6 more").
  Save (★), "Again" (comes back after 1, 3, 7 days until "Got it"), send to My notes (`nuggets:saved`), quick check
  questions (same no-easy-options rule).
- **New list + update agent (19 Dec):** a claude.ai scheduled task ("Nuggets: new research & updates", Tue and Fri
  nights IST) adds new papers, guideline changes and new episodes from his shows to `src/data/shorts/updates.ts`
  (`fresh` field) and pushes; the app shows a YouTube-style bell count and a "New" list. Agent rules are in that file.
- Agreed next: a "Listen" mode for Podcast Lab and Mindset using each show's
  official podcast audio (plays with the screen off; YouTube embeds can't). Natural recorded voice would need a TTS
  service (his choice later). He'd like nuggets to take a mild lead from his own notes (quotes, "fact check" items);
  his notes are browser-only, so that needs an in-app step.

### DojoTV (YouTube on his topics) and Bytes, in Arun's words (20 Dec 2026)

- **DojoTV** (named Dojo 20 Dec, renamed DojoTV the same day; display only, route stays `/dojo`): his own YouTube without the feed. Only channels he follows (starting with the
  Podcast Lab and Mindset channels) and videos he adds; new uploads go to an inbox with a bell count. No daily limit
  ("a proxy for YouTube: I browse when I want"). **Built 20 Dec** (`src/components/dojo/`); mockups on the canvas
  https://claude.ai/artifact/LeVnZezzBGwpthgvZu9oAi (row A = first look, row B = the chosen YouTube-like look, History
  screen 3 is the reference; B7 = add video / add channel dialog; logo boards).
- Player: notes left, video centre, Ask Claude right (an **open** chat, not tied to the page), drag to resize, collapse
  either panel, full screen. Toolbar: Save moment · Revisit later · Fact-check; status In progress / Done / Enough / Later.
  Chapters on the progress bar and as a list; Up next. History with Unfinished / Later / Done / Enough / Saved moments /
  Fact-checks, icon buttons (done, enough, remove) and a ⋮ menu.
- Add any video: Share target on the phone, a bookmarklet on the laptop, paste a link (start time kept, topic, follow
  the channel, a note). Add a channel: search, follow, topics, "bring in" rule, notify, back catalogue.
- Saved and "Revisit" moments become one-minute **Bytes** (`src/data/shorts/dojo.ts`, topic "dojo", 10 s before to 50 s after).
- How it works: feeds = public channel RSS (no key; Shorts left out by their /shorts/ link); video details = oEmbed; an @handle
  is resolved by reading the channel page (YouTube may block that from servers: then a /channel/UC… link works). No durations
  until the player loads; chapters only when the description lists timestamps. Ask Claude course "dojo" = open chat.
  Share target in `src/app/manifest.ts` (needs Add to Home screen); "Send to DojoTV" bookmarklet on DojoTV home.
- **Recommended shelf**: scheduled task "Dojo: video recommendations" (Mon and Thu 22:17 IST, trig_01PWjgum4ahoiX4HnAd2mk9o)
  adds 3–5 verified videos from channels he doesn't follow to `src/data/dojo/recommended.ts` (rules in that file).
- **Bytes** = the new name for Nuggets (chosen and done 20 Dec). Display-only: page at `/bytes`, `/nuggets` redirects
  (next.config.ts), storage key `payark-nuggets-v1`, code folder `components/nuggets` and ids unchanged. Bytes tab icon = the block play button.
- Logos: Dojo = black tile, open brush circle, red play button. Bytes = black tile, play button made of small red blocks.
- Posters (mockups 20 Dec: https://claude.ai/artifact/5QpD8ZyZjAxkbqV37NfpHj):  a well-organised poster library (Claude-made visuals from Ask Claude), searchable,
  Instagram-style swipe for revision, optional free-library music. Claude makes posters as designed graphics, not photo-AI.

### PayArk store on Arun's Contabo server (20 Dec 2026)

- Arun chose his Contabo VPS (13.140.56.99, Ubuntu 24.04, Mumbai) over Google Drive for poster storage, later progress/notes sync.
- Service `payark-store` at https://store.13-140-56-99.sslip.io (Caddy HTTPS), code in `server/payark-store/` (README there).
  Token-only API; images reach the browser through short-lived signed links. App-side env: `PAYARK_STORE_URL`, `PAYARK_STORE_TOKEN`
  (not yet added to Vercel).
- **Posters built 20 Dec** on the store (`src/components/posters/`): library (search over title/tags/words, topics, made by,
  collections, sorts), one poster (versions, edit, download, delete), revision swipe (Again = tomorrow, Got it = 1, 3, 7, 21 days),
  upload (Claude reads the words: `/api/posters/read`), make with Claude (`/api/posters/make` returns poster data, the browser
  draws `PosterArt` and saves it as an image; never invent numbers, unsourced steps say [needs a source]). All `/api/posters/*`
  routes need the chat passcode. Music in revision not built yet (needs a free-licence track list).
- The server also runs his other apps (Compound First on :3000, Classroom on :5055, Quantifyd/Qntfd on :5000): never touch them
  without asking. Quantifyd uses ~94 GB of the disk.
- Claude's access: a Claude-only key (`claude-payark@arun-laptop` in root's authorized_keys), used through his laptop. Promise:
  once Posters works, move Claude to a limited user and remove root access.

### Podcast Lab, key decisions

- Mirrors his private YouTube playlist **"MEGA CHALLENGE · Podcasts"** (same videos, same order).
- Max ~45 minutes a day (his rule, 15 Dec): episodes are cut at YouTube chapter breaks into days of
  ~37–47 min; a short ending is followed by the start of the next episode.
- **Split on 18 Dec 2026** (Arun: "I don't want to go through mindset in the podcast lab"): Podcast Lab =
  nutrition + training, 22 episodes = 36 days, Day 1 = Fri 18 Dec 2026 → Day 36 = Fri 22 Jan 2027.
  Mindset = 6 episodes, 13 undated sessions (Sessions 1–3 = the old Days 1–3, watched). Planner:
  `scripts/podcasts/dp2.py` + `ch.json` → `plan.json` → `PODCAST_DAYS` / `MINDSET_DAYS` in schedule.ts.
  When adding episodes, keep earlier days unchanged. Step ids: `pd<ep>-p<n>` (Podcast Lab), `md<ep>-p<n>` (Mindset).
- The split moved his saved data once per browser (`src/lib/podcast-split.ts`, inline script in the root
  layout; backup in `payark-backup-podcast-split-2026-12-18`). Keep `OLD_PODCAST_DAYS` and that script.
- His claude.ai reminder (Wed 27 Jan 2027, "add Days 49+") is now late: new episodes are needed by ~20 Jan.
  The YouTube playlist order no longer matches the app (mindset is out of the daily run).
- Notes sit beside the video with "pause the video while I write" (resumes 3 s after typing stops); the
  course menu collapses to a rail.

## How to work here

- **Stack:** Next.js 16 (App Router), TypeScript, Tailwind v4, shared look in `src/app/llm/llm.css`.
  Video courses share `src/components/track/Player.tsx`; a course is a `Track` (`src/data/tracks/`).
- **Deploy:** push to `main` → Vercel auto-deploys https://payark-academy.vercel.app (no login, preview
  mode). Bigger features may go on a branch + PR first (Research Lab and Bloodwork did).
- **Before pushing:** `npx tsc --noEmit`, `npx eslint` (one old error in `PracticeApp.tsx` is known),
  `npm run build`, and click through on `npm run dev` at desktop and 390 px. Update `TODO.md`.
- **Progress is browser-only** (localStorage, one key per course). Never rename a storage key or a
  step/module id without a migration (`Track.migrateProgress` exists for video courses), or Arun loses
  his progress and notes. Database (Supabase or Neon) is still undecided; see `TODO.md`.
- **Ask Claude** floats on every Health & Nutrition course page (Research Lab, Bloodwork, Longevity, Podcast Lab, Practice) (`src/components/ask/AskClaude.tsx` →
  `/api/ask`, page text as context, one thread per page in `payark-ask-v1`). Keep it when adding pages.
- **Highlights on the page** (`src/components/ask/PageMarks.tsx`, key `payark-highlights-v1`) ride along with Ask Claude.
- **Tab icons:** each course has its own `icon.svg` in its route folder (`src/app/<course>/icon.svg`; root `src/app/icon.svg`
  replaced the default triangle favicon, kept outside the repo). A new course gets its own icon.
- **Voice typing** works on every text box app-wide (`src/components/voice/VoiceInput.tsx`, clean-up in
  `src/lib/dictation.ts`). Add `data-no-voice` to a box that shouldn't get the mic.
- **Chat routes** (`/api/research/chat`, `/api/bloodwork/chat`, `/api/ask`) need `ANTHROPIC_API_KEY` and
  `RESEARCH_CHAT_PASSCODE` in Vercel (optional `RESEARCH_CHAT_MODEL`); shared helper `src/lib/claude-chat.ts`.
- **YouTube in his browser:** if you open videos in his Chrome (e.g. to edit the playlist), mute and
  pause each one as soon as the page opens. He asked for this.

## Content rules (from Arun)

- **Quiz options, every module (27 Dec 2026):** wrong options must be convincing, close enough that he has to think. Use real
  misreadings, half-truths, the right idea misapplied, the right number from the wrong place; never strawmen, absolutes
  ("always", "never", "at all", "proves", "ignore") or silly answers. Right answer not the longest or shortest. Every option's
  `why` says what's tempting about it and what's wrong. Run `python3 scripts/quizcheck.py` before pushing (flags lengths and
  giveaway words; a flag means look again).

- Never invent stats, studies, numbers or results. Every health claim needs a real, checked source
  (PubMed ID, guideline name and year); say so when something is unsourced.
- Health, lab, drug and supplement content carries a short "check with your doctor" note.
- Write plainly: short sentences, everyday words. He reads on desktop and phone.
- Keep a copy of the original before changing a file he made, and never lose saved progress or notes.
