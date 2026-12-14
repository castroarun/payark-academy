# TODO — PayArk Academy

Cross-session source of truth for pending work. Last updated: 2026-12-14.

## In progress

### "Podcast Lab" track (built 2026-12-14)
- **Why:** Arun's MEGA CHALLENGE (Day 1 = Tue 15 Dec 2026) has "one podcast a day: nutrition, training,
  mindset" under 01 Up at 5 AM. He asked for the curated list as a course here, like the other tracks.
- **Done:**
  - Data: `src/data/podcasts/curriculum.ts` (28 episodes = Days 1–28, phases Week 1–4; each day is one
    whole episode, no chapters; Takeaways step + self-check; Safety note on the supplement, lab and GLP-1
    episodes; each day unlocks after the previous one). Pages: `/podcasts`, `/podcasts/[slug]`,
    `/podcasts/overview`. Registered in tracks, `use-courses.ts`, `course-summary.ts`, top nav.
  - Mirrors Arun's private YouTube playlist "MEGA CHALLENGE · Podcasts" (same 28 videos, same order).
  - Shows: Sigma Nutrition Radio, ZOE, Iron Culture, Stronger By Science, Barbell Medicine,
    The Knowledge Project, Modern Wisdom. Lengths from YouTube search on 2026-12-14.
  - Checked: tsc, data check (28 unique days/slugs/videos), dev server + screenshots (overview, player,
    dashboard, 390 px no sideways scroll).
- **Next:**
  - [ ] Add Days 29–42 around Day 26 (and every two weeks after), to the playlist and here
  - [ ] Optional: fetch chapters per episode so long ones split into parts

### "Research Lab": a paper a day for 90 days (built 2026-12-04)
- **Why:** Arun wants to learn to read, judge and use research (critical appraisal), one paper a day,
  with a journal, Q&A and a logged chat per paper.
- **Done:**
  - Paper list: 100 papers (84 on Days 2–85, 16 spares), each checked 2026-12-04 against its PubMed
    record (right paper, not retracted, free full text; citations from NIH iCite). Review copy in Arun's
    Sheet "Research Lab: 90-day paper list (review)": https://claude.ai/artifact/9cWE4Z4fZvEiuoXM2KChZv
    Data: `src/data/research/papers.ts` (generated from that list; regenerate, don't hand-edit).
  - Same evening: added heart health (6), women's health (pregnancy, postpartum, menopause), children &
    teens, and conditions (knee OA, low back pain, cancer survivors); 12 swapped in, displaced ones to
    spares, 12 weakest spares dropped, still 100. Day 1 expanded into a full foundations lesson, plus a
    field guide at `/research/guide` (`src/data/research/guide.ts`): designs with strong/weak signs,
    10-question scorecard, bias and statistics glossaries, where to check a paper.
  - Material written for Days 1–3 (`src/data/research/days/`): brief, three-pass reading guide,
    worked appraisal + key numbers, quiz with a reason for every option. Days 2–3 written from the
    PMC full text.
  - Pages: `/research` (today, streak, 90-day map, journal export/import), `/research/day/[day]`
    (Brief · Read with timers · Journal · Compare · Quiz · Discuss), `/research/papers` (the list as a
    sortable, filterable table with your own status/trust/quiz columns). Dashboard card + nav link.
  - A day opens when the one before is complete (journal submitted + quiz, if the day has one).
    Days without written material can still be read, journalled and discussed.
  - Chat: `src/app/api/research/chat/route.ts` streams from the Anthropic API with the paper's PMC full
    text, the brief, the journal and (after submission) the worked appraisal. Gated by a passcode.
    Needs `ANTHROPIC_API_KEY` and `RESEARCH_CHAT_PASSCODE` in Vercel (optional `RESEARCH_CHAT_MODEL`).
  - Progress in localStorage `payark-research-v1` (`src/lib/research-progress.ts`), chat included.
  - Checked: tsc, eslint, dev-server click-through (Day 1 complete → Day 2 opens, Compare unlock,
    quiz, chat error path with a fake key) at desktop and 390px.
- **Next:**
  - [ ] Arun reviews the Sheet (Keep / Swap); lock the list and regenerate `papers.ts`
  - [ ] Write material for Days 4–14, then a batch every ~2 weeks (update the Sheet's status)
  - [ ] Add the env vars in Vercel and try a real chat
  - [ ] Move journal + chat to Supabase once it's set up (cross-device)

### "Practice" section: INFS CPT exam coach (built 2026-11-09)
- **Why:** Arun is preparing for the INFS Certified Personal Trainer exam and wanted scored,
  interactive practice inside PayArk (not in chat), in the app's own look.
- **Done:**
  - Data: `src/data/practice/` (types, `cpt.ts` bank: 255 multiple-choice questions with a reason for
    every option and a memory hook, 30 viva prompts, a fact + primer per topic; registry `index.ts`).
    Written from the course notes in Arun's Claude project ("Infs Course", `cpt-exam/` docs).
  - Pages: `/practice` (all practice sets) and `/practice/[set]` (the coach). Component:
    `src/components/practice/PracticeApp.tsx`; dashboard + `/practice` cards: `PracticeCards.tsx`.
  - Modes: topic rounds (fact → primer → questions, explanations after each answer), Today's set
    (mistakes and unseen first), mistake bank, module mock (25 Q / 25 min, no feedback until the
    end), full written mock (4 modules, scored per module vs the 60% pass mark), viva drill
    (answer out loud, tick the key points covered).
  - Progress in localStorage `payark-practice-cpt-v1` (`src/lib/practice-progress.ts`).
  - Dashboard "Practice" section, "Practice" in the top nav, styles in the `.prac` part of `llm.css`.
  - Checked: tsc, eslint, dev-server click-through (round, mock, viva) at desktop and 390px, dark mode.
    `npm run build` couldn't run in the sandbox (Google Fonts blocked); Vercel builds it.
- **2026-11-09 (later): home redesigned as option "D"** (chosen from mockups on Arun's design canvas):
  readiness donut with the 60% pass tick, Today's 3-task plan (fixed per day, stored as `plan`),
  modules table with pass-line bars, weakest topics, and "Exam result, projected" (marks out of 25
  per module from the latest mock exam / viva result, 200 total, pass 120). New: **full viva**
  (2 prompts per viva module, 2-minute clock per question); viva drills now also record per-module
  results in `mocks`.
- **Next:**
  - [ ] Move practice progress to the database once Supabase is set up (cross-device)
  - [ ] Optional: case-study practice (the 2 written cases, 50 marks)

### "Longevity & Healthspan" track (built and deployed 2026-11-07)
- **Why:** a free alternative to the paid INFS "Longevity & Healthspan" workshop (₹2,499, 4 h),
  covering the same topics in more depth: science of ageing, key markers and tests, supplements
  (evidence vs hype), a 90-day plan, and coaching use. Arun asked for it "just like the LLM course".
- **Done:**
  - 11 modules in 6 phases, 19 free expert videos (Attia, Andrew Steele / Royal Institution,
    Kaeberlein / Optispan, Stuart Phillips, Matt Walker, Layne Norton, Gil Carvalho), about 9 h of
    main video. Chapters fetched from YouTube 2026-11-07 with yt-dlp. Each module has a Practice
    step (own labs table, Healthspan Scorecard baseline, zone 2 week, protein log, supplement
    check…) and a Safety note where labs, drugs or supplements come up.
  - Data: `src/data/healthspan/curriculum.ts` + `videos.ts`. Pages: `/healthspan`, `/healthspan/[slug]`.
  - **The player is now shared by every video course.** `src/components/track/Player.tsx` takes a
    `trackId`; a track supplies its modules, videos, route, storage key and labels
    (`src/data/tracks/`: types, helpers, registry). Progress lives in `src/lib/track-progress.ts`,
    one localStorage key per course. The LLM key is unchanged (`payark-llm-progress-v1`), so saved
    LLM progress still loads. Header nav and dashboard cards list every course from the registry.
  - Fixed for both courses: on phones the syllabus made the page scroll sideways (485px on a 390px
    screen). It now fits.
  - Checked: tsc, eslint, `npm run build` (all 11 pages generated), a data check (part times
    inside each video, prerequisites, unique ids), and Edge screenshots at desktop and phone widths.
    Marking a Healthspan step saves only under `payark-healthspan-progress-v1`.
- **Next:**
  - [x] Committed and pushed to `main` 2026-11-07 (auto-deploys): https://payark-academy.vercel.app/healthspan
  - [ ] Play a video part end to end in a real browser (resume point, chapter ticks)
  - [ ] Optional: a printable Healthspan Scorecard (Module 3) and 90-day plan template (capstone)
- **Found while testing (old, not from this change):** the dashboard's Payments "Level 1" card
  linked to `/level/1` (404). Gone: the dashboard was redesigned 2026-11-07 without those cards.

### One look across the whole app (2026-11-07)
- **Done:** dashboard redesigned (continue card, course cards with video previews, category
  filter tabs, real totals); a course overview page for every course (`/curriculum`,
  `/llm/overview`, `/healthspan/overview`); course categories in `src/data/categories.ts`
  (Technology, Health & fitness, Fintech); the Payments lesson, reading, quiz and sign-in pages
  now use the same navy look with light/dark (old colour names re-pointed in `.llm.legacy`,
  `src/app/llm/llm.css`); modules with no video show a text preview tile.
- Checked: tsc, eslint (0 errors), build, screenshots light/dark, no sideways scroll at 390px.
- [ ] Optional: rebuild the Payments lessons on the shared video player (chapters, watch tracking)
- [ ] Confirm category names with Arun (asked "payways": read as pathways)

### Launch the "Build an LLM from Scratch" track
- **Why:** second curriculum (12 modules, Karpathy Zero to Hero core). Source doc:
  https://claude.ai/artifact/SvucvmY37g2w8dHy5tsz6B
- **Done (2026-11-04):**
  - Data: `src/data/llm/curriculum.ts` (all 12 modules, resources, Build, Done when, prerequisites)
  - Pages: `/llm` (player at your current module) and `/llm/[slug]` (player at that module)
  - Progress saved in browser localStorage (`payark-llm-progress-v1`)
  - Dashboard card + header nav links ("Payments" / "Build an LLM")
- **Next:**
  - [x] Redesign mockups done — see `docs/mockups/llm-track/DECISIONS.md`
  - [x] Built and deployed the chosen design (2026-11-04): layout C (Player) +
        Midnight accent, light + dark toggle — `src/components/track/Player.tsx` (moved 2026-11-07, now shared), `src/app/llm/llm.css`
  - [x] All 11 YouTube videos split into parts along the author's chapters — `src/data/llm/videos.ts`
  - [x] Video progress tracks itself (YouTube IFrame API): resume point saved, ticks off at 90%
  - [ ] Click through in a browser (play/resume a part, chapter ticks, light/dark, mobile width)
  - [x] Committed to `main` and deployed: https://payark-academy.vercel.app/llm
  - [ ] Confirm prerequisite chain (currently: 2←0, 3←1, 4←2+3, 8←6+7, 11←8+9, others linear)
  - [ ] Optional: per-module quizzes (reuse `QuizEngine`)
  - [ ] Optional: notes attached to video timestamps (suggested in the doc's appendix)
  - [x] Deployed 2026-11-04 (no database): https://payark-academy.vercel.app

## Up next

### Supabase setup
- **Why:** login + progress that survives across devices. Without keys the app now runs in
  "local preview" mode (no login, localStorage progress) — see `src/lib/supabase/config.ts`.
- [ ] Create Supabase project, enable Google OAuth, fill `.env.local` from `.env.local.example`
- [ ] Run `supabase/migrations/001_initial.sql`
- [ ] Add tables for LLM-track progress (resources / built / done) and move off localStorage

### Database (Supabase free tier is used up)
- **Options:** share an existing Supabase project (own schema / `payark_` tables) or
  Neon + Auth.js (stays Postgres). Undecided.
- [ ] Pick option, then add `NEXT_PUBLIC_SUPABASE_*` (or new) env vars in Vercel

### Vercel
- [x] Project `castroaruns-projects/payark-academy`, linked to GitHub — pushes to `main` auto-deploy
- [x] Production: https://payark-academy.vercel.app (runs in preview mode: no login, open to anyone)

## Tech debt
- [x] 2 pre-existing lint errors (`react-hooks/set-state-in-effect`) in the Payments step and
      quiz pages — fixed 2026-11-07
- [ ] Next 16 deprecation: rename `src/middleware.ts` → `src/proxy.ts`
- [ ] `npm audit`: 16 vulnerabilities (1 critical, 12 high) — review and update deps
- [ ] README: clone URL points to `ArunCastro/payark-academy` (should be `castroarun`);
      LAUNCHPAD block is stale (last updated 2026-02-24); mention the LLM track
- [x] Dashboard "Your Stats" hard-coded 44 modules — replaced 2026-11-07 by totals from real progress

## Payments track (PayArk)
- [ ] Modules M02–M44 + capstones S1–S4: content still "Coming Soon"
