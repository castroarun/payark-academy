import type { BibleStudy } from "../types";

// Ecclesiastes 5–6. Written 20 Dec 2026 from the WEB text; cross references checked in the WEB.
// Verse numbering: English 5:1 is Hebrew 4:17, so the rest of chapter 5 is one verse behind in Hebrew Bibles.
// No outside statistics or history claims beyond those noted. No video (none found that explains these chapters well).

export const ECCL_3: BibleStudy = {
  id: "ecclesiastes-5-6",
  bookId: "ecclesiastes",
  book: "Ecclesiastes",
  day: 3,
  chapters: [5, 6],
  title: "Few words, and the money that never satisfies",
  hook: "Two quick turns. First, how to come before God: listen more, talk less, keep your promises. Then a hard look at money: the more you love it, the less it fills you, and you leave the world as naked as you came. In between sits one of the book's warmest lines about joy.",
  warmup: [
    {
      id: "e3w1",
      q: "Before you read: what do you think the Preacher says is better than offering a sacrifice in God's house?",
      options: [
        { text: "Giving a bigger and more costly offering.", why: "He's not asking for more; he warns about \"the sacrifice of fools\" (5:1)." },
        { text: "Drawing near to listen, not to talk.", why: "Right (5:1). Listening comes before offering. Compare 1 Samuel 15:22: \"to obey is better than sacrifice\"." },
        { text: "Praying long and loud so God hears you.", why: "The opposite: \"let your words be few\" (5:2)." },
        { text: "Staying away until you are sure you're worthy.", why: "He says go, but go carefully (\"guard your steps\")." },
      ],
      answer: 1,
    },
    {
      id: "e3w2",
      q: "Guess: whose sleep does the Preacher call \"sweet\" in 5:12?",
      options: [
        { text: "The rich man, because he has nothing to worry about.", why: "The reverse: the rich man's abundance won't let him sleep." },
        { text: "The king, because others guard him at night.", why: "Kings aren't mentioned; it's about the worker and the rich." },
        { text: "The labourer, whether he eats little or much.", why: "Right. A tired body sleeps; a full purse keeps you awake." },
        { text: "The priest, because he has served God all day.", why: "Priests aren't in the verse; it's a working man." },
      ],
      answer: 2,
    },
  ],
  lookFor: [
    "Notice the shift from God's house (5:1–7) to money (5:8–6:12). What links them?",
    "Find the \"enjoy\" passage in 5:18–20. What does God \"occupy\" a person with?",
    "Compare 5:19 and 6:2. Same gifts, different outcome. What's the difference?",
    "6:12 asks two questions. Write them down: the next chapters try to answer them.",
  ],
  notes: [
    { ref: "5:1", text: "\"Guard your steps\": slow down. \"To draw near to listen\" means to hear and obey. In Hebrew Bibles this verse is numbered 4:17, so chapter 5 runs one verse behind." },
    { ref: "5:2", text: "\"God is in heaven, and you on earth. Therefore let your words be few.\" Not cold distance: humility. Jesus warns against \"vain repetitions\" in prayer (Matthew 6:7)." },
    { ref: "5:3", text: "Busy days bring dreams; busy mouths bring foolishness. Lots of talk isn't the same as wisdom." },
    { ref: "5:4", text: "Vows were serious promises to God, often made in trouble (\"if you rescue me, I will…\"). Deuteronomy 23:21–23 says the same: don't delay paying." },
    { ref: "5:5", text: "Better not to promise than to promise and not keep it. Jesus: \"let your 'Yes' be 'Yes'\" (Matthew 5:37)." },
    { ref: "5:8", text: "Don't be shocked by injustice in the system: each official watches the one below and is watched by the one above, and the poor get squeezed in the middle. A sharp picture of bureaucracy." },
    { ref: "5:10", text: "\"He who loves silver shall not be satisfied with silver.\" Not money itself, but loving it. Compare 1 Timothy 6:10." },
    { ref: "5:12", text: "The worker sleeps; the rich man lies awake. Wealth brings its own worries." },
    { ref: "5:15", text: "Naked we come, naked we go, and we carry nothing out. Job said it (Job 1:21), and Paul repeats it (1 Timothy 6:7)." },
    { ref: "5:18", text: "The third \"enjoy\" passage: eat, drink, enjoy your work \"all the days of his life which God has given him\". It's called a \"portion\": your share." },
    { ref: "5:20", text: "A lovely line: God \"occupies him with the joy of his heart\", so he doesn't brood over how short life is. Joy as God's gift that holds back despair." },
    { ref: "6:2", text: "The sad mirror of 5:19: same riches and honour, but \"no power to eat of it\". Having is not the same as enjoying, and enjoying is also a gift." },
    { ref: "6:3", text: "A hundred children and a long life, but no satisfaction and no proper burial: the Preacher says a stillborn child is better off. Strong words to show that length of life isn't the same as a good life." },
    { ref: "6:7", text: "\"All the labor of man is for his mouth, and yet the appetite is not filled.\" We work to eat, and we're hungry again." },
    { ref: "6:9", text: "\"Better is the sight of the eyes than the wandering of the desire\": enjoy what's in front of you rather than chasing what isn't." },
    { ref: "6:12", text: "Two questions close the first half of the book: what is good for us in this short life, and what will happen after us? Chapters 7–12 respond." },
  ],
  study: [
    {
      heading: "How to come before God (5:1–7)",
      body: "After four chapters of looking at life, the Preacher turns to worship, and his advice is surprisingly practical:\n1. **Slow down and listen** (5:1). Listening to God is better than offering sacrifices without thinking.\n2. **Say less** (5:2–3). God is in heaven; you're on earth. Let your words be few.\n3. **Keep your promises** (5:4–6). If you vow, pay. Better not to vow than to break it.\n4. **Fear God** (5:7). Many dreams and many words are hevel; the right posture is reverence.\n\nThis is the first time the book tells us directly to \"fear God\". The ending (12:13) will make it the last word.",
    },
    {
      heading: "Money that never satisfies (5:8–17)",
      body: "Next, a series of sharp observations about wealth:\n- The system: officials watch officials, and the poor get crushed (5:8–9).\n- The appetite: loving money never fills you (5:10).\n- The crowd: more money brings more people to eat it (5:11).\n- The sleepless rich: a worker sleeps well; the rich man lies awake (5:12).\n- The loss: wealth hoarded can be lost in one bad deal, and you leave with nothing (5:13–17).\n\nNone of this says money is evil. It says money can't do what we hope it will: satisfy, secure and last.",
    },
    {
      heading: "Joy as a gift (5:18–20)",
      body: "Right after the bleak picture comes the third \"enjoy\" passage. Eat, drink, enjoy your work: that's your **portion**, your God-given share. And 5:19 adds the key point: the **power to enjoy** is itself \"the gift of God\".\n\nThen 5:20: God \"occupies him with the joy of his heart\". The person who receives life as a gift doesn't sit brooding over how short it is. Joy isn't denial; it's how God keeps a person from despair.",
    },
    {
      heading: "Having without enjoying (6:1–12)",
      body: "Chapter 6 shows the dark side of 5:19. A man has riches, wealth and honour, but \"God gives him no power to eat of it\" (6:2). A man has a hundred children and a long life, but his soul isn't satisfied (6:3). The Preacher says even a stillborn child is better off.\n\nThe point is sharp: **you can have everything and enjoy nothing.** The gift isn't only the stuff; it's the ability to receive it with joy. Then 6:10–12 closes the first half of the book with two questions:\n- What is good for us in this short, shadow-like life?\n- Who can tell us what comes after us?\n\nChapters 7–12 take up both.",
    },
    {
      heading: "Reading it as a Christian",
      body: "Jesus picks up these exact themes. On prayer: don't heap up empty words (Matthew 6:7). On oaths: let your yes be yes (Matthew 5:37). On money: \"you can't serve both God and Mammon\" (Matthew 6:24), and \"a man's life doesn't consist of the abundance of the things which he possesses\" (Luke 12:15). Paul brings 5:15 and 5:10 together: \"we brought nothing into the world, and we certainly can't carry anything out\" (1 Timothy 6:7), and the love of money is a root of all kinds of evil (6:10).",
    },
  ],
  words: [
    {
      word: "Vow",
      hebrew: "נֶדֶר",
      translit: "neder", at: "5:4",
      body: "A solemn promise to God, often made in a crisis: \"If you do this, I will do that\". Think of Jacob at Bethel (Genesis 28:20) or Hannah praying for a son (1 Samuel 1:11). The Preacher's rule: keep it, or don't make it.",
    },
    {
      word: "Portion",
      hebrew: "חֵלֶק",
      translit: "cheleq", at: "5:18",
      body: "Your share or lot, like a share of land or of an inheritance. Ecclesiastes uses it for the everyday joys God gives (2:10, 3:22, 5:18, 9:9). You can't own life, but you can receive your portion.",
    },
    {
      word: "Shadow",
      hebrew: "צֵל",
      translit: "tsel", at: "6:12",
      body: "6:12: we spend our life \"like a shadow\". A shadow is real but has no substance, and it moves on as the sun moves. A close cousin of hevel. Psalm 144:4 puts them together: \"Man is like a breath. His days are like a shadow that passes away.\"",
    },
  ],
  crossRefs: [
    { ref: "1 Samuel 15:22", at: "5:1", note: "\"To obey is better than sacrifice.\" The same point as 5:1: listening before offering." },
    { ref: "Matthew 6:7", at: "5:2", note: "Jesus: don't use \"vain repetitions\" in prayer. Ecclesiastes 5:2's \"let your words be few\"." },
    { ref: "Deuteronomy 23:21", at: "5:4", note: "\"When you vow a vow to Yahweh your God, you shall not be slack to pay it.\" The law behind 5:4." },
    { ref: "Matthew 5:37", at: "5:5", note: "\"Let your 'Yes' be 'Yes' and your 'No' be 'No.'\" Jesus on the same theme as 5:5." },
    { ref: "1 Timothy 6:10", at: "5:10", note: "\"The love of money is a root of all kinds of evil.\" Paul's version of 5:10." },
    { ref: "Job 1:21", at: "5:15", note: "\"Naked I came out of my mother's womb, and naked will I return there.\" The same picture as 5:15." },
    { ref: "1 Timothy 6:7", at: "5:15", note: "\"We brought nothing into the world, and we certainly can't carry anything out.\"" },
    { ref: "Luke 12:15", at: "6:2", note: "\"A man's life doesn't consist of the abundance of the things which he possesses.\" Chapter 6 in one line." },
    { ref: "Psalm 144:4", at: "6:12", note: "\"Man is like a breath. His days are like a shadow that passes away.\" Hevel and shadow together, as in 6:12." },
  ],
  didYouKnow: [
    "In Hebrew Bibles, English 5:1 is numbered 4:17, so the verses of chapter 5 are one number lower there. Check this when you use a Hebrew or Jewish edition.",
    "5:2 (\"God is in heaven, and you on earth\") is the first direct instruction in the book about how to approach God.",
    "Many commentators treat 6:12 as the turning point of the book: its two questions (what's good now, what comes after) shape chapters 7–12.",
  ],
  videos: [],
  quiz: [
    {
      id: "e3q1",
      q: "Why does the Preacher say \"let your words be few\" before God (5:2)?",
      options: [
        { text: "God already knows our needs before we ask.", why: "True elsewhere (Matthew 6:8), but the Preacher's reason here is God's greatness: he is in heaven, you are on earth." },
        { text: "God is in heaven and you on earth: humility fits.", why: "Right. The reason is in the verse: God is in heaven, you are on earth. Many words before God tend toward foolishness (5:3)." },
        { text: "Many words lead to rash vows you may not keep.", why: "Close: 5:4–6 warns about vows. But the reason given in 5:2 itself is that God is in heaven and you on earth." },
        { text: "Hasty words before God are a sign of a fool.", why: "5:3 does say a fool's voice comes with many words, but the reason in 5:2 is the distance between heaven and earth." },
      ],
      answer: 1,
    },
    {
      id: "e3q2",
      q: "What does 5:8–9 say about the oppression of the poor?",
      options: [
        { text: "Officials watch officials, and the poor get squeezed.", why: "Right. It's a layered system, each official guarding his own position, and the poor at the bottom pay for it." },
        { text: "Don't be surprised, since injustice is part of life under the sun.", why: "He does say \"don't marvel\", but he explains why: officials watch officials, and the poor get squeezed by the layers." },
        { text: "A king who works the fields is better than corrupt officials.", why: "5:9 is hard to translate and does mention a king and fields, but 5:8's point is layers of officials squeezing the poor." },
        { text: "God sees it, and the higher judge will set it right.", why: "\"Higher\" in 5:8 is usually read as higher officials, each watching the next, not God's judgment." },
      ],
      answer: 0,
    },
    {
      id: "e3q3",
      q: "5:19 says the ability to enjoy wealth is \"the gift of God\". How does 6:2 complete that thought?",
      options: [
        { text: "It shows that wealth often brings worry instead of rest.", why: "5:12 says that about sleep; 6:2's point is that one may have it all yet lack the power to enjoy it." },
        { text: "It shows God sometimes gives wealth to someone else in the end.", why: "6:2 does say a stranger enjoys it, but the main thought completes 5:19: the power to enjoy is itself a gift." },
        { text: "It shows enjoyment depends on contentment, not wealth.", why: "A reasonable lesson, but 6:2 says it more starkly: enjoyment is a gift God may not give." },
        { text: "One can have it all yet lack power to enjoy it.", why: "Right. Same riches and honour as 5:19, \"yet God gives him no power to eat of it\". Having and enjoying are two different gifts." },
      ],
      answer: 3,
    },
    {
      id: "e3q4",
      q: "6:3 says a stillborn child is better off than a man with a hundred children and a long life. Why such a shocking comparison?",
      options: [
        { text: "To say a short life can be as full as a long one.", why: "Not quite: the point is the reverse, that a long, full life isn't the same as a good one." },
        { text: "A long, full life isn't the same as a good one.", why: "Right. If the soul isn't \"filled with good\", a long, full-looking life is still empty. It's deliberate shock to make the point." },
        { text: "To show that numbers of children don't make a man happy.", why: "Partly, but the comparison covers long life too: having much isn't the same as being satisfied with good." },
        { text: "To say death is better than life when life is hard.", why: "4:2 hints at that; 6:3 is narrower: a full life without enjoying good is worse than none." },
      ],
      answer: 1,
    },
    {
      id: "e3q5",
      q: "Which New Testament passage brings together the ideas of 5:10 (loving money) and 5:15 (leaving with nothing)?",
      options: [
        { text: "Luke 12:15–21, the rich fool who builds bigger barns.", why: "A strong echo of 5:10–15, but the passage that joins both ideas almost in the same words is 1 Timothy 6:7–10." },
        { text: "Matthew 6:19–21, treasures on earth and in heaven.", why: "Close in theme, but 1 Timothy 6:7–10 brings together both \"nothing in or out\" and \"love of money\"." },
        { text: "1 Timothy 6:7–10, nothing in or out; love of money.", why: "Right. Paul pairs \"we brought nothing… can't carry anything out\" with \"the love of money is a root of all kinds of evil\"." },
        { text: "Job 1:21, naked I came and naked I will return.", why: "That echoes 5:15 only; 1 Timothy 6:7–10 joins it with love of money (5:10)." },
      ],
      answer: 2,
    },
    {
      id: "e3q6",
      q: "What are the two questions in 6:12 that the rest of the book takes up?",
      options: [
        { text: "How should we live, and what happens when we die?", why: "Close, but 6:12's two questions are \"what's good for us now\" and \"what comes after us\" on earth." },
        { text: "What is wisdom worth, and who will remember us?", why: "Those themes run through the book, but 6:12 asks what's good for us and what comes after us." },
        { text: "Why do the wise suffer, and how long will it last?", why: "6:12 asks what is good in life and who can tell what comes after us." },
        { text: "What's good for us now, and what comes after us?", why: "Right. \"Who knows what is good for man in life… who can tell a man what will be after him?\" Chapters 7–12 answer with wisdom, joy and the fear of God." },
      ],
      answer: 3,
    },
  ],
  reflect: [
    "Is there a promise you made to God (or to someone) and haven't kept? What would it take to keep it this week?",
    "Where does \"more\" have a hold on you: money, achievements, possessions? What would being content with your portion look like?",
    "Write down three ordinary joys from today. Can you receive them as gifts, the way 5:19–20 describes?",
  ],
  sources: [
    { title: "World English Bible (public domain): text of Ecclesiastes 5–6 and all cross references", url: "https://ebible.org/web/" },
  ],
};
