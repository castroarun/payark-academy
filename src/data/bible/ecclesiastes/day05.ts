import type { BibleStudy } from "../types";

// Ecclesiastes 9–10. Facts checked 20 Dec 2026:
// - 9:7–9 closely parallels the alewife Siduri's advice to Gilgamesh (Old Babylonian version); noted since Grimme (c. 1900)
//   and Barton's 1908 commentary (BAS library; N. Samet, Biblica 96, 2015).
// - "A little bird told me" is widely traced to Ecclesiastes 10:20 (Phrase Finder; Brewer's Dictionary of Phrase and Fable),
//   though the exact phrase isn't in the Bible.

export const ECCL_5: BibleStudy = {
  id: "ecclesiastes-9-10",
  bookId: "ecclesiastes",
  book: "Ecclesiastes",
  day: 5,
  chapters: [9, 10],
  title: "Time and chance, and dead flies in the perfume",
  hook: "Chapter 9 is the book's boldest call to live: eat your bread with joy, love your wife, do whatever your hand finds with all your might, because the race isn't always to the swift. Chapter 10 is a burst of sharp proverbs: dead flies, blunt axes, snakes and a little bird that tells.",
  warmup: [
    {
      id: "e5w1",
      q: "Before you read: \"A living dog is better than a dead lion\" (9:4). Why would that line shock an ancient reader?",
      options: [
        { text: "Dogs were sacred animals and lions were unclean.", why: "The reverse: dogs were despised; lions were symbols of strength and kings." },
        { text: "Dogs were despised and lions were symbols of kings.", why: "Right. The lowest living thing beats the noblest dead one. While you're alive, there's hope (9:4)." },
        { text: "Lions had died out in Israel by the time it was written.", why: "Lions appear in Israel's history; the point is their honour, not their numbers." },
        { text: "Israelites kept lions as pets and loved them.", why: "There's no evidence of that; lions stood for royal power." },
      ],
      answer: 1,
    },
    {
      id: "e5w2",
      q: "Guess: which everyday English saying is often traced to Ecclesiastes 10:20?",
      options: [
        { text: "\"The early bird catches the worm.\"", why: "That saying isn't from Ecclesiastes." },
        { text: "\"Birds of a feather flock together.\"", why: "An English proverb, not from the Bible." },
        { text: "\"Kill two birds with one stone.\"", why: "Not biblical either." },
        { text: "\"A little bird told me.\"", why: "Right. 10:20 warns that \"a bird of the sky may carry your voice\". The exact phrase isn't in the Bible, but most dictionaries trace it here." },
      ],
      answer: 3,
    },
  ],
  lookFor: [
    "Find the commands in 9:7–10. How many are about enjoying life?",
    "List the five things in 9:11 that don't always go to the one you'd expect.",
    "Notice the story of the poor wise man (9:13–16). What happened to him afterwards?",
    "Chapter 10 is mostly proverbs. Pick your favourite and ask what it means for you.",
  ],
  notes: [
    { ref: "9:2", text: "\"One event\" (death) comes to all: righteous and wicked, clean and unclean, worshipper and not. Death doesn't check your record." },
    { ref: "9:4", text: "\"A living dog is better than a dead lion.\" Dogs were scavengers, despised; lions stood for kings. Even the lowest life has hope that the grandest death doesn't." },
    { ref: "9:5", text: "\"The living know that they will die\": that knowledge is an advantage. The dead have no more share in what happens under the sun." },
    { ref: "9:7", text: "\"Go your way: eat your bread with joy.\" The boldest \"enjoy\" passage, and a command, not a suggestion. \"God has already accepted your works.\"" },
    { ref: "9:8", text: "White clothes and oil on the head: signs of a festival. Live as if it's a feast day." },
    { ref: "9:9", text: "\"Live joyfully with the wife whom you love.\" Marriage as one of God's best gifts in a hevel life." },
    { ref: "9:10", text: "\"Whatever your hand finds to do, do it with your might.\" There's no work in Sheol (the grave), so do it now." },
    { ref: "9:11", text: "The race isn't always to the swift, the battle to the strong, bread to the wise, riches to the clever, or favour to the skilled: \"time and chance happen to them all\"." },
    { ref: "9:12", text: "Like fish in a net or birds in a trap, people are caught by \"an evil time\" that falls suddenly. No one knows their hour." },
    { ref: "9:15", text: "A poor wise man saved a whole city, \"yet no man remembered that same poor man\". Wisdom works, but it often goes unthanked." },
    { ref: "9:18", text: "\"Wisdom is better than weapons of war; but one sinner destroys much good.\" One fool can undo a lot." },
    { ref: "10:1", text: "\"Dead flies cause the oil of the perfumer to produce an evil odor\": a little folly spoils a lot of wisdom. (Our phrase \"a fly in the ointment\" is a cousin of this verse.)" },
    { ref: "10:2", text: "Right hand and left hand: in the Bible the right is the side of strength and favour. A wise heart leans the right way." },
    { ref: "10:7", text: "\"Servants on horses, and princes walking like servants\": the world turned upside down by foolish rulers." },
    { ref: "10:8", text: "Dig a pit and you may fall in it; knock down a wall and a snake may bite you. Every job has its risks (compare Proverbs 26:27)." },
    { ref: "10:10", text: "A blunt axe takes more strength; \"skill brings success\". Sharpen before you chop: wisdom saves effort." },
    { ref: "10:11", text: "If the snake bites before it's charmed, the charmer's skill is useless. Wisdom has to be used in time." },
    { ref: "10:16", text: "\"Woe to you, land, when your king is a child, and your princes eat in the morning!\" Immature leaders and leaders who feast instead of working." },
    { ref: "10:18", text: "Through laziness the roof sags and the house leaks. Small neglect, big damage." },
    { ref: "10:19", text: "\"Money is the answer for all things\": probably said with irony, or describing how foolish rulers think. Compare 5:10." },
    { ref: "10:20", text: "Don't curse the king even in your thoughts, \"for a bird of the sky may carry your voice\". Most dictionaries trace \"a little bird told me\" to this verse." },
  ],
  study: [
    {
      heading: "One fate for all, and hope for the living (9:1–6)",
      body: "Death comes to everyone: righteous and wicked, the religious and the careless (9:2–3). It doesn't sort by merit. That sounds bleak, but the Preacher turns it around: \"to him who is joined with all the living there is hope; for a living dog is better than a dead lion\" (9:4).\n\nIn that world dogs were despised scavengers and lions were royal symbols. Even the lowest life beats the grandest death, because life still has hope, choices and joy. The living \"know that they will die\" (9:5), and that knowledge can make us wise.",
    },
    {
      heading: "Seize the day, God's way (9:7–10)",
      body: "Now the strongest call to joy in the whole book, given as commands:\n1. Eat your bread with joy, drink your wine with a merry heart (9:7).\n2. Wear white; keep oil on your head: live festively (9:8).\n3. Enjoy life with the wife you love (9:9).\n4. Whatever your hand finds to do, do it with all your might (9:10).\n\nWhy? \"God has already accepted your works\" (9:7). And there's no work in Sheol, the grave (9:10). This is the day you have.\n\n**An ancient echo:** these verses are remarkably close to the advice the alewife Siduri gives Gilgamesh in the Old Babylonian version of the epic: fill your belly, make merry, wear clean clothes, wash, cherish your child and your wife. Scholars have compared them since about 1900. The big difference: Siduri says the gods kept life for themselves; the Preacher says joy is God's gift and God has accepted your works.",
    },
    {
      heading: "Time and chance (9:11–12)",
      body: "\"The race is not to the swift, nor the battle to the strong, neither yet bread to the wise, nor yet riches to men of understanding, nor yet favor to men of skill; but time and chance happen to them all\" (9:11).\n\nSkill matters, but it doesn't guarantee results. The fastest runner can trip; the best general can lose; the wisest person can go hungry. Like fish in a net (9:12), we're all exposed to the unexpected.\n\nThis isn't fatalism. It's humility: don't trust your talent as if it controls the outcome. Combined with 9:10, the message is: give it everything, and hold the result loosely.",
    },
    {
      heading: "The forgotten wise man (9:13–18)",
      body: "A little story: a small city, a great king besieging it, and a poor wise man inside who saves it by his wisdom. \"Yet no man remembered that same poor man\" (9:15).\n\nTwo lessons pull against each other:\n- **Wisdom works**: it's better than strength and better than weapons (9:16, 18).\n- **Wisdom is often ignored**, especially when it comes from someone poor (9:16).\n\nAnd a warning: \"one sinner destroys much good\" (9:18). It takes one wise person to save a city, and one fool to wreck it.",
    },
    {
      heading: "Chapter 10: proverbs with a bite",
      body: "Chapter 10 is a quick-fire set of sayings about wisdom and folly, especially among leaders:\n- **Small folly, big damage:** dead flies spoil the perfume (10:1); a little laziness and the roof leaks (10:18).\n- **The world upside down:** fools in high places, servants riding while princes walk (10:5–7).\n- **Every job has risks:** pits, walls, stones, logs, snakes (10:8–9).\n- **Use your head:** sharpen the axe first (10:10); charm the snake before it bites (10:11).\n- **Watch your mouth:** a fool's words swallow him (10:12–14); don't curse the king even in your bedroom: a little bird may tell (10:20).\n\nThe thread: wisdom is practical. It shows in timing, preparation and self-control, and folly, even a little, costs a lot.",
    },
  ],
  words: [
    {
      word: "Sheol",
      hebrew: "שְׁאוֹל",
      translit: "sheol", at: "9:10",
      body: "The place of the dead, the grave (9:10). In much of the Old Testament it's a shadowy place where no work is done. Later revelation speaks more of resurrection (Daniel 12:2; 1 Corinthians 15).",
    },
    {
      word: "Time and chance",
      hebrew: "עֵת וָפֶגַע",
      translit: "'et vapega'", at: "9:11",
      body: "'Et is the \"time\" of chapter 3. Pega' means an occurrence or something that happens to you, an event you run into. Together (9:11): the right moment and the unexpected meeting decide much of life.",
    },
    {
      word: "Skill, success",
      hebrew: "כִּשְׁרוֹן",
      translit: "kishron", at: "10:10",
      body: "Skill or the advantage it brings (10:10, also 2:21, 4:4). Related to kosher, \"fit, proper\". Sharpen the axe: skill is what makes effort pay off.",
    },
  ],
  crossRefs: [
    { ref: "Psalm 49:17", at: "9:2", note: "\"When he dies he will carry nothing away.\" Death levels everyone, as in 9:2." },
    { ref: "Isaiah 38:18", at: "9:10", note: "\"Sheol can't praise you.\" Hezekiah's prayer: the same urgency to live and praise now as 9:10." },
    { ref: "Colossians 3:23", at: "9:10", note: "\"Whatever you do, work heartily, as for the Lord.\" Paul's version of 9:10." },
    { ref: "Proverbs 5:18", at: "9:9", note: "\"Rejoice in the wife of your youth.\" The same joy as 9:9." },
    { ref: "Romans 9:16", at: "9:11", note: "\"It is not of him who wills, nor of him who runs, but of God who has mercy.\" Paul on the race not going to the swift." },
    { ref: "James 4:14", at: "9:12", note: "\"You don't know what your life will be like tomorrow.\" The \"evil time\" of 9:12." },
    { ref: "Proverbs 21:22", at: "9:14", note: "\"A wise man scales the city of the mighty.\" Wisdom beating strength, as in 9:14–16." },
    { ref: "Proverbs 26:27", at: "10:8", note: "\"Whoever digs a pit shall fall into it.\" The same picture as 10:8." },
    { ref: "Isaiah 3:4", at: "10:16", note: "\"I will give boys to be their princes.\" Immature rulers, as in 10:16." },
    { ref: "Luke 12:3", at: "10:20", note: "\"What you have spoken in the ear in the inner rooms will be proclaimed on the housetops.\" Jesus' version of the little bird (10:20)." },
  ],
  didYouKnow: [
    "Ecclesiastes 9:7–9 closely parallels the alewife Siduri's advice to Gilgamesh in the Old Babylonian version of the epic. Commentaries have quoted the two side by side since the early 1900s.",
    "\"A little bird told me\" isn't in the Bible word for word, but most phrase dictionaries trace it to Ecclesiastes 10:20.",
    "\"A fly in the ointment\", meaning one small flaw that spoils something good, is usually linked to 10:1's dead flies in the perfumer's oil.",
    "George Orwell rewrote 9:11 in modern office-speak in his essay \"Politics and the English Language\" (1946) to show how vague jargon ruins good writing.",
  ],
  videos: [],
  quiz: [
    {
      id: "e5q1",
      q: "\"For to him who is joined with all the living there is hope\" (9:4). What is the Preacher's point about being alive?",
      options: [
        { text: "Only the young have hope; the old should accept fate.", why: "He doesn't divide by age; anyone living has hope." },
        { text: "Hope comes from being remembered after you die.", why: "He says the dead are forgotten (9:5), so that's not his hope." },
        { text: "While you live there's hope; death ends it.", why: "Right. Even a despised living dog beats a noble dead lion. Life still holds choices, joy and work (9:7–10)." },
        { text: "Animals and people share the same hope after death.", why: "He's comparing a living dog and a dead lion, not teaching about animals' hope." },
      ],
      answer: 2,
    },
    {
      id: "e5q2",
      q: "9:7 gives a reason to eat your bread with joy. What is it?",
      options: [
        { text: "God has already accepted your works.", why: "Right. Joy rests on God's acceptance, not on earning it first." },
        { text: "Food is scarce, so eat while you can.", why: "Scarcity isn't mentioned; the reason is God's acceptance." },
        { text: "The gods have kept eternal life for themselves.", why: "That's Siduri's reason in Gilgamesh, not the Preacher's." },
        { text: "Feasting makes the poor forget their troubles.", why: "He commands joy for the reader, not as a distraction for the poor." },
      ],
      answer: 0,
    },
    {
      id: "e5q3",
      q: "\"Time and chance happen to them all\" (9:11). What follows from that, taken with 9:10?",
      options: [
        { text: "Effort is pointless, since chance decides everything.", why: "9:10 says do it \"with your might\", so effort isn't pointless." },
        { text: "Only the fast and strong should bother competing.", why: "He says even they don't always win." },
        { text: "God rewards whoever works hardest, without fail.", why: "9:11 says the opposite: results aren't guaranteed." },
        { text: "Give it everything, but hold the results loosely.", why: "Right. Work with all your might (9:10), knowing skill doesn't guarantee the outcome (9:11)." },
      ],
      answer: 3,
    },
    {
      id: "e5q4",
      q: "What happened to the poor wise man who saved the city (9:15)?",
      options: [
        { text: "He was made king in place of the old ruler.", why: "That's closer to 4:13–14; here he wasn't rewarded at all." },
        { text: "Nobody remembered him.", why: "Right. \"Yet no man remembered that same poor man.\" Wisdom saved the city, but the wise man was forgotten." },
        { text: "He was honoured with a statue in the city gate.", why: "No honour is mentioned; that's the point of the story." },
        { text: "The besieging king took him away as an adviser.", why: "Nothing like that is in the story." },
      ],
      answer: 1,
    },
    {
      id: "e5q5",
      q: "\"Dead flies cause the oil of the perfumer to produce an evil odor\" (10:1). What's the lesson?",
      options: [
        { text: "Perfume makers must work in clean places.", why: "It's a picture, not a rule for perfumers." },
        { text: "Wise people should avoid expensive things.", why: "The perfume isn't the problem; the flies are." },
        { text: "A little folly can spoil a lot of wisdom and honour.", why: "Right. One small foolish act can ruin a good name built over years." },
        { text: "Flies were unclean, so the oil had to be thrown out.", why: "Purity laws aren't the point; the verse draws its own lesson about folly." },
      ],
      answer: 2,
    },
    {
      id: "e5q6",
      q: "How is 9:7–9 different from the alewife Siduri's similar advice to Gilgamesh?",
      options: [
        { text: "The Preacher grounds joy in God's gift and acceptance.", why: "Right. Siduri says the gods kept life for themselves, so enjoy what's left. The Preacher says God has accepted your works and gives your portion." },
        { text: "The Preacher forbids wine, while Siduri allows it.", why: "9:7 says \"drink your wine with a merry heart\"." },
        { text: "Siduri praises marriage, but the Preacher doesn't.", why: "9:9 says \"live joyfully with the wife whom you love\"." },
        { text: "The Preacher's version is a later copy of the epic.", why: "Scholars debate borrowing; the clear difference is the role of God." },
      ],
      answer: 0,
    },
  ],
  reflect: [
    "9:10 says \"whatever your hand finds to do, do it with your might\". What's in your hands this week that deserves your full effort?",
    "Where are you trusting your own skill or effort (9:11) as if it guarantees the result? What would holding it loosely look like?",
    "Is there a \"dead fly\" (10:1), a small habit or folly, that's spoiling something good in your life?",
  ],
  sources: [
    { title: "Carpe Diem: Gilgamesh and Ecclesiastes 9:7–9 (Biblical Archaeology Society)", url: "https://library.biblicalarchaeology.org/sidebar/carpe-diem-seize-the-day" },
    { title: "N. Samet, The Gilgamesh Epic and the Book of Qohelet: A New Look (Biblica 96, 2015)", url: "https://www.bsw.org/biblica/vol-96-2015/the-gilgamesh-epic-and-the-book-of-qohelet-a-new-look/594/article-p377.html" },
    { title: "\"A little bird told me\": meaning and origin (Phrase Finder)", url: "https://www.phrases.org.uk/meanings/a-little-bird-told-me.html" },
    { title: "World English Bible (public domain)", url: "https://ebible.org/web/" },
  ],
};
