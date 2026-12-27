import type { BibleStudy } from "../types";

// Ecclesiastes 3–4. Facts checked 20 Dec 2026:
// - "a time" (Hebrew 'et) 29 times in 3:1–8 (28 in the 14 pairs of vv. 2–8, plus v. 1); counted in the WEB text too.
// - olam in 3:11: meaning debated (eternity / the future / ignorance), same word as "forever" in 3:14 (NET Bible notes;
//   Reformation Study Bible note on 3:11).
// - The three-ply rope saying (4:12) also appears in the Epic of Gilgamesh (Shaffer 1969; Y. Cohen, Cambridge 2025).
// - "Turn! Turn! Turn!": Pete Seeger set 3:1–8 to music (1959 by most accounts); the Byrds' version reached No. 1 on the
//   Billboard Hot 100 on 4 Dec 1965. Lyrics are not quoted here (copyright).
// No video: none found that explains these two chapters well enough to add. The Day 1 overview covers the whole book.

export const ECCL_2: BibleStudy = {
  id: "ecclesiastes-3-4",
  bookId: "ecclesiastes",
  book: "Ecclesiastes",
  day: 2,
  chapters: [3, 4],
  title: "A time for everything, and no one to comfort",
  hook: "Chapter 3 opens with the most famous poem in the book: a time for every single thing. Then the Preacher looks around and sees courts full of injustice, tears with no comforter, and people working themselves to death out of envy. His answer isn't a theory. It's a friend.",
  warmup: [
    {
      id: "e2w1",
      q: "Before you read: how many times do you think the word \"time\" appears in Ecclesiastes 3:1–8?",
      options: [
        { text: "About 12 times, one for each month of the year.", why: "A nice idea, but the count is much higher." },
        { text: "About 20 times, roughly two per verse.", why: "Close, but the poem is packed tighter than that." },
        { text: "29 times: 14 pairs, plus once in verse 1.", why: "Right. Verses 2–8 hold 14 pairs (28 \"times\"), and verse 1 adds one more. Read it aloud and you'll hear it beat like a drum." },
        { text: "Only 8 times, once at the start of each verse.", why: "Each verse actually holds two pairs, so four \"times\" per verse." },
      ],
      answer: 2,
    },
    {
      id: "e2w2",
      q: "Guess: where else does the idea of a \"three-ply rope\" that won't easily break (4:12) turn up in the ancient world?",
      options: [
        { text: "In the Epic of Gilgamesh, a Babylonian poem.", why: "Right. A very similar saying about a three-ply rope appears in the Gilgamesh epic. Scholars have studied the link since the 1960s." },
        { text: "In Homer's Iliad, at the siege of Troy.", why: "Not that we know of; the close parallel is Mesopotamian." },
        { text: "In the Egyptian Book of the Dead, in a burial spell.", why: "No known parallel there; the saying's twin is in Gilgamesh." },
        { text: "Nowhere else: the Preacher invented the image.", why: "He may have reshaped it, but the saying is older and wider than Israel." },
      ],
      answer: 0,
    },
  ],
  lookFor: [
    "Read 3:1–8 aloud. Notice that each pair covers a whole range, from one end to the other.",
    "In 3:9–15, count how often God is the one doing something. Compare that with chapters 1–2.",
    "Chapter 4 has several \"better than\" sayings. Find each one and ask: better by what measure?",
    "How many times does \"no comforter\" appear in 4:1?",
  ],
  notes: [
    { ref: "3:1", text: "\"Season\" is zeman, a late word for an appointed time, found elsewhere only in late books such as Nehemiah and Esther. \"Time\" is 'et, the word that beats through the whole poem." },
    { ref: "3:2", text: "Birth and death open the list: the two ends of every life. Each pair works like \"from A to Z\", taking in everything between." },
    { ref: "3:5", text: "\"Cast away stones\": readers disagree. It could mean clearing a field before planting (Isaiah 5:2), or wrecking an enemy's field by throwing stones on it (2 Kings 3:19, 25). The Preacher doesn't say." },
    { ref: "3:8", text: "The list ends on \"war\" and \"peace\": it starts with one life and ends with whole nations." },
    { ref: "3:9", text: "The same accountant's question as 1:3: what's the yitron, the profit? Now asked after the poem: if everything has its time, and I can't control the times, what do I gain?" },
    { ref: "3:11", text: "\"Eternity\" is olam. Its meaning here is debated (eternity, the future, even \"what's hidden\"). It's the same word as \"forever\" in 3:14. We sense there's a bigger picture, yet can't see it from beginning to end." },
    { ref: "3:13", text: "The second \"enjoy\" passage (after 2:24): eating, drinking and enjoying your work are \"the gift of God\"." },
    { ref: "3:14", text: "God's work lasts, ours doesn't: \"nothing can be added to it, nor anything taken from it\". Its purpose: \"that men should fear before him\". The book will end on that same note (12:13)." },
    { ref: "3:16", text: "He turns from the poem to the courts: wickedness in the very place of justice." },
    { ref: "3:17", text: "\"A time there\": even judgment has its time. God will judge, though not on our timetable." },
    { ref: "3:19", text: "\"One breath\": the Hebrew is ruach, the same word for breath, spirit and wind. People and animals breathe the same air and die the same death." },
    { ref: "3:21", text: "\"Who knows?\" He leaves the question open. Keep it in mind: 12:7 comes back to it (\"the spirit returns to God who gave it\")." },
    { ref: "4:1", text: "\"They had no comforter\" twice in one verse. The repetition is the point: no one stepped in." },
    { ref: "4:4", text: "A sharp observation: much of our hard work is driven by envy of the neighbour. Hevel again." },
    { ref: "4:5", text: "The lazy man \"folds his hands\" (compare Proverbs 6:10) and \"eats his own flesh\" in the Hebrew: he ruins himself." },
    { ref: "4:6", text: "The balance between 4:4 and 4:5: one handful with quietness beats two handfuls with endless striving. Not laziness, not envy. Enough." },
    { ref: "4:8", text: "A man with no son, no brother, endless work and no enjoyment. He finally asks himself: \"For whom am I doing this?\"" },
    { ref: "4:9", text: "\"Two are better than one\": the answer to 4:8's loneliness. Lifting up, keeping warm, standing back to back." },
    { ref: "4:12", text: "\"A threefold cord is not quickly broken.\" Often read at weddings. Notice the logic: one, then two, then three." },
    { ref: "4:13", text: "A short story: a poor, wise youth rises from prison to replace a foolish old king. Some readers think of Joseph (Genesis 41:14), but no one is named." },
    { ref: "4:16", text: "Even the popular new king will be forgotten by the next crowd. Fame is hevel too." },
  ],
  study: [
    {
      heading: "The poem of times (3:1–8)",
      body: "Fourteen pairs, each with two opposites: born and die, plant and uproot, weep and laugh, war and peace. Together they cover the whole of life. Hebrew poetry often names two ends to mean everything in between (like \"heaven and earth\").\n\nRead it two ways, and notice which one feels true to you:\n- **Comfort:** there's a right time for each thing; life has an order, and God holds it (3:11).\n- **Frustration:** the times come whether we want them or not. We can't choose when to mourn or when to dance, and we can't know the times ahead (3:11b, 3:22).\n\nScholars are split between these two readings. The verses after the poem (3:9–15) lean on both: life has an order, but it's God's order, and we see only a slice of it.",
    },
    {
      heading: "Eternity in the heart (3:9–15)",
      body: "Here God becomes the main actor. **He** gives the burden (3:10), **makes** everything beautiful in its time (3:11), **sets** olam in the heart (3:11), **gives** food and drink and work as gifts (3:13), and **does** what lasts forever (3:14).\n\nVerse 11 is the hinge: \"He has also set eternity in their hearts, yet so that man can't find out the work that God has done from the beginning even to the end.\" We long for the whole picture, and we can't have it. That tension is human, and the Preacher doesn't resolve it. Instead he lands on two responses:\n1. **Enjoy** today's gifts (3:12–13).\n2. **Fear God**, because his work lasts and ours doesn't (3:14).\n\nBoth return at the very end of the book (11:9–12:1 and 12:13).",
    },
    {
      heading: "Injustice, death and the open question (3:16–22)",
      body: "Now the Preacher looks at the courts and finds wickedness where justice should be (3:16). He trusts that God will judge, at His time (3:17). But then he looks at death, and it levels everyone: people and animals share \"one breath\" (ruach), come from dust and return to dust (3:19–20; compare Genesis 3:19).\n\nThen the honest question: \"Who knows\" whether the human spirit goes up? (3:21). He doesn't claim to know, from \"under the sun\". The book's closing chapter will speak again (12:7), and the New Testament speaks of resurrection. But the Preacher lets the question stand, and that honesty is part of why the book is in the Bible.",
    },
    {
      heading: "Tears with no comforter (4:1–3)",
      body: "He sees the oppressed weeping, the oppressors holding the power, and \"no comforter\" for them, twice over. It's so dark that he calls the dead, and even the unborn, better off (4:2–3).\n\nThis is lament, like Job 3 or Jeremiah 20:14–18: honest words from someone who refuses to look away. The Bible doesn't hide it. Many Christian readers hear an answer later in Scripture: \"Comfort, comfort my people\" (Isaiah 40:1), and Jesus promising another Helper, the Spirit (John 14:16, where the Greek word is often translated \"Comforter\").",
    },
    {
      heading: "Envy, laziness and enough (4:4–8)",
      body: "Three portraits:\n- **The envious worker** (4:4): achievement driven by rivalry with the neighbour.\n- **The fool** (4:5): folds his hands and ruins himself.\n- **The lonely rich man** (4:7–8): no son, no brother, endless work, never satisfied.\n\nIn the middle sits the wise line: \"Better is a handful, with quietness, than two handfuls with labor and chasing after wind\" (4:6). Not zero hands (the fool), not two grasping hands (the envious). One open hand: enough, with peace.",
    },
    {
      heading: "Two are better than one (4:9–12)",
      body: "After the lonely man comes the cure: a companion. Four reasons, all practical:\n1. A better return for the work (4:9).\n2. Someone to lift you up when you fall (4:10).\n3. Warmth on a cold night (4:11).\n4. Strength against an attacker (4:12).\n\nThen the twist: \"a threefold cord is not quickly broken\". The same saying appears in the Babylonian Epic of Gilgamesh, so the Preacher may be using a proverb people already knew. Christians often read the third strand as God in a marriage or friendship. That's an application, not what the verse says, but it fits the book's movement from \"alone\" to \"together\".",
    },
    {
      heading: "The popular king, forgotten (4:13–16)",
      body: "A poor, wise youth beats an old king who won't listen to advice. He rises from prison to the throne, and crowds follow him. But the next generation won't care about him either (4:16). Wisdom is better than foolish power, yet even wisdom's fame doesn't last. Hevel.\n\nThe chapter moves from injustice to envy to loneliness to fame. In each one the Preacher asks the same question as 1:3: what lasts?",
    },
  ],
  words: [
    {
      word: "Time",
      hebrew: "עֵת",
      translit: "'et", at: "3:1",
      body: "The ordinary word for a time or occasion: the right moment for something. It beats 29 times through 3:1–8. Alongside it in 3:1 is zeman, \"season\", a late word for an appointed time.",
    },
    {
      word: "Eternity",
      hebrew: "עוֹלָם",
      translit: "olam", at: "3:11",
      body: "Usually \"long duration\", \"forever\" (as in 3:14). In 3:11 its exact sense is debated: eternity, the future, or something hidden. Most translations say \"eternity\": a sense of the big picture, placed in us by God, that we can't fully grasp.",
    },
    {
      word: "Breath, spirit, wind",
      hebrew: "רוּחַ",
      translit: "ruach", at: "3:19",
      body: "One word, three meanings: wind (1:6, 1:14 \"chasing after wind\"), breath (3:19 \"one breath\"), and spirit (3:21, 12:7). Genesis uses the same word for the Spirit of God over the waters (Genesis 1:2).",
    },
    {
      word: "Comforter",
      hebrew: "מְנַחֵם",
      translit: "menachem", at: "4:1",
      body: "\"One who comforts\", from the verb nacham. \"They had no comforter\" (4:1), twice. The same root opens Isaiah 40: \"Comfort, comfort my people\". Menachem is also a common Jewish name to this day.",
    },
  ],
  crossRefs: [
    { ref: "Psalm 31:15", at: "3:1", note: "\"My times are in your hand.\" The Psalmist's trust, set beside Ecclesiastes 3: the times belong to God." },
    { ref: "Isaiah 5:2", at: "3:5", note: "God's vineyard: he \"gathered out its stones\" before planting. One possible sense of \"a time to cast away stones\" (3:5)." },
    { ref: "2 Kings 3:19", at: "3:5", note: "The other possible sense: armies marring good land with stones. Same words, opposite purpose." },
    { ref: "Genesis 3:19", at: "3:20", note: "\"For you are dust, and to dust you shall return.\" Behind Ecclesiastes 3:20." },
    { ref: "Ecclesiastes 12:7", at: "3:21", note: "The book's own answer to 3:21's \"who knows?\": \"the spirit returns to God who gave it\"." },
    { ref: "Isaiah 40:1", at: "4:1", note: "\"Comfort, comfort my people\": the same root as \"no comforter\" in 4:1." },
    { ref: "John 14:16", at: "4:1", note: "Jesus promises \"another Counselor\" to be with them forever. The Greek word (parakletos) is often translated \"Comforter\"." },
    { ref: "Proverbs 6:10-11", at: "4:5", note: "\"A little folding of the hands to sleep\": the same picture of the lazy man as 4:5." },
    { ref: "Proverbs 15:16", at: "4:6", note: "\"Better is little, with the fear of Yahweh, than great treasure with trouble.\" The same idea as 4:6's one handful." },
    { ref: "Genesis 2:18", at: "4:9", note: "\"It is not good for the man to be alone.\" The first \"two are better than one\"." },
  ],
  didYouKnow: [
    "Pete Seeger set Ecclesiastes 3:1–8 to music. The Byrds' version, \"Turn! Turn! Turn!\", reached No. 1 in the US on 4 December 1965. Apart from the repeated title and a closing line about peace, the words are the Bible's.",
    "\"A threefold cord is not quickly broken\" has a near twin in the Babylonian Epic of Gilgamesh. Scholars have compared the two since at least 1969.",
    "The word for \"breath\" in 3:19 (ruach) is the same word as \"wind\" in \"chasing after wind\" and \"Spirit\" in Genesis 1:2.",
  ],
  videos: [],
  quiz: [
    {
      id: "e2q1",
      q: "Each pair in 3:2–8 joins two opposites (born/die, weep/laugh, war/peace). What does that pattern most likely signal?",
      options: [
        { text: "That good and bad times balance out across a life.", why: "The poem doesn't promise balance; pairing two ends is a way of naming everything in between." },
        { text: "That naming two ends means the whole range in between.", why: "Right. Hebrew poetry often names two ends to mean everything (like \"heaven and earth\"). Fourteen such pairs cover all of human life." },
        { text: "That each person faces these moments in turn, at the right time.", why: "The \"right time\" theme is there, but the pairing itself is a figure of speech for the whole range." },
        { text: "That every action has an opposite that undoes it.", why: "Some pairs do reverse each other, but the device means the whole range of life, not undoing." },
      ],
      answer: 1,
    },
    {
      id: "e2q2",
      q: "3:11 says God \"has set eternity [olam] in their hearts, yet so that man can't find out the work God has done\". What tension does this describe?",
      options: [
        { text: "We long to live forever, but death comes to everyone.", why: "Close, and many hear it that way, but the verse's tension is knowing: we sense the bigger picture yet can't see it end to end." },
        { text: "God's purposes are hidden until the end of time.", why: "The verse doesn't promise a later reveal; it says we sense more than we can see." },
        { text: "We sense a bigger picture but can't see it end to end.", why: "Right. God gives a longing for the whole (olam), but we see only a slice from \"under the sun\". The Preacher answers with enjoying God's gifts and fearing Him (3:12–14)." },
        { text: "Every season comes back, so the end mirrors the beginning.", why: "1:4–11 has cycles, but 3:11 is about a sense of eternity we can't fully grasp." },
      ],
      answer: 2,
    },
    {
      id: "e2q3",
      q: "\"A time to cast away stones, and a time to gather stones together\" (3:5). Why don't translators agree on what it means?",
      options: [
        { text: "The Hebrew phrase is unusual, so its meaning is guessed from context.", why: "The words are common; the problem is that stones in the Bible can be gathered to build or thrown on fields to ruin." },
        { text: "Some read it as building a house, others as tearing one down.", why: "Building is one sense, but the disagreement is wider: stones are gathered out of fields before planting (Isaiah 5:2) or thrown on fields to ruin them (2 Kings 3:19)." },
        { text: "The Bible uses stones on fields for building and for ruin.", why: "Right. Isaiah 5:2 clears stones to plant; 2 Kings 3:19 throws stones to wreck an enemy's field. The phrase could point either way, and the Preacher doesn't explain." },
        { text: "It may refer to stones used for counting or trading in markets.", why: "A proposed reading, but the core reason for disagreement is that stones serve both building and ruin in the Bible." },
      ],
      answer: 2,
    },
    {
      id: "e2q4",
      q: "In 3:19–21 people and animals share \"one breath\" and the same death. How does the Preacher treat what happens after death?",
      options: [
        { text: "He says humans end like animals, returning to dust.", why: "He says they share one breath and one death, but then asks \"who knows?\" and leaves the rest open." },
        { text: "He asks \"who knows?\" and leaves it open.", why: "Right. From \"under the sun\" he can't see past death, so he leaves the question open. The book itself returns to it in 12:7." },
        { text: "He teaches that the spirit returns to God, as in 12:7.", why: "12:7 says that; here in 3:21 he only asks \"who knows?\"" },
        { text: "He says it's unknowable, so the question shouldn't be asked.", why: "He does ask it, as an honest question, and leaves it open." },
      ],
      answer: 1,
    },
    {
      id: "e2q5",
      q: "4:4–6 pictures the envious worker, then the lazy fool, then \"a handful with quietness\". What's the point of putting them side by side?",
      options: [
        { text: "Hard work is hevel, so rest is the wiser choice.", why: "The lazy fool is condemned too; the point is enough, held calmly, between the two extremes." },
        { text: "Envy drives work, so a little of it is useful.", why: "He calls envy-driven work hevel; it's the first extreme, not a help." },
        { text: "Quiet contentment is for those who already have enough.", why: "The verse values one handful with quiet over two with toil; it's open to anyone, not only the comfortable." },
        { text: "Both extremes fail; enough, held calmly, is better.", why: "Right. Two grasping hands (envy) and folded hands (laziness) both lose. One handful with quietness is the wise middle." },
      ],
      answer: 3,
    },
    {
      id: "e2q6",
      q: "What does the Gilgamesh parallel to \"a threefold cord\" (4:12) suggest?",
      options: [
        { text: "He may be using a proverb people already knew.", why: "Right. A near-identical saying in the Babylonian epic suggests a known proverb across the region, which the Preacher put to work in his own argument." },
        { text: "The writer knew Babylonian literature first-hand.", why: "Possible, but a shared saying could travel widely; the safest inference is he's using a known proverb." },
        { text: "The verse comes from the same source as the Gilgamesh story.", why: "The parallel suggests a shared saying, not one source for both texts." },
        { text: "The \"third strand\" was originally a reference to a god.", why: "Later Christian readers saw God as the third strand, but the parallel shows a common proverb, not a god." },
      ],
      answer: 0,
    },
  ],
  reflect: [
    "Which line of the poem (3:2–8) describes the season you're in right now? What would it mean to accept that time rather than fight it?",
    "Where is envy of someone else's achievement driving your own work (4:4)? What would \"one handful with quietness\" look like this week?",
    "Who is your \"two are better than one\" person? Is there someone alone (4:8) you could stand beside?",
  ],
  sources: [
    { title: "NET Bible notes on Ecclesiastes 3:11 (meaning of olam)", url: "https://biblia.com/bible/gs-netbible/ecclesiastes/3/11" },
    { title: "Reformation Study Bible note on Ecclesiastes 3:11", url: "https://www.biblegateway.com/resources/reformation-study-bible/Eccl.3.11" },
    { title: "Y. Cohen, shared proverbs in Gilgamesh and Qohelet 4:9–12 (Cambridge, 2025)", url: "https://www.cambridge.org/core/product/98B146D329A1CB56C891CDD1869470DD/core-reader" },
    { title: "\"Turn! Turn! Turn!\" (song history)", url: "https://en.wikipedia.org/wiki/Turn!_Turn!_Turn!" },
    { title: "World English Bible (public domain)", url: "https://ebible.org/web/" },
  ],
};
