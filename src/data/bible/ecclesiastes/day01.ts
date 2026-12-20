import type { BibleStudy } from "../types";

// Ecclesiastes 1–2. Facts checked 19 Dec 2026: "under the sun" = 29 times and "vanity" = 33 times in the
// WEB text (counted from the text in this repo); hevel 38 times (BibleProject guide); Persian loanwords
// pardes (2:5) and pitgam (8:11) and the dating debate (New Oxford Annotated Bible note; Word & World 2023);
// the canon debate (Mishnah Yadayim 3:5); Hemingway's title and epigraph (Ecclesiastes 1:4–7).

export const ECCL_1: BibleStudy = {
  id: "ecclesiastes-1-2",
  bookId: "ecclesiastes",
  book: "Ecclesiastes",
  day: 1,
  chapters: [1, 2],
  title: "Smoke: the king who tried everything",
  hook: "A king with unlimited money, wisdom and time runs the biggest experiment in history: can anything under the sun make life last and add up? His answer, in one Hebrew word, is \"smoke\". And then, in the last three verses of chapter 2, something surprising happens.",
  warmup: [
    {
      id: "e1w1",
      q: "Before you read: the book's Hebrew name is Qohelet. What do you think it means?",
      options: [
        { text: "\"The king\", since the author once ruled Israel.", why: "He calls himself a king (1:12), but that isn't what Qohelet means." },
        { text: "\"One who gathers\" people: a convener.", why: "Qohelet comes from qahal, \"assembly\". It's someone who gathers people, and so speaks to them: hence \"the Preacher\" or \"the Teacher\". The Greek translation, Ekklesiastes, is related to ekklesia, the word the New Testament uses for the church." },
        { text: "\"The wise one\", from the Hebrew word for wisdom.", why: "Wisdom is his topic, but the word for wisdom is chokmah. Qohelet comes from a different root." },
        { text: "\"Son of David\", a royal family title.", why: "1:1 calls him the son of David, but that's a separate description, not the meaning of Qohelet." },
      ],
      answer: 1,
    },
    {
      id: "e1w2",
      q: "Guess: \"Vanity of vanities, all is vanity\" (1:2). What picture does the Hebrew word behind \"vanity\" give?",
      options: [
        { text: "A mirror: people admiring themselves.", why: "That's the modern English sense of vanity (pride in looks), not the Hebrew." },
        { text: "An empty jar: hollow, nothing within.", why: "Close in spirit, but not the picture the Hebrew uses." },
        { text: "Breath or vapour: real, but soon gone.", why: "The word is hevel: breath, vapour, smoke. You can see it, but you can't grab it, and it doesn't last. Keep that picture in mind as you read." },
        { text: "Wind blowing sand across a desert.", why: "Wind appears in the book (\"chasing after wind\"), but the word in 1:2 is a different picture." },
      ],
      answer: 2,
    },
  ],
  lookFor: [
    "Who is speaking? Notice where the book talks about \"the Preacher\" (1:2) and where the Preacher says \"I\" (1:12 onward).",
    "Count the times you see \"under the sun\" and \"vanity\". Why does he keep repeating them?",
    "Chapter 2 is a list of experiments. Name each one, and how each ends.",
    "Read 2:24–26 slowly. Does it sound like the rest of the two chapters?",
  ],
  notes: [
    { ref: "1:1", text: "\"Son of David, king in Jerusalem\": Solomon fits, but notice he's never named. Keep that in mind for 1:16." },
    { ref: "1:2", text: "\"Vanity of vanities\" is a Hebrew superlative, like \"song of songs\" or \"holy of holies\": the most vapour-like vapour. The same line returns in 12:8, framing the whole book." },
    { ref: "1:3", text: "\"Gain\" is yitron, a business word: profit, what's left over after costs. It appears only in Ecclesiastes in the Bible. His question is an accountant's: when the books close, what's left?" },
    { ref: "1:5", text: "Hemingway took the title of his first novel, The Sun Also Rises (1926), from this verse; his epigraph quotes 1:4–7." },
    { ref: "1:9", text: "\"No new thing under the sun.\" Hold this beside Isaiah 43:19 and Revelation 21:5 (see Cross references)." },
    { ref: "1:12", text: "\"I … was king\": past tense. Some read this as an old king looking back; others as a sign of a literary persona." },
    { ref: "1:14", text: "\"Chasing after wind\" (re'ut ruach): trying to herd the wind. In this translation you'll meet \"chasing after wind\" 8 times." },
    { ref: "1:16", text: "\"Above all who were before me in Jerusalem\": before Solomon, only David ruled from Jerusalem. One of the reasons many readers think the \"king\" is a role the author takes on." },
    { ref: "1:18", text: "More wisdom, more grief: the opposite of what Proverbs mostly promises (compare Proverbs 3:13)." },
    { ref: "2:5", text: "\"Parks\" is pardes, a word borrowed from Persian, the same word behind our \"paradise\". It's a key piece of the debate about when the book was written." },
    { ref: "2:8", text: "The last phrase is a puzzle: the Hebrew (shiddah weshiddot) is found nowhere else. The WEB says \"musical instruments\"; many modern versions say \"a harem\" or \"concubines\". Translators are guessing from context." },
    { ref: "2:14", text: "The wise have eyes in their head; the fool walks in darkness. Wisdom is better, yet the same death comes to both (2:15–16)." },
    { ref: "2:18", text: "He'll leave everything to someone who may be a fool. Solomon's son Rehoboam split the kingdom (1 Kings 12): many readers hear an echo." },
    { ref: "2:24", text: "The first of several \"enjoy it\" passages (also 3:12–13, 3:22, 5:18–20, 8:15, 9:7–10, 11:7–10). The tone turns: eating, drinking and good work are \"from the hand of God\"." },
  ],
  study: [
    {
      heading: "Who's talking? Two voices",
      body: "Read 1:1–2 again. Someone is talking **about** \"the Preacher\" (Hebrew Qohelet). From 1:12 the Preacher talks for himself: \"I, the Preacher…\". At the very end (12:9–14) the outside voice returns. So the book has a **frame**: a narrator introduces Qohelet, lets him speak at length, then closes with a verdict. Keep asking: is this Qohelet speaking, or the narrator? It changes how you read the bleak lines.",
    },
    {
      heading: "Solomon, or someone wearing his crown?",
      body: "The book hints at Solomon (son of David, king, wise, rich) but never names him. Two main views:\n- **Traditional:** Solomon wrote it, perhaps late in life, looking back (Jewish and Christian tradition for many centuries).\n- **Many modern scholars:** a later teacher writes *as* a Solomon-like king to test the good life at its richest. Reasons given: late Hebrew, Persian loanwords such as *pardes* (2:5) and *pitgam* (8:11), and lines like 1:16 (\"all who were before me in Jerusalem\") that sit oddly with Solomon, who had only David before him there. Most of these scholars date it somewhere around 450–250 BC.\n\nEither way, the point of the royal \"I\" is the same: if a king with everything can't make life add up, nobody can.",
    },
    {
      heading: "Chapter 1: the poem of things that go round",
      body: "1:4–11 is a poem of cycles: generations come and go, the sun rises and hurries back, the wind circles, rivers run into a sea that never fills. Everything moves; nothing arrives. Then he turns to people: the eye never has enough seeing, there's nothing new, and nobody remembers (1:11).\n\nThe question in 1:3 is the key to the whole book: **what's the yitron, the profit left over, from all our work under the sun?** Notice \"under the sun\": it means life as we see it, here, on earth, from our level. The phrase appears 29 times in this book. Qohelet is deliberately looking at life from ground level.",
    },
    {
      heading: "Chapter 2: the great experiment",
      body: "Qohelet tests every route to a full life:\n1. **Pleasure and laughter** (2:1–2): hevel.\n2. **Wine, while keeping his mind on wisdom** (2:3).\n3. **Great projects:** houses, vineyards, gardens and parks, pools, staff, herds, silver and gold, singers (2:4–8). Compare 1 Kings 10 on Solomon's wealth.\n4. **Fame and achievement:** \"I became great\" (2:9).\n5. **Wisdom against folly** (2:12–17): wisdom is better, like light over darkness, but wise and fool die alike and are both forgotten.\n6. **Leaving a legacy** (2:18–23): he must leave it all to someone who didn't work for it, who may be a fool.\n\nHis verdict on each: hevel, and chasing after wind. He even says \"I hated life\" (2:17). This is raw honesty, and the Bible keeps it.",
    },
    {
      heading: "The turn: 2:24–26",
      body: "Then, suddenly: \"There is nothing better for a man than that he should eat and drink, and make his soul enjoy good in his labor. This also I saw, that it is **from the hand of God**.\" God has barely been mentioned so far. Now he appears as the **giver**. The things that can't be *held* (life is vapour) can still be *received* (as a gift).\n\nThis is the first of about seven \"enjoy\" passages in the book. Some readers hear resignation (\"you might as well eat\"); others hear the book's real message: stop trying to squeeze lasting profit out of life, and receive each day from God with thanks. Where do you land after reading 2:24–26?",
    },
    {
      heading: "Why is this book in the Bible?",
      body: "People have asked that for a long time. The Mishnah (around AD 200) records a debate among rabbis over whether Ecclesiastes was holy Scripture: the School of Shammai said no, the School of Hillel said yes, and Hillel's view won. Its honesty about death, unfairness and boredom troubled some readers. Others found it exactly what faith needs: a book that doesn't pretend. Jewish communities read it at Sukkot, the Feast of Booths, a harvest festival of living in temporary shelters, which fits a book about life as a breath.",
    },
    {
      heading: "Reading it as a Christian",
      body: "The New Testament picks up Qohelet's themes. Paul says creation was \"subjected to futility\" (Romans 8:20); in the Greek Old Testament, that word, mataiotes, is the same one used for \"vanity\" in Ecclesiastes. James calls life \"a vapor\" (James 4:14). Jesus' parable of the rich fool (Luke 12:16–21) reads like a sermon on Ecclesiastes 2:18–21. Many Christian readers see the book as the honest \"under the sun\" diagnosis that the resurrection answers (1 Corinthians 15:58: \"your labor is not in vain in the Lord\"). Read Ecclesiastes on its own terms first, though: its questions are real.",
    },
  ],
  words: [
    {
      word: "Vanity",
      hebrew: "הֶבֶל",
      translit: "hevel", at: "1:2",
      body: "Breath, vapour, smoke. Used 38 times in Ecclesiastes. English Bibles try \"vanity\" (KJV, WEB), \"meaningless\" (NIV), \"futile\", or keep the picture: \"vapour\", \"breath\". Hevel is real (you can see your breath on a cold morning) but you can't hold it and it doesn't last. Its range covers fleeting, puzzling and absurd. Fun link: Abel, the brother killed in Genesis 4, is Hevel in Hebrew: the first life in the Bible that ended like a breath.",
    },
    {
      word: "Gain, profit",
      hebrew: "יִתְרוֹן",
      translit: "yitron", at: "1:3",
      body: "What's left over: profit, surplus. A business word found only in Ecclesiastes in the Bible. Qohelet's question (1:3) is: after everything, what's in the account?",
    },
    {
      word: "The Preacher",
      hebrew: "קֹהֶלֶת",
      translit: "Qohelet", at: "1:1",
      body: "From qahal, \"assembly\": one who gathers people and speaks to them. Translated \"the Preacher\" (KJV, WEB) or \"the Teacher\" (NIV). The Greek title Ekklesiastes gives us \"Ecclesiastes\", related to ekklesia, \"assembly\" or \"church\".",
    },
    {
      word: "Parks",
      hebrew: "פַּרְדֵּס",
      translit: "pardes", at: "2:5",
      body: "A walled park or orchard, borrowed from Old Persian. It appears only three times in the Hebrew Bible (Nehemiah 2:8, Song of Songs 4:13, Ecclesiastes 2:5). The Greek translation, paradeisos, became our \"paradise\", the word Jesus uses in Luke 23:43.",
    },
  ],
  crossRefs: [
    { ref: "Psalm 39:5-6", at: "1:2", note: "David: \"Surely every man stands as a breath\" (the same word, hevel). People heap up riches without knowing who will gather them, the same worry as Ecclesiastes 2:18." },
    { ref: "Psalm 144:4", at: "1:2", note: "\"Man is like a breath. His days are like a shadow that passes away.\"" },
    { ref: "James 4:14", at: "1:2", note: "\"What is your life? For you are a vapor that appears for a little time, and then vanishes away.\" The New Testament's hevel." },
    { ref: "Romans 8:20-21", at: "1:2", note: "Creation \"subjected to vanity\": in the Greek Old Testament, the word Ecclesiastes uses. But Paul adds hope: it will be set free." },
    { ref: "Isaiah 43:19", at: "1:9", note: "\"Behold, I will do a new thing.\" Set against Ecclesiastes 1:9: God promises what life under the sun can't produce." },
    { ref: "Revelation 21:5", at: "1:9", note: "\"Behold, I am making all things new.\" The Bible's final answer to \"nothing new under the sun\"." },
    { ref: "1 Kings 10:23", at: "2:9", note: "Solomon \"exceeded all the kings of the earth in riches and in wisdom\": the background to the king's experiment in Ecclesiastes 2." },
    { ref: "Luke 12:20", at: "2:18", note: "The rich fool: \"The things which you have prepared, whose will they be?\" The question of Ecclesiastes 2:18–21." },
    { ref: "1 Timothy 6:17", at: "2:24", note: "God \"richly provides us with everything to enjoy\": the same note as Ecclesiastes 2:24." },
    { ref: "1 Corinthians 15:58", at: "1:3", note: "\"Your labor is not in vain in the Lord\": Paul's answer to \"what profit is there?\"" },
  ],
  didYouKnow: [
    "\"Under the sun\" appears 29 times in Ecclesiastes (WEB). It's the book's signature phrase: it sets the lens for everything Qohelet observes.",
    "Hemingway's The Sun Also Rises (1926) takes its title from 1:5 and quotes 1:4–7 at the front of the book.",
    "\"There is nothing new under the sun\" (1:9) is one of the Bible's most quoted lines in everyday English.",
    "The rabbis of the Mishnah debated whether Ecclesiastes belonged in Scripture at all; the School of Hillel's \"yes\" won.",
    "The Hebrew for \"parks\" in 2:5, pardes, is the source of our word \"paradise\".",
  ],
  videos: [
    { youtubeId: "VeUiuSK81-0", title: "Overview: Ecclesiastes", channel: "BibleProject", length: "8:02", note: "The whole book in 8 minutes: hevel, the frame narrator, and why the book ends with \"fear God\". Watch it today; it maps the next five days." },
  ],
  quiz: [
    {
      id: "e1q1",
      q: "1:16 says the king had more wisdom than \"all who were before me in Jerusalem\". Why do many readers find that line significant?",
      options: [
        { text: "Only David ruled there before Solomon, so it fits a persona.", why: "\"All\" the kings before Solomon in Jerusalem is just one, David. Many read this, with other clues, as a later author speaking in a Solomon-like voice. Others reply it could include earlier non-Israelite rulers of Jerusalem." },
        { text: "It proves Solomon wrote it, since only a king could say it.", why: "It's actually one of the lines that make some readers doubt direct authorship, because it fits Solomon awkwardly." },
        { text: "It shows the author was a priest serving in the Jerusalem temple.", why: "The verse is about kings and wisdom, not priests or the temple." },
        { text: "It's a later scribe's note copied into the text by mistake.", why: "There's no manuscript evidence for that; the line is part of the king's speech." },
      ],
      answer: 0,
    },
    {
      id: "e1q2",
      q: "What does \"under the sun\" most likely signal each time Qohelet uses it?",
      options: [
        { text: "That the events happened in daytime, in public, before witnesses.", why: "It isn't about time of day. It's a viewpoint phrase." },
        { text: "That he is speaking of the land of Israel, not other nations.", why: "His observations are universal: generations, sun, wind, all people." },
        { text: "Life seen from ground level, as anyone on earth experiences it.", why: "It sets the lens: what can be observed in this world, by human experience. 29 times he reminds us he's looking from below. The book's frame (12:13–14) brings God's view back in." },
        { text: "That the sun-god worshipped by Israel's neighbours rules the world.", why: "Nothing in the book points to sun worship; the sun in 1:5 is part of creation's endless cycle." },
      ],
      answer: 2,
    },
    {
      id: "e1q3",
      q: "In 2:12–17 Qohelet says wisdom is better than folly \"as light excels darkness\", then that he hates life. How do those fit together?",
      options: [
        { text: "He changed his mind halfway and judged wisdom worthless after all.", why: "He never takes back that wisdom is better; he says it can't beat death." },
        { text: "Wisdom is better, yet it can't stop death or being forgotten.", why: "Both are true for him at once: wisdom gives sight (2:14), but the wise die like fools and are forgotten (2:16). The tension, not a tidy answer, is the point." },
        { text: "\"Hating life\" is sarcasm, meant to make readers love life more.", why: "Nothing in the passage reads as sarcasm; it's a real lament." },
        { text: "The two lines come from two authors stitched into one passage.", why: "A theory you could argue, but the passage reads as one mind wrestling with both truths." },
      ],
      answer: 1,
    },
    {
      id: "e1q4",
      q: "The last phrase of 2:8 is translated \"musical instruments\" (WEB, KJV) and \"a harem\" or \"concubines\" (many modern versions). Why?",
      options: [
        { text: "The KJV translators softened a word they found embarrassing.", why: "A common guess, but the real issue is that the Hebrew words appear nowhere else." },
        { text: "Hebrew manuscripts of Ecclesiastes disagree at this point.", why: "The problem isn't a different text; it's an unknown word in the same text." },
        { text: "Modern translators follow the Greek Septuagint instead of the Hebrew.", why: "The ancient translations also struggled here; following them doesn't settle it." },
        { text: "The Hebrew words occur only here, so translators infer from context.", why: "Shiddah weshiddot is found nowhere else in the Hebrew Bible. With no other examples, translators judge from context (\"delights of the sons of men\") and related languages, and they reach different answers." },
      ],
      answer: 3,
    },
    {
      id: "e1q5",
      q: "What changes in 2:24–26 compared with the rest of chapters 1–2?",
      options: [
        { text: "God enters as the giver: enjoying food and work is from His hand.", why: "God has barely appeared until now. Here the same daily things that can't be held as profit are received as a gift. It's the first of several \"enjoy\" passages." },
        { text: "Qohelet decides pleasure is the meaning of life after all.", why: "He already tested pleasure and called it hevel (2:1–2). Here it's enjoyment received from God, not pleasure as the goal." },
        { text: "He announces that the righteous will be rewarded with long life.", why: "He doesn't promise long life here; later he notes the righteous sometimes die young (7:15)." },
        { text: "He returns to his opening poem about the sun and wind.", why: "The nature poem was 1:4–7; 2:24–26 is about eating, work and God's gift." },
      ],
      answer: 0,
    },
    {
      id: "e1q6",
      q: "Paul writes that creation was \"subjected to vanity\" (Romans 8:20). Why is that link to Ecclesiastes more than a coincidence?",
      options: [
        { text: "Paul quotes Ecclesiastes 1:2 word for word in that verse.", why: "He doesn't quote it directly; the link is a shared word." },
        { text: "Paul's Greek word is the Septuagint's word for hevel.", why: "The Septuagint translates hevel with mataiotes, and Paul uses mataiotes in Romans 8:20. Readers who knew the Greek Old Testament would hear Ecclesiastes, and Paul adds hope: creation will be set free." },
        { text: "Paul names Solomon as the author of Ecclesiastes there.", why: "Paul never mentions Ecclesiastes or Solomon in Romans 8." },
        { text: "Both books were written by the same group of Jerusalem scribes.", why: "There's no such claim; centuries separate them." },
      ],
      answer: 1,
    },
  ],
  reflect: [
    "Where in your own life are you chasing \"yitron\": a profit or result you hope will finally make the effort add up?",
    "Qohelet tested pleasure, projects, wisdom and legacy. Which of these pulls on you most right now, and what would \"hevel\" mean for it?",
    "Write one ordinary thing from today you can receive as a gift \"from the hand of God\" (2:24).",
  ],
  sources: [
    { title: "BibleProject guide: Ecclesiastes (hevel used 38 times)", url: "https://bibleproject.com/guides/book-of-ecclesiastes/" },
    { title: "Mishnah Yadayim 3:5: the debate over Ecclesiastes (L. H. Schiffman)", url: "https://cojs.org/Mishnah_Yadayim_3-5-_The_Debate_Over_the_Biblical_Canon/" },
    { title: "Persian loanwords pardes and pitgam and the date of Qohelet (Word & World, 2023)", url: "https://wordandworld.luthersem.edu/wp-content/uploads/pdfs/36-4_Winter_2023_Word_and_World/Making%20a%20Case%20for%20a%20Diasporic%20Location%20for%20Qohelet%20through%20Persian%20Loanwords.pdf" },
    { title: "pardes in the Hebrew Bible (Brown-Driver-Briggs via Bible Hub)", url: "https://biblehub.com/hebrew/6508.htm" },
    { title: "World English Bible (public domain)", url: "https://ebible.org/web/" },
  ],
};
