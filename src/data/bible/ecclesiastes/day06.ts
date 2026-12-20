import type { BibleStudy } from "../types";

// Ecclesiastes 11–12 (Arun asked for these first, 20 Dec 2026). Facts checked 20 Dec 2026:
// - Talmud Shabbat 151b–152a reads 12:3–6 as the ageing body (ribs/flanks, thighs, teeth, eyes; almond tree, silver cord…).
// - Mishnah Avot 3:1 (Akavya ben Mahalalel: "where you came from, where you are going, before whom you will give account");
//   Kohelet Rabbah links it to 12:1's "your Creator" read as borekha / be'erkha / bor'akha (your Creator, your well, your pit).
// - In public Jewish reading, 12:13 is repeated after 12:14 so the book ends on a positive note (same custom for Isaiah, the
//   Twelve and Lamentations; Masoretic memory word, see Keil & Delitzsch; Rashi).
// - Many modern scholars see 12:9–14 as an epilogue by a second voice (e.g. Weeks, Durham); others read it as fitting the book.
// - NET Bible note: "remember" in 12:1 is spelled out by "fear God and keep his commandments" in 12:13.

export const ECCL_6: BibleStudy = {
  id: "ecclesiastes-11-12",
  bookId: "ecclesiastes",
  book: "Ecclesiastes",
  day: 6,
  chapters: [11, 12],
  title: "Cast your bread, remember your Creator",
  hook: "The book ends with an invitation, not a shrug. Take risks and be generous, because you can't know the future. Enjoy being young, and remember your Creator before old age arrives. Then a narrator steps in with the last word: fear God and keep His commandments.",
  warmup: [
    {
      id: "e6w1",
      q: "Before you read: Ecclesiastes 12:3–5 describes a house where the guards tremble, the grinders stop and the windows go dark. What do you think it's really about?",
      options: [
        { text: "A city falling to an enemy army in war.", why: "It sounds like a siege, but the details (grinders few, almond blossom, desire failing) point elsewhere." },
        { text: "A human body growing old, part by part.", why: "Right, in the classic reading. The Talmud (Shabbat 152a) matches the images to body parts: teeth are the grinders, eyes are the windows. Read it with that in mind." },
        { text: "The temple in Jerusalem being destroyed.", why: "Nothing in the passage names the temple; its images are domestic and bodily." },
        { text: "A farm failing after a long drought.", why: "There's rain in 12:2, and the details describe people, not crops." },
      ],
      answer: 1,
    },
    {
      id: "e6w2",
      q: "Guess: when Jewish communities read Ecclesiastes aloud, what do they do at the very end?",
      options: [
        { text: "They skip the last verse because it's too harsh.", why: "Nothing is skipped; the last verse is read in full." },
        { text: "They read the first verse again to close the circle.", why: "Close in spirit, but it's a different verse that's repeated." },
        { text: "They read verse 13 again after verse 14.", why: "Right. So the reading doesn't end on judgment and \"evil\", verse 13 (\"fear God and keep his commandments\") is repeated. The same is done for Isaiah, the Twelve Prophets and Lamentations." },
        { text: "They end with a blessing taken from the Psalms.", why: "The custom uses the book's own verse 13, not a psalm." },
      ],
      answer: 2,
    },
  ],
  lookFor: [
    "Chapter 11 keeps saying \"you don't know\". Count how many times, and notice what he tells you to do anyway.",
    "Watch light and darkness: from \"the light is sweet\" (11:7) to sun, moon and stars going dark (12:2).",
    "In 12:3–6, try matching each picture to a part of an ageing body.",
    "Notice where \"the Preacher\" stops speaking and someone else talks about him (12:9).",
  ],
  notes: [
    { ref: "11:1", text: "\"Cast your bread on the waters\": two main readings. Be generous, even when a return looks unlikely (the traditional Jewish and Christian reading). Or invest in sea trade: send out your goods and they'll come back with profit. Either way: let go, and trust." },
    { ref: "11:2", text: "\"Seven, yes, even eight\": a Hebrew way of saying \"plenty, and then some\" (compare Proverbs 30:15–31). Spread your giving or investing, because you don't know what trouble is coming." },
    { ref: "11:4", text: "The farmer who waits for perfect weather never plants. Uncertainty is no excuse to do nothing." },
    { ref: "11:5", text: "\"The way of the wind\" is ruach again: wind or spirit. And \"how the bones grow in the womb\". Compare Jesus in John 3:8 and Psalm 139:13." },
    { ref: "11:6", text: "Morning and evening, keep sowing. You don't know which will grow, \"or whether they both will be equally good\". Not knowing is a reason to work, not to wait." },
    { ref: "11:7", text: "\"Truly the light is sweet.\" After the long search, one of the gentlest lines in the book." },
    { ref: "11:8", text: "Enjoy every year, and remember the dark days are many. Joy and realism together." },
    { ref: "11:9", text: "Rejoice, follow your heart and your eyes, \"but know that for all these things God will bring you into judgment\". Not a threat against joy: an invitation to enjoy life as someone who answers to God." },
    { ref: "11:10", text: "\"Youth and the dawn of life are vanity\": hevel, here meaning brief, like breath. \"Dawn of life\" (shacharut) is a rare word: it may come from \"dawn\" or from \"black\", as in black hair. Hold onto that before 12:5." },
    { ref: "12:1", text: "\"Remember your Creator\" (bore'ekha). The rabbis heard three words in one: your Creator, your well (your origin) and your pit (your grave). Mishnah Avot 3:1 builds on this: know where you came from, where you're going, and before whom you'll give account." },
    { ref: "12:2", text: "Lights going out and clouds after rain: the gloom of old age, or of death itself. Compare the light that was \"sweet\" in 11:7." },
    { ref: "12:3", text: "The classic reading: keepers of the house = arms (or ribs); strong men = legs; grinders = teeth (\"because they are few\"); those who look out of the windows = eyes." },
    { ref: "12:4", text: "Doors shut, the grinding sound low, waking at a bird's call, the \"daughters of music\" brought low: often read as poor hearing, light sleep and a fading voice." },
    { ref: "12:5", text: "Afraid of heights and of the road; the almond tree blossoms (often read as white hair); the grasshopper drags itself along; desire fails. Then: man goes to \"his everlasting home\" and the mourners walk the streets." },
    { ref: "12:6", text: "Four pictures of a life ending: a silver cord snapped, a golden bowl (lamp) broken, a jar smashed at the spring, a wheel broken at the well. Precious things, suddenly beyond repair." },
    { ref: "12:7", text: "\"The dust returns to the earth as it was, and the spirit returns to God who gave it.\" The reverse of Genesis 2:7, and the book's answer to the \"who knows?\" of 3:21." },
    { ref: "12:8", text: "\"Vanity of vanities\": the same words as 1:2. The Preacher's voice closes where it opened." },
    { ref: "12:9", text: "Now someone speaks ABOUT the Preacher: he was wise, taught the people, and arranged many proverbs. This is the frame narrator from 1:1–2." },
    { ref: "12:11", text: "Wise words are \"goads\" (sharp sticks for steering oxen: they sting) and \"nails well fastened\" (they stay put). Given \"from one shepherd\": many read this as God." },
    { ref: "12:12", text: "\"Of making many books there is no end; and much study is a weariness of the flesh.\" A warning from a book about books." },
    { ref: "12:13", text: "\"The end of the matter\": fear God and keep his commandments. The Hebrew ends literally \"for this is all of man\": not just our duty, but what a human being is for." },
    { ref: "12:14", text: "Every work, even hidden ones, good or evil, will be judged. So what we do under the sun isn't hevel in God's sight: it counts." },
  ],
  study: [
    {
      heading: "Live boldly in an uncertain world (11:1–6)",
      body: "Chapter 11 keeps saying **\"you don't know\"**: what evil will come (11:2), the way of the wind or how a baby grows (11:5), which seed will prosper (11:6). Earlier in the book, not knowing led to frustration. Here it leads to **action**:\n- Cast your bread on the waters: be generous, take the risk (11:1).\n- Spread it out to seven, even eight (11:2).\n- Don't wait for perfect weather (11:4).\n- Sow in the morning and keep going in the evening (11:6).\n\nThe point: you can't control outcomes, so don't freeze. Work, give and trust God, \"who does all\" (11:5).",
    },
    {
      heading: "Enjoy your youth, as someone who answers to God (11:7–10)",
      body: "\"Truly the light is sweet.\" The Preacher who said \"I hated life\" (2:17) now tells the young to rejoice, follow their heart, and enjoy what their eyes see (11:9). He isn't contradicting himself: joy was always \"from the hand of God\" (2:24).\n\nThe \"but\" in 11:9 matters: \"God will bring you into judgment\". That isn't a warning against joy. It's a frame for it: enjoy life fully, as someone who will give an account. Then 11:10: put away sorrow and evil, because youth is hevel, a breath. It doesn't last, so don't waste it.",
    },
    {
      heading: "The poem of old age (12:1–7)",
      body: "\"Remember your Creator in the days of your youth, before the evil days come.\" Then comes one of the most beautiful and haunting poems in the Bible. Three readings, which can work together:\n1. **The ageing body** (the classic Jewish and Christian reading; the Talmud, Shabbat 152a): trembling arms, bent legs, few teeth, dim eyes, poor hearing, light sleep, white hair, failing desire.\n2. **A great house in decline**: servants trembling, the mill falling silent, the shutters closed, a household in mourning.\n3. **Death and the funeral**: the mourners in the streets (12:5), the cord snapping, the bowl broken (12:6).\n\nIt ends with Genesis in reverse: dust to the earth, spirit to God who gave it (12:7; compare Genesis 2:7). The \"who knows?\" of 3:21 gets its answer here.",
    },
    {
      heading: "The frame closes (12:8–10)",
      body: "\"Vanity of vanities,\" says the Preacher. \"All is vanity!\" The exact words of 1:2. The Preacher's voice ends where it began.\n\nThen a different voice speaks about him: he was wise, taught the people, weighed and arranged many proverbs, and looked for words that were both pleasing and true (12:9–10). This is the narrator who introduced him in 1:1. Remember Day 1: the book has two voices. Many modern scholars think 12:9–14 was written by someone else (an editor or a student). Others think the same author wrote the frame on purpose. Either way, the narrator is telling us how to read everything before it.",
    },
    {
      heading: "Goads and nails (12:11–12)",
      body: "Wise words are like **goads**: sharp sticks that prod oxen in the right direction. They sting. Ecclesiastes certainly does. They're also like **nails well fastened**: once in, they hold. And they come \"from one shepherd\", which many read as God himself (compare Psalm 23:1).\n\nThen a warning: \"of making many books there is no end; and much study is a weariness of the flesh\" (12:12). Not anti-learning, but a limit: you'll never finish reading. At some point, stop searching and live by what you know.",
    },
    {
      heading: "The whole of man (12:13–14)",
      body: "\"This is the end of the matter. All has been heard. **Fear God and keep his commandments; for this is the whole duty of man.**\" The Hebrew ends literally \"for this is all of man\": not one duty among many, but what a human being is for.\n\nAnd the reason: God will judge every work, even hidden ones (12:14). That changes everything. \"Under the sun\", life looks like hevel. But if God sees and judges every deed, then what we do **counts**. Paul makes the same move: \"your labor is not in vain in the Lord\" (1 Corinthians 15:58, from Day 1).\n\nScholars debate whether this ending tames the book or completes it. Read it next to 3:14, 5:7 and 8:12, where the Preacher himself speaks of fearing God, and you may find it was there all along.",
    },
    {
      heading: "Why the synagogue repeats verse 13",
      body: "When Ecclesiastes is read aloud in synagogue, the reader goes back after the final verse and reads 12:13 again, so the book doesn't end on judgment and \"evil\". The same is done at the end of Isaiah, the Twelve Prophets and Lamentations. It's a small custom with a big message: the last word is \"fear God and keep his commandments\".\n\nEcclesiastes is read at Sukkot, the festival of joy, when families live in temporary shelters. A breath-like life, lived with joy, before God: that's the book in one festival.",
    },
  ],
  words: [
    {
      word: "Your Creator",
      hebrew: "בּוֹרְאֶיךָ",
      translit: "bore'ekha", at: "12:1",
      body: "From bara, \"create\", the verb of Genesis 1:1. The rabbis heard echoes of be'erkha (\"your well\", your origin) and borkha (\"your pit\", your grave). Mishnah Avot 3:1: reflect on where you came from, where you're going, and before whom you'll give account.",
    },
    {
      word: "Fear",
      hebrew: "יְרָא",
      translit: "yera (from yare)", at: "12:13",
      body: "\"Fear God\" (12:13). In the Bible's wisdom books, this fear is deep reverence: taking God seriously enough to live by what he says. \"The fear of Yahweh is the beginning of knowledge\" (Proverbs 1:7). The Preacher uses it before the ending too (3:14, 5:7, 8:12).",
    },
    {
      word: "Dawn of life",
      hebrew: "שַׁחֲרוּת",
      translit: "shacharut", at: "11:10",
      body: "A rare word, found only in 11:10. It may come from shachar (\"dawn\") or shachor (\"black\"), as in the black hair of youth. If it's the second, it sets up the white almond blossom of 12:5: black hair, then white.",
    },
    {
      word: "Goads",
      hebrew: "דָּרְבֹנוֹת",
      translit: "dorvonot", at: "12:11",
      body: "Pointed sticks for driving oxen. The narrator's picture of wise words (12:11): they prod and sting, to keep us moving the right way. In Acts 26:14 the risen Jesus tells Paul it's hard \"to kick against the goads\".",
    },
  ],
  crossRefs: [
    { ref: "Proverbs 11:24", at: "11:1", note: "\"There is one who scatters, and increases yet more.\" The same generous risk as \"cast your bread on the waters\"." },
    { ref: "2 Corinthians 9:6", at: "11:1", note: "\"He who sows sparingly will also reap sparingly.\" Paul's version of 11:1–6." },
    { ref: "John 3:8", at: "11:5", note: "\"The wind blows where it wants to… so is everyone who is born of the Spirit.\" Jesus uses the same double sense of wind and spirit as 11:5." },
    { ref: "Psalm 139:13", at: "11:5", note: "\"You knit me together in my mother's womb.\" What 11:5 says we can't understand, the psalm praises God for." },
    { ref: "Psalm 90:12", at: "12:1", note: "\"Teach us to count our days, that we may gain a heart of wisdom.\" The prayer behind 12:1." },
    { ref: "Genesis 2:7", at: "12:7", note: "God formed man from dust and breathed in the breath of life. 12:7 runs it backwards: dust to earth, spirit to God." },
    { ref: "Deuteronomy 10:12-13", at: "12:13", note: "\"What does Yahweh your God require of you, but to fear Yahweh your God… to keep Yahweh's commandments?\" The same summary as 12:13." },
    { ref: "Micah 6:8", at: "12:13", note: "\"To act justly, to love mercy, and to walk humbly with your God.\" Another one-line \"whole duty\"." },
    { ref: "2 Corinthians 5:10", at: "12:14", note: "\"We must all be revealed before the judgment seat of Christ.\" The New Testament form of 12:14." },
    { ref: "Acts 26:14", at: "12:11", note: "\"It is hard for you to kick against the goads.\" The goad picture from 12:11, spoken to Paul on the road to Damascus." },
  ],
  didYouKnow: [
    "The Talmud (Shabbat 152a) reads the old-age poem line by line as the body: the grinders are teeth, the windows are eyes, the strong men are legs.",
    "When Ecclesiastes is read in synagogue, verse 13 is read again after verse 14, so the book ends on \"fear God and keep his commandments\". Isaiah, the Twelve Prophets and Lamentations get the same treatment.",
    "Mishnah Avot 3:1 (\"know where you came from, where you're going, and before whom you'll give account\") is tied by the rabbis to one word in 12:1: \"your Creator\".",
    "\"Of making many books there is no end\" (12:12) is one of the Bible's most-quoted lines about books and study.",
  ],
  videos: [
    { youtubeId: "VeUiuSK81-0", title: "Overview: Ecclesiastes", channel: "BibleProject", length: "8:02", note: "Watched on Day 1. Worth a second look now: its last part explains the narrator's ending (\"fear God\") that you've just read, and how it frames the whole book." },
  ],
  quiz: [
    {
      id: "e6q1",
      q: "Chapter 11 keeps saying \"you don't know\" (11:2, 5, 6). What does the Preacher tell you to do because of it?",
      options: [
        { text: "Wait until the way ahead is clear before acting.", why: "The opposite: whoever watches the wind won't sow (11:4)." },
        { text: "Keep sowing and giving, since results are unknown.", why: "Right. Not knowing becomes a reason to act: give to seven or eight (11:2), sow morning and evening (11:6), and trust God \"who does all\" (11:5)." },
        { text: "Keep your goods close in case disaster strikes.", why: "He says the reverse: spread it out generously (11:1–2)." },
        { text: "Study the signs in the sky to judge the future.", why: "Watching clouds and wind is exactly what he warns against (11:4)." },
      ],
      answer: 1,
    },
    {
      id: "e6q2",
      q: "11:9 says rejoice and follow your heart, \"but know that for all these things God will bring you into judgment\". How does that \"but\" work?",
      options: [
        { text: "It cancels the joy: really, young people should be sober.", why: "He means the joy (11:7–9) and repeats it; the \"but\" doesn't take it back." },
        { text: "It's a later scribe's correction of a risky verse.", why: "There's no manuscript evidence; it fits the book's own pairing of joy and fearing God." },
        { text: "It frames joy: enjoy life as someone who answers to God.", why: "Right. Joy is a gift from God (2:24), so it's enjoyed before Him. The judgment line gives the joy weight; it doesn't remove it." },
        { text: "It means that pleasure itself will be punished.", why: "He commands the pleasure; judgment is about how we live, not whether we enjoy." },
      ],
      answer: 2,
    },
    {
      id: "e6q3",
      q: "In the classic reading of 12:3, \"the grinders cease because they are few\" refers to what?",
      options: [
        { text: "The servant women who grind grain in a great house.", why: "That's the surface picture; the classic reading looks past it to the body." },
        { text: "Losing teeth in old age, until chewing gets hard.", why: "Right. The Talmud (Shabbat 152a) and most commentators read the grinders as teeth, \"few\" because many are gone." },
        { text: "The mills of a city that's been under siege.", why: "No siege is mentioned; the poem's details are about one person ageing." },
        { text: "A failing harvest leaving little grain to grind.", why: "The poem isn't about crops; \"few\" points to the grinders themselves." },
      ],
      answer: 1,
    },
    {
      id: "e6q4",
      q: "12:7 says \"the dust returns to the earth… and the spirit returns to God who gave it\". Which earlier passage does it answer?",
      options: [
        { text: "3:21: \"who knows whether the spirit of man goes upward?\"", why: "Right. In 3:21 he left it open; here he says the spirit returns to God, echoing Genesis 2:7 in reverse." },
        { text: "1:4: \"one generation goes, and another generation comes.\"", why: "That's about cycles of generations, not where the spirit goes." },
        { text: "2:16: the wise man dies just like the fool.", why: "Related, but 2:16 is about being forgotten, not the spirit's return." },
        { text: "4:2: the dead are better off than the living.", why: "That's a lament about oppression, not a statement about the spirit." },
      ],
      answer: 0,
    },
    {
      id: "e6q5",
      q: "Who speaks in 12:9–14, and why does it matter?",
      options: [
        { text: "The Preacher, adding a last word in the first person.", why: "Notice the third person: \"the Preacher was wise… he taught\" (12:9). Someone is speaking about him." },
        { text: "King David, Solomon's father, giving his blessing.", why: "David isn't mentioned anywhere in the epilogue." },
        { text: "A narrator, telling us how to read the whole book.", why: "Right. The frame voice from 1:1–2 returns, praises the Preacher's wisdom, and gives the verdict: fear God and keep His commandments." },
        { text: "God himself, speaking directly from heaven.", why: "God is spoken about (12:13–14), not speaking; the voice is a human narrator." },
      ],
      answer: 2,
    },
    {
      id: "e6q6",
      q: "The Hebrew of 12:13 ends literally \"for this is all of man\". What does that wording add to \"the whole duty of man\"?",
      options: [
        { text: "That fearing God is only one duty among many others.", why: "The wording points the other way: it's \"all\", not one among many." },
        { text: "That everyone already fears God, whether they know it or not.", why: "It's a command (\"fear God\"), not a claim that everyone does." },
        { text: "That fearing God replaces the joy commended earlier.", why: "Joy and fearing God sit together in the book (11:9, 3:12–14)." },
        { text: "Fearing God is what a person is for, not just a task.", why: "Right. \"This is all of man\": fearing God and keeping His commands is the whole of what it means to be human, the answer to \"what's the profit?\" (1:3)." },
      ],
      answer: 3,
    },
  ],
  reflect: [
    "Where are you \"watching the wind\" (11:4): waiting for certainty before you give, start or commit? What's one seed you could sow this week anyway?",
    "Read 12:1–7 slowly and picture yourself at 80. What do you want to have \"remembered\" before then?",
    "Write 12:13 in your own words. What would \"fear God and keep his commandments\" change in your day tomorrow?",
  ],
  sources: [
    { title: "Talmud, Shabbat 152a: the old-age poem read as the body (Sefaria)", url: "https://www.sefaria.org.il/Shabbat.152a" },
    { title: "Kohelet Rabbah and Rashi on 12:1 (Avot 3:1 and \"your Creator\")", url: "https://hebrewbible.app/en/resources/commentary/Kohelet.12.1" },
    { title: "Keil & Delitzsch: verse 13 repeated in public reading (Isaiah, the Twelve, Lamentations, Ecclesiastes)", url: "https://kwx.liehendr.com/content/wikisource_en_all_maxi_2022-09/A/Page%3A04.BCOT.KD.PoeticalBooks.vol.4.Writings.djvu/2587" },
    { title: "S. Weeks, \"Fear God and keep his commandments\": could Qohelet have said this? (Durham)", url: "https://durham-repository.worktribe.com/OutputFile/1677009" },
    { title: "NET Bible notes on Ecclesiastes 12", url: "https://biblia.com/bible/gs-netbible/Eccles.%2012" },
    { title: "World English Bible (public domain)", url: "https://ebible.org/web/" },
  ],
};
