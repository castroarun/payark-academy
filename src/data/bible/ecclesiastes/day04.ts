import type { BibleStudy } from "../types";

// Ecclesiastes 7–8. Facts checked 20 Dec 2026:
// - 7:1 wordplay shem / shemen ("name" / "perfume") and 7:6 sirim / sir ("thorns" / "pot"), rendered "nettles under
//   kettles" (NET Bible notes; Cambridge Bible; Peake's Commentary).
// - 8:11 pitgam ("sentence") is a Persian loanword (Word & World 2023, also cited on Day 1).
// - 7:26–28 is read in different ways; the study gives the main views and says so.

export const ECCL_4: BibleStudy = {
  id: "ecclesiastes-7-8",
  bookId: "ecclesiastes",
  book: "Ecclesiastes",
  day: 4,
  chapters: [7, 8],
  title: "Better than: wisdom for a crooked world",
  hook: "Chapter 7 opens with a string of surprising \"better than\" sayings: mourning is better than feasting, sorrow better than laughter. Then the Preacher faces the hardest facts: good people dying young, wicked people living long. His answer isn't a formula. It's how to live wisely when life doesn't add up.",
  warmup: [
    {
      id: "e4w1",
      q: "Before you read: 7:2 says it's better to go to which house?",
      options: [
        { text: "The house of feasting, where people celebrate life.", why: "That's the one he says is worse, surprisingly." },
        { text: "The house of mourning, where people face death.", why: "Right. \"That is the end of all men, and the living should take this to heart.\" Facing death makes you wise about life." },
        { text: "The house of God, where people go to pray.", why: "He spoke about God's house in 5:1; here it's mourning versus feasting." },
        { text: "The house of the king, where wisdom is honoured.", why: "The king comes up in chapter 8, not in 7:2." },
      ],
      answer: 1,
    },
    {
      id: "e4w2",
      q: "Guess: what does the Preacher say about \"the good old days\" in 7:10?",
      options: [
        { text: "They really were better, and we should copy them.", why: "He says the opposite." },
        { text: "They will return if the people turn back to God.", why: "A prophetic theme elsewhere, but not his point here." },
        { text: "Don't ask why they were better: it isn't wise.", why: "Right. \"Don't say, 'Why were the former days better than these?' For you do not ask wisely about this.\" Nostalgia isn't wisdom." },
        { text: "Only the old remember them, so ask the elders.", why: "He tells us not to ask the question at all." },
      ],
      answer: 2,
    },
  ],
  lookFor: [
    "Count the \"better than\" sayings in 7:1–14. Which surprises you most?",
    "In 7:15–18, what does the Preacher see, and what advice does he give?",
    "Notice 8:12–13: \"I know that it will be better with those who fear God.\" How does that sit next to 8:14?",
    "Find the \"enjoy\" passage in chapter 8.",
  ],
  notes: [
    { ref: "7:1", text: "A Hebrew wordplay: \"a good name (shem) is better than fine perfume (shemen)\". Perfume fades; a good name lasts. Then a shock: the day of death is better than the day of birth." },
    { ref: "7:2", text: "Better to go to a funeral than a party, because death \"is the end of all men, and the living should take this to heart\". Compare Psalm 90:12." },
    { ref: "7:3", text: "\"By the sadness of the face the heart is made good\": sorrow, faced honestly, can make you better." },
    { ref: "7:6", text: "Another wordplay: \"the crackling of thorns (sirim) under a pot (sir)\". Some translations try \"nettles under kettles\". Thorns burn fast and loud, with little heat: like a fool's laughter." },
    { ref: "7:8", text: "\"Better is the end of a thing than its beginning. The patient in spirit is better than the proud in spirit.\" Finish well." },
    { ref: "7:10", text: "Don't ask why the old days were better. Nostalgia isn't wisdom." },
    { ref: "7:13", text: "\"Who can make that straight, which he has made crooked?\" An echo of 1:15. Some things you can't fix: accept them." },
    { ref: "7:14", text: "\"In the day of prosperity be joyful, and in the day of adversity consider.\" Both kinds of day come from God's hand." },
    { ref: "7:15", text: "The hard fact: a righteous man dies young, a wicked man lives long. The Preacher doesn't hide it." },
    { ref: "7:16", text: "\"Don't be overly righteous… Why should you destroy yourself?\" Not permission to sin (7:17 warns against that too). Probably a warning against self-righteous perfectionism that thinks it can control outcomes." },
    { ref: "7:18", text: "\"He who fears God will come out of them all\": the fear of God is the way through the extremes." },
    { ref: "7:20", text: "\"There is not a righteous man on earth who does good and doesn't sin.\" Solomon prays the same at the temple (1 Kings 8:46); Paul builds on it (Romans 3:10–12, 23)." },
    { ref: "7:26", text: "A hard passage. Many read the woman \"whose heart is snares\" as the seductress of Proverbs 5 and 7, or as \"Lady Folly\" (Proverbs 9:13–18), not women in general. Others take it as the speaker's bitterness. See the Study tab." },
    { ref: "7:28", text: "\"One man among a thousand\": he found almost no one truly upright, men included. 7:29 then says the problem is human, not one sex." },
    { ref: "7:29", text: "\"God made man upright; but they search for many schemes.\" The book's short version of Genesis 3: made good, gone astray." },
    { ref: "8:1", text: "\"A man's wisdom makes his face shine\": wisdom shows, and softens a hard face." },
    { ref: "8:8", text: "No one controls the wind/spirit (ruach again), the day of death, or the outcome of war." },
    { ref: "8:11", text: "When punishment is slow, people grow bold in doing evil. \"Sentence\" (pitgam) is a Persian loanword, a clue to the book's date." },
    { ref: "8:12", text: "\"I know that it will be better with those who fear God.\" Faith, stated right in the middle of the puzzle." },
    { ref: "8:14", text: "And yet: righteous people get what the wicked deserve, and the reverse. He calls it hevel. He holds both truths together." },
    { ref: "8:15", text: "The fifth \"enjoy\" passage: \"I commended mirth.\" Eat, drink, be joyful: it goes with you through your work." },
    { ref: "8:17", text: "No one, however wise, can fully find out God's work. The limit of wisdom." },
  ],
  study: [
    {
      heading: "\"Better than\": the surprising proverbs (7:1–14)",
      body: "Chapter 7 reads like Proverbs, but with a twist. Notice how many \"better than\" sayings point toward death, sorrow and patience:\n- a good name > fine perfume; the day of death > the day of birth (7:1)\n- the house of mourning > the house of feasting (7:2)\n- sorrow > laughter (7:3)\n- a wise rebuke > a fool's song (7:5)\n- the end of a thing > its beginning; patience > pride (7:8)\n\nWhy? Because facing death \"takes it to heart\" (7:2). Parties distract; funerals teach. The Preacher wants a wisdom that has looked at reality, not one that runs from it.\n\nHe also loves wordplay here: shem/shemen (name/perfume, 7:1) and sirim/sir (thorns/pot, 7:6). Wisdom literature is meant to stick in the memory.",
    },
    {
      heading: "When life doesn't add up (7:15–18)",
      body: "\"There is a righteous man who perishes in his righteousness, and there is a wicked man who lives long\" (7:15). Proverbs mostly teaches that the righteous prosper. The Preacher has seen exceptions and says so.\n\nThen the puzzling advice: \"Don't be overly righteous\" (7:16) and \"don't be too wicked\" (7:17). Readers take it in two main ways:\n1. **Against self-righteousness**: don't make an outward show of righteousness, or think perfect goodness will guarantee a perfect life.\n2. **A middle way**: avoid extremes in either direction.\n\nEither way, the answer is 7:18: \"he who fears God will come out of them all.\" Not a formula for success, but a way of walking with God when the formulas fail.",
    },
    {
      heading: "No one is righteous (7:19–29)",
      body: "\"Surely there is not a righteous man on earth who does good and doesn't sin\" (7:20). That explains a lot: even the best people fall short, which is why perfect righteousness can't be our security.\n\nThen comes a hard passage (7:26–28). The Preacher finds \"more bitter than death the woman whose heart is snares\", and says he found one upright man in a thousand, but no woman. How to read it:\n- Many commentators see the snare-woman as the seductress of Proverbs 5 and 7, or as Lady Folly (Proverbs 9:13–18), not women in general.\n- Others think it shows the speaker's own bitterness, and that the book doesn't endorse every line he says.\n- Notice 7:28: men fare almost as badly (one in a thousand). And 7:29 lays the blame on humanity as a whole: \"God made man upright; but they search for many schemes.\"\n\nThe book itself praises enjoying life \"with the wife whom you love\" (9:9), so it isn't anti-woman. Read 7:26–29 as a confession about the human heart.",
    },
    {
      heading: "Kings, power and delayed justice (8:1–13)",
      body: "Chapter 8 turns to living under power: obey the king, don't rush out of his presence, know when to speak (8:2–5). There's a time and a way for everything (8:6, an echo of chapter 3).\n\nThen the problem of slow justice: \"Because sentence against an evil work is not executed speedily, therefore the heart of the sons of men is fully set in them to do evil\" (8:11). People see that wrongdoing isn't punished, so they do more.\n\nYet right in the middle he says what he **knows**: \"it will be better with those who fear God\" (8:12–13). Faith isn't the absence of the puzzle. It's trust in the middle of it.",
    },
    {
      heading: "Enjoy, and admit what you can't know (8:14–17)",
      body: "8:14 puts the puzzle plainly: good people get what the wicked deserve, and the other way round. Hevel.\n\nSo, once again, joy: \"Then I commended mirth\" (8:15). Eat, drink, be joyful: it will accompany you in your work all the days God gives.\n\nAnd humility: no one, however wise, can find out the whole of God's work (8:17). The wise person enjoys today's gifts, fears God, and stops pretending to understand everything.",
    },
  ],
  words: [
    {
      word: "Name / perfume",
      hebrew: "שֵׁם / שֶׁמֶן",
      translit: "shem / shemen", at: "7:1",
      body: "A pun in 7:1: \"a good shem is better than good shemen\". Perfumed oil was used at celebrations, but its scent fades. A good name, a reputation for character, lasts.",
    },
    {
      word: "Righteous",
      hebrew: "צַדִּיק",
      translit: "tsaddiq", at: "7:15",
      body: "Someone who lives rightly before God and people. Ecclesiastes uses it honestly: the tsaddiq sometimes perishes (7:15), no tsaddiq is sinless (7:20), and tsaddiqim sometimes get what the wicked deserve (8:14).",
    },
    {
      word: "Sentence",
      hebrew: "פִּתְגָם",
      translit: "pitgam", at: "8:11",
      body: "A verdict or decree (8:11). A Persian loanword, like pardes (2:5). Words like these are one of the clues scholars use to date the book.",
    },
    {
      word: "Schemes",
      hebrew: "חִשְּׁבֹנוֹת",
      translit: "chishshevonot", at: "7:29",
      body: "Clever plans or devices (7:29). God made humans upright, but we keep inventing our own schemes. Related to the \"scheme of things\" (cheshbon) the Preacher searched for in 7:25 and 7:27.",
    },
  ],
  crossRefs: [
    { ref: "Proverbs 22:1", at: "7:1", note: "\"A good name is more desirable than great riches.\" A cousin of 7:1." },
    { ref: "Psalm 90:12", at: "7:2", note: "\"Teach us to count our days, that we may gain a heart of wisdom.\" Why the house of mourning teaches (7:2)." },
    { ref: "Job 2:10", at: "7:14", note: "\"Shall we receive good at the hand of God, and shall we not receive evil?\" The same thought as 7:14." },
    { ref: "1 Kings 8:46", at: "7:20", note: "Solomon at the temple: \"there is no man who doesn't sin\". The same as 7:20." },
    { ref: "Romans 3:23", at: "7:20", note: "\"All have sinned, and fall short of the glory of God.\" Paul's version of 7:20." },
    { ref: "Genesis 1:31", at: "7:29", note: "God saw everything he had made, and it was very good. The \"upright\" start that 7:29 recalls." },
    { ref: "Proverbs 9:13", at: "7:26", note: "\"The foolish woman is loud, undisciplined, and knows nothing.\" Lady Folly: one way of reading 7:26." },
    { ref: "Romans 13:1", at: "8:2", note: "\"Let every soul be in subjection to the higher authorities.\" Paul on rulers, like 8:2–5." },
    { ref: "Psalm 73:3", at: "8:14", note: "\"I was envious of the arrogant, when I saw the prosperity of the wicked.\" The Psalmist wrestles with 8:14's puzzle." },
    { ref: "2 Peter 3:9", at: "8:11", note: "\"The Lord is not slow concerning his promise… but is patient.\" A New Testament answer to slow justice (8:11)." },
  ],
  didYouKnow: [
    "7:1 and 7:6 are Hebrew puns: shem/shemen (name/perfume) and sirim/sir (thorns/pot). One English translation tries \"nettles under kettles\" to keep the sound.",
    "8:11 uses pitgam, a Persian word for a legal sentence, one of the language clues for dating Ecclesiastes.",
    "Psalm 73 wrestles with the same problem as 8:14 (the wicked doing well), and finds its answer in God's presence (73:17, 25–26).",
  ],
  videos: [],
  quiz: [
    {
      id: "e4q1",
      q: "Why does the Preacher say the house of mourning is better than the house of feasting (7:2)?",
      options: [
        { text: "Feasting leads to excess, which the wise avoid.", why: "He doesn't condemn feasting (9:7 commends it); the point is that facing death teaches what matters." },
        { text: "Facing death teaches the living what matters.", why: "Right. \"That is the end of all men, and the living should take this to heart.\" Funerals make you wise; parties distract." },
        { text: "Mourning shows care for others, which God values.", why: "A good thought, but the reason in 7:2 is that death is the end of everyone, and the living take it to heart." },
        { text: "Sorrow makes people more serious about their faith.", why: "7:3 does say sorrow can improve the heart, but 7:2's reason is facing death." },
      ],
      answer: 1,
    },
    {
      id: "e4q2",
      q: "7:16 says \"Don't be overly righteous\". Which reading fits the book best?",
      options: [
        { text: "Don't push yourself so hard that it harms your health.", why: "A natural modern reading, but the context is pride and control: \"why should you destroy yourself?\" by self-righteousness." },
        { text: "Don't expect your goodness to protect you from trouble.", why: "That follows from 7:15, and some read 7:16 that way; the warning is against self-righteous striving to secure your own life." },
        { text: "A warning against self-righteous control.", why: "Right, on a common reading. Perfect outward righteousness can't guarantee outcomes (7:15). The way through is fearing God (7:18)." },
        { text: "Moderation in all things, including in religion.", why: "A common reading, but the book isn't recommending moderate goodness; it warns against self-righteous control." },
      ],
      answer: 2,
    },
    {
      id: "e4q3",
      q: "\"For as the crackling of thorns under a pot, so is the laughter of the fool\" (7:6). What's the picture?",
      options: [
        { text: "Thorns burn fast and loud, with little heat.", why: "Right. Lots of noise, little warmth, quickly gone. There's also a Hebrew pun: sirim (thorns) under the sir (pot)." },
        { text: "Fools make a lot of noise but do little harm.", why: "The picture isn't about harm; thorns flare fast and loud and give little heat." },
        { text: "Fools' laughter is mocking, like the snap of thorns.", why: "Close, but the point is the quick blaze with little heat: noisy, short, useless." },
        { text: "Fools laugh at the wrong time, like thorns catching too early.", why: "The picture is thorns burning fast and loud with little heat." },
      ],
      answer: 0,
    },
    {
      id: "e4q4",
      q: "What does 7:29 give as the root of the human problem?",
      options: [
        { text: "The schemes of others who lead people astray.", why: "7:26 warns of that, but 7:29 places the root in people themselves: made upright, they chose their own schemes." },
        { text: "Lack of wisdom, since few find it (7:28).", why: "7:28 laments how rare wisdom is, but 7:29's conclusion is that God made people upright and they chose schemes." },
        { text: "Made upright, people chose their own schemes.", why: "Right. Made good, gone astray: the story of Genesis 1–3 in one verse." },
        { text: "Pride in one's own wisdom, as in 7:16.", why: "Related, but 7:29 says it plainly: upright people sought out many schemes." },
      ],
      answer: 2,
    },
    {
      id: "e4q5",
      q: "8:12–13 says \"it will be better with those who fear God\", but 8:14 says the righteous sometimes get what the wicked deserve. How does the Preacher handle this?",
      options: [
        { text: "He admits 8:12 is only true in the long run.", why: "He doesn't qualify it like that; he holds both side by side." },
        { text: "He holds both: trust in God, and honesty about life.", why: "Right. He states what he knows (8:12) and what he sees (8:14) without forcing them to agree, then commends joy (8:15)." },
        { text: "He says God's ways are too hidden to judge from outside.", why: "True to 8:17, but in 8:12–14 he holds both: trust in God and honesty about what he sees." },
        { text: "He says justice comes, though maybe not in this life.", why: "Many readers add that, but the Preacher doesn't promise it here; he holds both truths." },
      ],
      answer: 1,
    },
    {
      id: "e4q6",
      q: "Why does slow justice matter, according to 8:11?",
      options: [
        { text: "People think God doesn't see what they do.", why: "Close, but 8:11 is about people's hearts: unpunished evil makes them bolder to do it." },
        { text: "It wears down the hope of those who were wronged.", why: "True in life, but 8:11 says something else: delayed sentences make people's hearts set on evil." },
        { text: "It shows the king's justice is weaker than God's.", why: "8:11 is about the effect on people: unpunished evil makes them bolder." },
        { text: "Unpunished evil makes people bolder.", why: "Right. \"Because sentence against an evil work is not executed speedily\", people's hearts are set on doing evil." },
      ],
      answer: 3,
    },
  ],
  reflect: [
    "Which \"better than\" saying in 7:1–14 do you most need right now, and why?",
    "Where have you seen 7:15 or 8:14 in real life: good people suffering, or wrongdoing paying off? How does 7:18 help you hold it?",
    "7:14 says to be joyful in good days and to \"consider\" in hard ones. Which kind of day is this for you, and what does it ask of you?",
  ],
  sources: [
    { title: "NET Bible notes on Ecclesiastes 7 (shem/shemen; thorns under a pot)", url: "https://www.bible.com/bible/107/ECC.7" },
    { title: "Cambridge Bible for Schools on Ecclesiastes 7 (sirim/sir wordplay)", url: "https://biblehub.com/commentaries/cambridge/ecclesiastes/7.htm" },
    { title: "Persian loanwords pardes and pitgam (Word & World, 2023)", url: "https://wordandworld.luthersem.edu/wp-content/uploads/pdfs/36-4_Winter_2023_Word_and_World/Making%20a%20Case%20for%20a%20Diasporic%20Location%20for%20Qohelet%20through%20Persian%20Loanwords.pdf" },
    { title: "World English Bible (public domain)", url: "https://ebible.org/web/" },
  ],
};
