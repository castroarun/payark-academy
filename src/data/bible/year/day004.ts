import type { BibleStudy } from "../types";

// Bible in a Year, Day 4: Job 1–5 (Day 4 of The Bible Recap's chronological plan, checked on its YouVersion plan page
// 1 Jan 2027). Our own study; the Recap's commentary is not used. Facts checked 1 Jan 2027:
// - Structure: prose prologue and epilogue framing poetic dialogues; the adversary is ha-satan, "the adversary", with the
//   article; story set outside Israel (southern Edom or northern Arabia); language points to the Persian period (540–330 BCE):
//   Wikipedia "Book of Job". The Talmud (Bava Batra 14b–15a) says "Moses wrote his own book… and the portion of Balaam
//   and Job": Posen Library (Koren Talmud); My Jewish Learning, "Bava Batra 15".
// - Uz placed in Edom (Lam 4:21): Encyclopaedia Judaica "Job, Book of" (Encyclopedia.com). Eliphaz and Teman in Esau's line
//   (Gen 36:10–11) and Teman's wisdom (Jer 49:7): the WEB text itself.
// - barakh "bless" used for "curse" in 1:5, 1:11, 2:5, 2:9, to avoid writing "curse God": NET note on Job 1:5 (Biblia);
//   Bible Hub / Strong's 1288 (BDB: "bless, with the antithetical meaning curse").
// - chinnam "for nothing" (1:9) and "without cause" (2:3): Strong's 2600. tam "blameless" (1:1, 1:8): Strong's 8535.
//   tummah "integrity" (2:3, 2:9): Strong's 8538. satan "adversary", with the article throughout Job 1–2; used of the angel
//   of Yahweh standing against Balaam (Num 22:22): Strong's 7854.
// - Job's wife: the Septuagint adds a longer speech at 2:9 (Wikipedia "Job 2"; Barnes, Cambridge on Job 2:9, Bible Hub);
//   Augustine called her "diaboli adjutrix" (the devil's helper), Calvin "organum Satanae"; later readers defend her
//   (Cambridge Bible; Keil & Delitzsch cite both). Wikipedia "Job 2" notes a reading of her words as urging a merciful end.
// - 3:4 "Let that day be darkness" as the exact opposite of Gen 1:3: Wikipedia "Job 3"; Israel Bible Center,
//   "Is Job's Lament from Genesis?" (2026).
// - Comforters may not speak until the mourner speaks, learned from Job 3:1 and 4:1: Talmud Moed Katan 28b (Sefaria
//   sheet 242579); Shulchan Arukh Yoreh De'ah 376:1.
// - 1 Cor 3:19 quotes Job 5:13; with James 5:11 one of the very few New Testament references to Job: Barnes, Vincent,
//   Ellicott, Pulpit on 1 Cor 3:19 (Bible Hub).
// - Video: BibleProject "Book of Job Summary: A Complete Animated Overview" (xQwnH8th_fs), checked with YouTube oEmbed 1 Jan;
//   length not confirmed.
// Verse quotes copied from the WEB text.

export const YEAR_4: BibleStudy = {
  id: "year-4",
  bookId: "job",
  book: "Job",
  day: 4,
  chapters: [1, 2, 3, 4, 5],
  title: "For nothing? Job loses everything",
  hook: "We pause Genesis for a man outside Israel: rich, good, and about to lose everything in one afternoon. We hear a conversation in heaven that Job never hears. Then a week of silence, a scream, and the first friend who tries to explain it.",
  warmup: [
    {
      id: "y4w1",
      q: "Guess first: in Job 1–2, the Hebrew calls the accuser ha-satan. What does the \"ha\" tell you?",
      options: [
        { text: "It's a title: \"the adversary\", with the word for \"the\".", why: "Right: ha is \"the\". In Job 1–2 it's \"the satan\", the adversary or accuser, more a role than a personal name." },
        { text: "It's a mark of respect, like \"lord\" before a name.", why: "Hebrew has words for lord (adon), but ha is simply \"the\"." },
        { text: "It shows he's one of \"God's sons\" listed by name.", why: "He comes \"among them\", but ha doesn't mark a member of a list; it's the article \"the\"." },
        { text: "It's part of a longer name, later shortened to Satan.", why: "The later name did grow out of this word, but in Job the ha is the article: \"the adversary\"." },
      ],
      answer: 0,
    },
    {
      id: "y4w2",
      q: "Guess: when the friends arrive, how long do they sit with Job before anyone speaks?",
      options: [
        { text: "Three days, the usual time of mourning.", why: "Three is a common Bible number, but the text gives a different count." },
        { text: "Seven days and seven nights, in silence.", why: "Right (2:13). And the first to break the silence is Job himself (3:1)." },
        { text: "One night, until Job falls asleep.", why: "They stay far longer than a night: seven days and seven nights." },
        { text: "Forty days, like the flood's rain.", why: "Forty shows up for testing and the flood, but here it's seven days and seven nights." },
      ],
      answer: 1,
    },
  ],
  lookFor: [
    "The two scenes in heaven and the two on earth: what's **repeated word for word**, and what changes?",
    "Satan's question in **1:9**, and where its key word comes back in **2:3**.",
    "What Job says in **1:21** and **2:10**, and the small difference in how the narrator sums them up (1:22, 2:10).",
    "Chapter 3: how many times Job says **\"darkness\"** and **\"why\"**. Does he curse God?",
    "Eliphaz (chapters 4–5): what does he think explains suffering? Notice the things he says that are **true**.",
  ],
  notes: [
    { ref: "1:1", text: "\"A man in the land of Uz.\" Job isn't an Israelite: Uz is linked with Edom (Lamentations 4:21). The book never mentions Abraham, Moses, the Law or the temple." },
    { ref: "1:3", text: "Wealth counted in flocks and herds, a father who offers sacrifices for his own family: this is the world of the patriarchs, which is why the plan reads Job here, between Genesis 11 and 12." },
    { ref: "1:5", text: "Job sacrifices \"continually\" in case his children \"renounced God in their hearts\". The Hebrew says \"blessed God\": a scribal way of not writing \"curse God\". The same word comes back in 1:11, 2:5 and 2:9." },
    { ref: "1:6", text: "\"God's sons\" come before Yahweh: a heavenly council. The Hebrew calls the accuser ha-satan, \"the adversary\", with the word for \"the\": a role in the court." },
    { ref: "1:8", text: "God starts it: \"Have you considered my servant, Job?\" He repeats the narrator's words from 1:1: blameless, upright, fears God, turns from evil." },
    { ref: "1:9", text: "\"Does Job fear God for nothing?\" The question of the whole book: is there such a thing as faith that isn't paid for?" },
    { ref: "1:12", text: "\"All that he has is in your power. Only on himself don't stretch out your hand.\" The adversary can do nothing beyond the line God draws." },
    { ref: "1:16", text: "Raiders, \"the fire of God\" from the sky, raiders again, then a great wind. Human evil and natural disaster take turns, and each messenger hasn't finished before the next arrives." },
    { ref: "1:19", text: "\"It fell on the young men, and they are dead.\" Ten children in one afternoon. The worst news comes last." },
    { ref: "1:21", text: "\"Naked I came out of my mother's womb, and naked will I return there. Yahweh gave, and Yahweh has taken away. Blessed be Yahweh's name.\" He tears his robe, shaves his head, and worships: grief and worship together." },
    { ref: "1:22", text: "\"In all this, Job didn't sin, nor charge God with wrongdoing.\" Round one to Job." },
    { ref: "2:3", text: "God: \"you incited me against him, to ruin him without cause.\" The word for \"without cause\" is the same as Satan's \"for nothing\" in 1:9." },
    { ref: "2:4", text: "\"Skin for skin\": a proverb, probably from trade. A man will give anything to save his own skin. Touch his body, says the adversary, and you'll see." },
    { ref: "2:8", text: "A piece of broken pottery to scrape his sores, sitting among the ashes: the rubbish heap outside town. The greatest man of the east is now there." },
    { ref: "2:9", text: "His wife: \"Do you still maintain your integrity? Renounce God, and die.\" She has lost ten children too. Readers have judged her harshly (Augustine: \"the devil's helper\") and kindly (a plea to end his pain)." },
    { ref: "2:10", text: "\"Shall we receive good at the hand of God, and shall we not receive evil?\" Then: \"In all this Job didn't sin with his lips.\" Some readers notice \"with his lips\", and wonder what was going on inside." },
    { ref: "2:11", text: "Three friends from three places: Eliphaz the Temanite, Bildad the Shuhite, Zophar the Naamathite. They came \"to sympathize with him and to comfort him\". That was the plan." },
    { ref: "2:13", text: "Seven days and seven nights on the ground, and \"no one spoke a word to him, for they saw that his grief was very great.\" Many say this was the best thing they did." },
    { ref: "3:1", text: "\"After this Job opened his mouth, and cursed the day of his birth.\" He curses his day, not God. From here the book turns from prose to poetry." },
    { ref: "3:4", text: "\"Let that day be darkness.\" The exact opposite of Genesis 1:3, \"Let there be light\". Job wants to un-create the day he was born." },
    { ref: "3:8", text: "\"Who are ready to rouse up leviathan\": the sea monster, a picture of chaos. Job calls on those who could wake chaos to swallow his birthday." },
    { ref: "3:17", text: "\"There the wicked cease from troubling. There the weary are at rest.\" Job imagines death as rest, where slave and master, small and great lie side by side." },
    { ref: "3:23", text: "\"Whom God has hedged in.\" Satan said God had put a hedge around Job to protect him (1:10). Job feels the same hedge as a trap." },
    { ref: "3:25", text: "\"The thing which I fear comes on me.\" The man who sacrificed early every morning in case something was wrong (1:5) now lives his fear." },
    { ref: "4:3", text: "Eliphaz starts gently: you used to strengthen weak hands and feeble knees. Now it's come to you, and you faint." },
    { ref: "4:7", text: "\"Whoever perished, being innocent?\" The heart of Eliphaz's view: the innocent don't perish, so suffering points to sin. We know, from chapter 1, that it doesn't." },
    { ref: "4:15", text: "\"A spirit passed before my face. The hair of my flesh stood up.\" Eliphaz claims a night vision to back his view. Its message is that no mortal is pure before God (4:17)." },
    { ref: "5:7", text: "\"Man is born to trouble, as the sparks fly upward.\" One of Eliphaz's lines people still quote." },
    { ref: "5:13", text: "\"He takes the wise in their own craftiness.\" Paul quotes this line in 1 Corinthians 3:19, though God later says the friends didn't speak rightly (42:7)." },
    { ref: "5:17", text: "\"Happy is the man whom God corrects.\" True in Proverbs 3:11–12, but wrong for Job: his suffering isn't a correction." },
    { ref: "5:27", text: "\"We have searched it. It is so.\" Confident words. The book will test them." },
  ],
  study: [
    {
      heading: "The setting: why Job now?",
      body: "Yesterday Genesis ended with Abram in Haran. Before chapter 12, the plan stops for **Job**, because many readers place his story in the age of the patriarchs: wealth counted in sheep and camels, a father who offers sacrifices for his own family, a long life (140 more years, 42:16), and no Israel, Law or temple anywhere in the book.\n\nWhen the book was **written** is a different question. The Talmud (Bava Batra 14b–15a) says Moses wrote it. Many modern scholars date its writing much later, from the language, to the Persian period (about 540–330 BC). Both can agree the story is set long ago, outside Israel.\n\nJob lives in **Uz**, linked with Edom (Lamentations 4:21). He isn't an Israelite. The book is shaped like a sandwich: a **prose story** (chapters 1–2), long **poetic speeches** (3–42:6), and a **prose ending** (42:7–17). Today we read the opening story, Job's first poem, and the first friend's reply.",
    },
    {
      heading: "Two scenes in heaven: \"for nothing?\"",
      body: "The story switches between earth and heaven, and the two heavenly scenes are almost word for word the same. \"God's sons\" come before Yahweh, and among them **the adversary** (Hebrew ha-satan, \"the satan\", a role in the court: the accuser).\n\nGod raises Job first: \"Have you considered my servant, Job?\" The adversary answers with the question of the whole book: **\"Does Job fear God for nothing?\"** (1:9). You've put a hedge around him. Take it away and he'll curse you.\n\nThree things to notice:\n- The adversary **can't act without permission**, and only up to a line God draws: not his life (1:12), then spare his life (2:6).\n- In 2:3 God says Job was ruined **\"without cause\"**, the same Hebrew word as \"for nothing\". The test isn't a punishment.\n- **Job never hears this conversation.** Not now, and not at the end of the book. We know why it's happening; he doesn't. That gap is where the whole book lives.\n\nWhere later Bible books speak of Satan (Zechariah 3, Luke 22, Revelation 12), readers often see this same accuser. How fully the \"satan\" of Job is the devil of later teaching is debated; the book itself keeps him in the background and never brings him back after chapter 2.",
    },
    {
      heading: "On earth: everything, then his body",
      body: "**Round one.** Four messengers, each arriving \"while he was still speaking\": raiders take the oxen and donkeys, fire from the sky burns the sheep, raiders take the camels, and a great wind brings down the house on all ten children. Human evil and natural disaster together.\n\nJob tears his robe, shaves his head, falls to the ground, and **worships**: \"Naked I came out of my mother's womb, and naked will I return there. Yahweh gave, and Yahweh has taken away. Blessed be Yahweh's name.\" Grief and worship in the same breath; he doesn't pretend it doesn't hurt.\n\n**Round two.** Painful sores from head to foot. He sits in the ashes scraping himself with broken pottery. His wife says: \"Do you still maintain your integrity? Renounce God, and die.\" He answers: \"Shall we receive good at the hand of God, and shall we not receive evil?\"\n\nTwice the narrator says Job didn't sin. The second time adds three words: **\"with his lips\"** (2:10). Chapter 3 will show what has been building inside.",
    },
    {
      heading: "Job's wife: two ways to read her",
      body: "She speaks one line in the whole Bible, and it has made her famous. **Augustine** called her \"the devil's helper\", and Calvin \"Satan's tool\": the adversary said Job would curse God, and she tells him to.\n\nOther readers, especially more recent ones, are gentler. She has lost the same ten children and the same home, and now watches her husband scrape his sores on a rubbish heap. Some hear her words as despair, or even as a plea: let it end. The Greek translation (the Septuagint) gives her a much longer speech about her own losses, though it isn't in the Hebrew.\n\nJob calls her words foolish, not her. And at the end of the book, a new family is born to Job (42:13), so many assume she shares his restoration. The text leaves her inner life open; it's worth reading her with some mercy.",
    },
    {
      heading: "Chapter 3: Job breaks the silence",
      body: "The friends sit with him seven days and seven nights without a word. The Jewish rabbis learned a rule from this: comforters **don't speak until the mourner speaks first** (Talmud, Moed Katan 28b), because \"after this Job opened his mouth\" (3:1), and only then did Eliphaz answer (4:1).\n\nAnd Job's first words are a scream. He **curses the day he was born**, not God. \"Let that day be darkness\" (3:4) is the **exact reverse of Genesis 1:3**, \"Let there be light\". Job wants his birthday un-created: no light, no stars, no morning.\n\nThen the questions: why didn't I die at birth? Why was I nursed? **Why is light given to him who is in misery?** He pictures death as rest, where the weary lie down and prisoners don't hear the taskmaster.\n\nIt's shocking that this is in the Bible. But it is: God lets Job's raw grief stand in Scripture, the way Jeremiah later curses his own birthday (Jeremiah 20:14–18). Lament is a form of faith: Job is still talking to God, and about God, not walking away.",
    },
    {
      heading: "Eliphaz: right words, wrong diagnosis",
      body: "Eliphaz speaks first. **Teman** was a place in Edom known for wisdom (Jeremiah 49:7); an Eliphaz and a Teman appear in Esau's family line (Genesis 36:10–11).\n\nHe starts kindly, then states his view: **\"Whoever perished, being innocent?\"** (4:7). Those who sow trouble reap it. He backs it with a spooky night vision: can a mortal be pure before his Maker? Then the advice: if I were you, I'd seek God. **\"Happy is the man whom God corrects\"** (5:17), so accept this as discipline, and it will all turn out well.\n\nMuch of what he says is **true** in general. Paul even quotes him: \"He takes the wise in their own craftiness\" (5:13; 1 Corinthians 3:19). Proverbs says the same about God's discipline (3:11–12).\n\nBut it's **wrong about Job**. We read chapter 1: Job suffers *without cause*. At the end of the book God says to Eliphaz: \"you have not spoken of me the thing that is right, as my servant Job has\" (42:7). The lesson starts today: true statements, applied to the wrong person, can wound. Sometimes the best comfort was the seven days of silence.",
    },
  ],
  words: [
    { word: "blameless", hebrew: "תָּם", translit: "tam", at: "1:1", body: "Whole, complete, a person of integrity. Not sinless, but undivided: what he is inside matches what he does. His wife asks about his tummah, his \"integrity\", from the same root (2:9)." },
    { word: "the adversary", hebrew: "הַשָּׂטָן", translit: "ha-satan", at: "1:6", body: "Satan means adversary or accuser. In Job 1–2 it always has the article: \"the satan\", a role in God's court. The same word is used of the angel of Yahweh who stands in Balaam's way \"as an adversary\" (Numbers 22:22)." },
    { word: "for nothing / without cause", hebrew: "חִנָּם", translit: "chinnam", at: "1:9", body: "Free, for nothing, without cause. \"Does Job fear God for nothing?\" asks the adversary (1:9). \"You incited me against him… without cause,\" says God (2:3). Same word: the book's question and its answer." },
    { word: "bless (for \"curse\")", hebrew: "בָּרַךְ", translit: "barakh", at: "1:5", body: "The normal word for \"bless\". In 1:5, 1:11, 2:5 and 2:9 it stands in for \"curse\", so that the text never writes \"curse God\". The WEB translates it \"renounce\". In 1:21 Job uses it straight: \"Blessed be Yahweh's name.\"" },
  ],
  crossRefs: [
    { ref: "Lamentations 4:21", at: "1:1", note: "\"Daughter of Edom, that dwells in the land of Uz\": why Job's home is linked with Edom." },
    { ref: "Ezekiel 14:14", at: "1:1", note: "God names three righteous men together: \"Noah, Daniel, and Job\"." },
    { ref: "Zechariah 3:1-2", at: "1:6", note: "Another heavenly court scene: \"Satan standing at his right hand to be his adversary\", and God rebukes him." },
    { ref: "Luke 22:31-32", at: "1:12", note: "Jesus to Peter: \"Satan asked to have all of you… but I prayed for you, that your faith wouldn't fail.\"" },
    { ref: "James 5:11", at: "1:22", note: "\"You have heard of the perseverance of Job, and have seen the Lord in the outcome.\"" },
    { ref: "Romans 12:15", at: "2:13", note: "\"Weep with those who weep\": what the friends got right in the first seven days." },
    { ref: "Genesis 1:3", at: "3:4", note: "\"Let there be light.\" Job's \"Let that day be darkness\" turns it inside out." },
    { ref: "Jeremiah 20:14-18", at: "3:3", note: "Another man of God curses the day he was born, and it's kept in Scripture." },
    { ref: "Jeremiah 49:7", at: "4:1", note: "\"Is wisdom no more in Teman?\" Eliphaz comes from a place famous for wise men." },
    { ref: "Proverbs 3:11-12", at: "5:17", note: "\"Whom Yahweh loves, he corrects\": true, and the reason Eliphaz's advice sounds right." },
    { ref: "1 Corinthians 3:19", at: "5:13", note: "Paul quotes Eliphaz: \"He has taken the wise in their craftiness.\"" },
    { ref: "Job 42:7", at: "4:7", note: "The verdict at the end: \"you have not spoken of me the thing that is right, as my servant Job has.\"" },
  ],
  didYouKnow: [
    "The reader hears the conversation in heaven; Job never does, not even in God's speeches at the end of the book.",
    "The Hebrew text avoids writing \"curse God\": four times it says \"bless\" instead.",
    "The rule that comforters wait for the mourner to speak first (Talmud, Moed Katan 28b) comes from Job 3:1 and 4:1.",
    "Paul quotes Eliphaz (1 Corinthians 3:19), even though God later says Eliphaz didn't speak rightly about him.",
    "The Septuagint, the old Greek translation, gives Job's wife a long speech about her own losses that isn't in the Hebrew.",
  ],
  videos: [
    { youtubeId: "xQwnH8th_fs", title: "Book of Job Summary: A Complete Animated Overview", channel: "BibleProject", length: "", note: "The whole book in one picture: the test in heaven, the friends' theory of justice, and God's answer from the storm. Good before or after today's reading; it gives away the ending." },
  ],
  quiz: [
    {
      id: "y4q1",
      q: "Who first brings up Job in the heavenly council?",
      options: [
        { text: "The adversary, who has been watching Job on earth.", why: "He has been roaming the earth (1:7), but he doesn't name Job first." },
        { text: "God: \"Have you considered my servant, Job?\"", why: "Right: God raises Job, in the narrator's own words from 1:1." },
        { text: "The sons of God, who report on the righteous.", why: "They come to present themselves, but only God and the adversary speak." },
        { text: "Job himself, through the sacrifices he offers.", why: "His sacrifices (1:5) come just before, but he isn't in the council and never hears it." },
      ],
      answer: 1,
    },
    {
      id: "y4q2",
      q: "How does the adversary's question in 1:9 connect to what God says in 2:3?",
      options: [
        { text: "God says Job was ruined \"without cause\": the Hebrew word for \"for nothing\".", why: "Right: chinnam. The adversary asks if Job's faith is for nothing; God says his suffering is for nothing, no fault of his." },
        { text: "God admits the adversary was right: Job's faith was paid for all along.", why: "The opposite: God points out Job still holds his integrity." },
        { text: "God repeats the question to test whether the adversary believes it.", why: "God doesn't repeat the question; he says Job holds fast \"although you incited me against him… without cause\"." },
        { text: "God says Job was struck because of his children's sin at the feasts.", why: "That's the worry behind Job's sacrifices (1:5), not what God says in 2:3." },
      ],
      answer: 0,
    },
    {
      id: "y4q3",
      q: "What does the narrator add in 2:10 that wasn't in 1:22?",
      options: [
        { text: "That Job didn't charge God with wrongdoing.", why: "That's in 1:22 itself. The new phrase in 2:10 is \"with his lips\"." },
        { text: "That Job didn't sin \"with his lips\".", why: "Right: some readers wonder whether the added words hint at what Job was holding inside, which bursts out in chapter 3." },
        { text: "That Job held fast his integrity to the end.", why: "God says he \"still maintains his integrity\" in 2:3, but the narrator's addition in 2:10 is \"with his lips\"." },
        { text: "That Job worshipped after losing his health.", why: "He worships in 1:20, after the first losses; after the sores he answers his wife." },
      ],
      answer: 1,
    },
    {
      id: "y4q4",
      q: "In chapter 3, what does Job curse?",
      options: [
        { text: "God, as the adversary predicted.", why: "That's what the adversary expected, but 3:1 says he cursed \"the day of his birth\"." },
        { text: "The day of his birth, calling it to be darkness.", why: "Right: \"Let that day be darkness\", the reverse of \"Let there be light\". He curses his day, not God." },
        { text: "His three friends, for their long silence.", why: "The silence was kind, and the Talmud learns from it. Job's curse is on his birthday." },
        { text: "The raiders and the wind that took his children.", why: "They aren't mentioned in chapter 3. He wishes he had never been born." },
      ],
      answer: 1,
    },
    {
      id: "y4q5",
      q: "What is Eliphaz's main argument in chapters 4–5?",
      options: [
        { text: "Nobody can understand why God lets the innocent suffer.", why: "Sounds humble, but it's the opposite of his view: he thinks he understands it well." },
        { text: "The innocent don't perish, so accept this as God's correction.", why: "Right: \"Whoever perished, being innocent?\" (4:7) and \"happy is the man whom God corrects\" (5:17)." },
        { text: "Job's children died for their own sins at the feast.", why: "That's the worry of 1:5. Bildad will hint at it later (8:4), but it isn't Eliphaz's main line here." },
        { text: "Job should curse God and be done with it.", why: "That's Job's wife's line (2:9). Eliphaz tells him to seek God." },
      ],
      answer: 1,
    },
    {
      id: "y4q6",
      q: "Paul quotes Eliphaz in 1 Corinthians 3:19. Why is that interesting?",
      options: [
        { text: "Paul treats Eliphaz as the book's hero.", why: "Paul quotes one line about God taking the wise in their craftiness; he says nothing about Eliphaz himself." },
        { text: "It shows Job was counted among the books of the Law.", why: "\"It is written\" marks Scripture, but Job belongs to the Writings, not the Law (the five books of Moses)." },
        { text: "God later says Eliphaz didn't speak rightly of him (42:7).", why: "Right: a true line can sit inside a wrong diagnosis. Paul uses a general truth; Eliphaz applied it to the wrong man." },
        { text: "Paul corrects Eliphaz's words before using them.", why: "Paul's wording differs a little from the Greek translation, but he quotes the line to agree with it, not to correct it." },
      ],
      answer: 2,
    },
  ],
  reflect: [
    "\"Does Job fear God for nothing?\" If the good things were taken away, what would your faith rest on?",
    "The friends were at their best in the seven days of silence. Who do you know who needs someone to sit with them, not explain?",
    "Job brings his rawest words to God instead of walking away. What would an honest lament from you sound like today?",
  ],
  sources: [
    { title: "The Bible Recap reading plan, Day 4 (YouVersion)", url: "https://www.bible.com/reading-plans/42399-the-bible-recap-with-tara-leigh-cobble/day/4" },
    { title: "Book of Job (Wikipedia)", url: "https://en.wikipedia.org/wiki/Book_of_Job" },
    { title: "Job 2 (Wikipedia)", url: "https://en.wikipedia.org/wiki/Job_2" },
    { title: "Job 3 (Wikipedia)", url: "https://en.wikipedia.org/wiki/Job_3" },
    { title: "Job, Book of (Encyclopaedia Judaica, Encyclopedia.com)", url: "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/job-book" },
    { title: "NET Bible note on Job 1:5, barakh (Biblia)", url: "https://biblia.com/bible/gs-netbible/Job1.5" },
    { title: "Commentaries on Job 2:9 (Bible Hub: Barnes, Cambridge, Keil & Delitzsch)", url: "https://biblehub.com/commentaries/job/2-9.htm" },
    { title: "Commentaries on 1 Corinthians 3:19 (Bible Hub)", url: "https://biblehub.com/commentaries/1_corinthians/3-19.htm" },
    { title: "Carlos Santos Carretero, Is Job's Lament from Genesis? (Israel Bible Center)", url: "https://weekly.israelbiblecenter.com/job-lament-from-genesis" },
    { title: "Moed Katan 28b on comforting mourners (Sefaria sheet)", url: "https://www.sefaria.org/sheets/242579" },
    { title: "The Rabbis on the Authorship of Biblical Books, Bava Batra 14b–15a (Posen Library)", url: "https://www.posenlibrary.com/node/11079" },
    { title: "chinnam, for nothing (Bible Hub, Strong's 2600)", url: "https://biblehub.com/hebrew/2600.htm" },
    { title: "satan, adversary (Bible Hub, Strong's 7854)", url: "https://biblehub.com/hebrew/7854.htm" },
    { title: "barak, bless (Bible Hub, Strong's 1288)", url: "https://biblehub.com/hebrew/1288.htm" },
    { title: "BibleProject: Book of Job Summary", url: "https://www.youtube.com/watch?v=xQwnH8th_fs" },
  ],
};
