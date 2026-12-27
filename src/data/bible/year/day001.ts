import type { BibleStudy } from "../types";

// Bible in a Year, Day 1: Genesis 1–3 (Day 1 of The Bible Recap's chronological plan, checked on its YouVersion plan page
// 27 Dec 2026). Our own study; the Recap's commentary is not used. Facts checked 27 Dec 2026:
// - bara "create": in the Qal only ever with God as subject (Wikipedia "Genesis 1:1"; NIV Application Commentary at Bible Gateway,
//   48 uses; BDB via Blue Letter Bible H1254).
// - Elohim alone in 1:1–2:3; "Yahweh God" from 2:4 on; two accounts (cosmic, then human), read as complementary by many and as two
//   sources by others: DTS Voice (Merrill), Bible Odyssey "The Two Creations in Genesis", Wikipedia "Genesis creation narrative".
// - Days 1–3 forming / 4–6 filling ("three days of preparation followed by three of formation"): Bible Odyssey.
// - tselem "image" = statue; Mesopotamian kings called "image of god" (Akkadian tsalmu), image = representative: Bible Odyssey
//   "Created in the Image of God"; SAET "Image of God"; Bible Hub 6754.
// - ezer: 21 uses; used of God helping in Exodus 18:4, Psalm 121:1–2, 124:8, 146:5 (Bible Hub / Blue Letter Bible H5828).
// - arummim "naked" (2:25) / arum "crafty" (3:1) wordplay: Carasik; NET note at 3:1 via Biblia (arum = clever, cunning or prudent).
// - Serpent: in the text one of the animals; later passages link a satanic presence (Rev 12:9): NET note at 3:1.
// - 3:15 read by Christians from the 2nd century (Irenaeus) as the first promise of the Messiah ("protoevangelium"); Jewish
//   readings take it as the lasting human–snake conflict: Wikipedia "Protevangelium".
// - 2:15 "cultivate and keep" (avad, shamar) also used for Levites serving the tabernacle (Numbers 3:7–8); Eden as temple:
//   BibleProject "Were Adam and Eve Priests in Eden?"; Israel Bible Center "What Was Adam's Job in Eden?".
// - BibleProject "Genesis 1-11" overview video (GQI72THyO5I, 7:42), id checked with YouTube oEmbed.
// Verse quotes copied from the WEB text.

export const YEAR_1: BibleStudy = {
  id: "year-1",
  bookId: "genesis",
  book: "Genesis",
  day: 1,
  chapters: [1, 2, 3],
  title: "Very good, then hiding: the first three chapters",
  hook: "Three chapters, and the whole Bible's story is already here: God makes a good world and gives people a job in it; they grab for what isn't theirs; God comes looking with a question, \"Where are you?\", and leaves a promise on the way out.",
  warmup: [
    {
      id: "y1w1",
      q: "Guess first: what is the first question God asks in the Bible?",
      options: [
        { text: "\"What have you done?\" to the man and woman.", why: "Close: God asks the woman that in 3:13. It isn't the first." },
        { text: "\"Where are you?\" to the man who is hiding.", why: "Right: 3:9. Not a request for information. The God who made everything comes looking for the one who hid." },
        { text: "\"Who told you that you were naked?\" in 3:11.", why: "That comes two verses after the first one." },
        { text: "\"Has God really said…?\" to the woman in 3:1.", why: "That's the serpent's question, not God's. The first question in the Bible casts doubt on what God said." },
      ],
      answer: 1,
    },
    {
      id: "y1w2",
      q: "Guess: what is missing from the seventh day that every other day has?",
      options: [
        { text: "The words \"God saw that it was good.\"", why: "Days 1–6 have that line (day 2 is the exception), but it isn't the one you're looking for." },
        { text: "The words \"God said, Let there be…\"", why: "True, there's no new \"let there be\" on day 7 either, but the striking absence is the closing line, \"there was evening and morning\"." },
        { text: "\"There was evening and morning.\"", why: "Right. Days 1–6 all close with it; the seventh has no closing line. Many readers see God's rest as a day that's left open." },
        { text: "The words \"and it was so.\"", why: "Also absent, as nothing is made on day 7, but the line every day closes with, and the seventh doesn't, is \"evening and morning\"." },
      ],
      answer: 2,
    },
  ],
  lookFor: [
    "The rhythm of chapter 1: **God said… there was… God saw that it was good… evening and morning**. Where does the rhythm break?",
    "What changes at **2:4**: the name of God, the pace, what the camera looks at.",
    "Every **question** in chapter 3: who asks it, and what it does.",
    "What the woman **adds** to God's command when she repeats it (compare 3:3 with 2:17).",
  ],
  notes: [
    { ref: "1:1", text: "\"Created\" is bara. In this form only God is ever its subject in the Hebrew Bible. People make; only God creates." },
    { ref: "1:2", text: "**Formless and empty** (tohu wa-bohu). Days 1–3 answer \"formless\" by giving form; days 4–6 answer \"empty\" by filling. The Spirit \"hovering\" is the verb used of an eagle over its young (Deuteronomy 32:11)." },
    { ref: "1:3", text: "God creates by speaking. John 1:1–3 starts here: \"In the beginning was the Word… All things were made through him.\"" },
    { ref: "1:14", text: "Sun and moon come on day 4, after light on day 1. Neighbouring peoples worshipped them as gods; here they're unnamed \"lights\" with a job: to mark seasons and days." },
    { ref: "1:26", text: "\"Let's make man in our image.\" Who is \"us\"? Main views: a royal \"we\"; God speaking to his heavenly court; or, for many Christian readers, a first hint of the Trinity." },
    { ref: "1:27", text: "Three lines, \"created\" three times, and \"male and female\" both carry the image. Psalm 8:5–6 sings this verse back: \"crowned him with glory and honor… ruler over the works of your hands.\"" },
    { ref: "1:28", text: "The first words God speaks to people are a blessing, then a job: fill the earth and look after it as God's representatives." },
    { ref: "1:31", text: "Six times \"good\", then once \"very good\", after people are made." },
    { ref: "2:3", text: "The first thing God makes holy isn't a place or a person but a day. Exodus 20:11 grounds the Sabbath in this verse." },
    { ref: "2:4", text: "\"This is the history of the generations…\" (toledot). Genesis is built on this heading. And from here God is \"Yahweh God\": the personal name joins the title." },
    { ref: "2:7", text: "Wordplay: adam (man) from adamah (ground). \"Earthling from the earth.\" Dust plus God's breath = a living being." },
    { ref: "2:15", text: "\"To cultivate and keep it.\" The same pair of verbs is later used for priests serving and guarding the tabernacle (Numbers 3:7–8); many read Eden as the first temple." },
    { ref: "2:17", text: "One \"no\" in a garden full of \"yes\": \"You may freely eat of every tree… but\"." },
    { ref: "2:18", text: "The first \"not good\" in the Bible: being alone. \"Helper\" (ezer) is a strong word; it's mostly used of God helping his people." },
    { ref: "2:23", text: "The first recorded human words are a poem: \"bone of my bones\". In Hebrew, ishah (woman) sounds like ish (man)." },
    { ref: "2:24", text: "Jesus quotes this verse when asked about divorce (Matthew 19:4–6)." },
    { ref: "2:25", text: "\"Naked\" here is arummim; the next verse calls the serpent arum, \"crafty\". The pun links them: they're open, he's shrewd." },
    { ref: "3:1", text: "The serpent's first words question God's word: \"Has God really said…?\" Then he exaggerates it: God never said \"any tree\"." },
    { ref: "3:3", text: "The woman adds \"You shall not touch it\". God didn't say that (2:17). Adding to God's word is one step away from doubting it." },
    { ref: "3:6", text: "Three steps: good for food, a delight to the eyes, desired to make one wise. And her husband was \"with her\" the whole time." },
    { ref: "3:7", text: "They wanted their eyes opened and got what they asked for: they see they're naked. Their fix is fig leaves." },
    { ref: "3:9", text: "\"Where are you?\" The first question God asks. God comes looking." },
    { ref: "3:12", text: "Blame runs downhill: the man blames \"the woman whom you gave\" (so, God); the woman blames the serpent." },
    { ref: "3:15", text: "The first hint of hope: the woman's offspring will crush the serpent's head. Christians since the 2nd century have read it as the first promise of the Messiah (Romans 16:20)." },
    { ref: "3:21", text: "God replaces their fig leaves with garments of skin. Before he sends them out, he clothes them." },
    { ref: "3:24", text: "Cherubim guard the way to the tree of life. Later, cherubim are woven into the tabernacle curtains and stand over the ark: the way back to God's presence is guarded. Revelation 22 opens it again." },
  ],
  study: [
    {
      heading: "The setting: why this book, and why these chapters first",
      body: "Genesis means \"origin\". It opens the Torah, the first five books, which Jewish and Christian tradition link with Moses; many scholars see the books as gathered from older sources over time.\n\nChapters 1–11 tell the story of the whole world before Abraham. Today's three chapters are the foundation: who God is, what people are for, what went wrong. The rest of the Bible keeps coming back here, from the prophets to the last two chapters of Revelation.",
    },
    {
      heading: "Chapter 1: a world built like a house",
      body: "Verse 2 names the problem: the earth is **formless and empty**. The six days solve it in two halves:\n- **Days 1–3 give form** (separate): light from dark, waters above from below, sea from land.\n- **Days 4–6 fill** each space: lights for the day and night, birds and fish for sky and sea, animals and people for the land.\n- **Day 7** is different: no work, no closing \"evening and morning\". God rests, blesses and makes holy.\n\nThe chapter is a deliberate pattern: \"God said\", \"there was\", \"God saw that it was good\", \"evening and morning\". Readers disagree on what kind of days these are: ordinary days, long ages, a literary framework, or a temple-inauguration week. The text's main point stands in every view: one God, no rivals, everything made good, and people given a royal job.",
    },
    {
      heading: "\"In our image\": what people are for",
      body: "The Hebrew word for image, **tselem**, also means a statue. In Mesopotamia a king was called \"the image of god\": the god's representative on earth. Genesis gives that title to **every human being**, male and female.\n\nSo the image of God is first a job: to represent God's rule by caring for his world (1:26–28). Psalm 8 sings it; Colossians 1:15 calls Jesus \"the image of the invisible God\": the one who does the job perfectly.",
    },
    {
      heading: "Chapter 2: the same creation, close up",
      body: "At 2:4 the camera moves from the sky to the ground. God is now **Yahweh God**: his personal name joins the title. He doesn't speak things into being from a distance; he **forms** a man from dust like a potter, breathes into him, plants a garden, and brings him the animals to name.\n\nMany readers take chapters 1 and 2 as two angles on one event: the cosmos, then people. Many scholars see two older accounts placed side by side. Both see the order: chapter 1 shows the big picture, chapter 2 the relationship.\n\nFour gifts in Eden: a **place** (the garden), a **job** (to cultivate and keep it), a **word** (eat freely, with one limit), and a **partner** (not good to be alone).",
    },
    {
      heading: "Chapter 3: how trust breaks",
      body: "The serpent never forces anything. He asks a question, twists God's word (\"any tree\"), denies the warning (\"You won't really die\"), and paints God as holding out on them (\"you will be like God\").\n\nThe woman adds to the command (\"don't touch\"), looks, wants, takes, and gives to her husband, who is \"with her\". Notice the core temptation: to decide good and evil for themselves, instead of trusting God's word.\n\nThe results come in a chain: shame (fig leaves), fear (hiding), blame (\"the woman you gave me\"), pain in the closest relationships, toil with the ground, and death (\"to dust you shall return\").",
    },
    {
      heading: "God's response: questions, consequences, a promise, clothes",
      body: "God's first move isn't judgment but a question: **\"Where are you?\"** He asks, listens, then speaks consequences.\n\nTucked into the words to the serpent is a promise (3:15): one of the woman's offspring will **crush the serpent's head**, though wounded himself. Christians have read this since the 2nd century as the first promise of the Messiah; Jewish readers have usually taken it as the ongoing struggle between people and evil.\n\nThen God **clothes** them with skins (3:21) and sends them out, partly as mercy: so they won't live forever in this broken state (3:22). The way to the tree of life is guarded. The Bible's last page reopens it: \"the tree of life… The leaves of the tree were for the healing of the nations. There will be no curse any more\" (Revelation 22:2–3).",
    },
  ],
  words: [
    { word: "create", hebrew: "בָּרָא", translit: "bara", at: "1:1", body: "In this form its subject is always God; people \"make\" or \"form\", only God \"creates\". It comes three times in 1:27, the creation of people." },
    { word: "formless and empty", hebrew: "תֹהוּ וָבֹהוּ", translit: "tohu wa-bohu", at: "1:2", body: "A rhyming pair, something like \"chaos and void\". The six days answer it: form for tohu, filling for bohu. Jeremiah 4:23 uses the same pair for creation running backwards." },
    { word: "image", hebrew: "צֶלֶם", translit: "tselem", at: "1:27", body: "Also \"statue\". Kings set up images as their representatives; here every person is God's living image, with the job of representing his care for the world." },
    { word: "man / ground", hebrew: "אָדָם / אֲדָמָה", translit: "adam / adamah", at: "2:7", body: "Adam is made from the adamah: \"earthling from the earth\". It's also why \"you are dust, and you shall return to dust\" (3:19) stings." },
    { word: "helper", hebrew: "עֵזֶר", translit: "ezer", at: "2:18", body: "Used 21 times, most often of God: \"My help comes from Yahweh, who made heaven and earth\" (Psalm 121:2). Not an assistant: a strong partner who supplies what's missing. \"Comparable to him\" (kenegdo) means corresponding, face to face." },
    { word: "naked / crafty", hebrew: "עֲרוּמִּים / עָרוּם", translit: "arummim / arum", at: "3:1", body: "Two verses side by side sound almost alike: the people were arummim (naked, 2:25), the serpent was arum (crafty, 3:1). Arum can be good (\"prudent\" in Proverbs) or bad (\"cunning\" in Job)." },
  ],
  crossRefs: [
    { ref: "John 1:1-3", at: "1:1", note: "John starts his Gospel with Genesis 1:1: the Word through whom everything was made." },
    { ref: "Psalm 104:30", at: "1:2", note: "The Spirit who hovered at the start still gives life: \"You send out your Spirit and they are created.\"" },
    { ref: "Psalm 8:4-6", at: "1:27", note: "A song about Genesis 1:26–28: small people, crowned and given a job." },
    { ref: "Colossians 1:15-16", at: "1:27", note: "Jesus is \"the image of the invisible God\", and everything was created through him." },
    { ref: "Exodus 20:11", at: "2:3", note: "The Sabbath command rests on the seventh day of creation." },
    { ref: "Hebrews 4:9-10", at: "2:3", note: "God's rest is still open: \"There remains therefore a Sabbath rest for the people of God.\"" },
    { ref: "Matthew 19:4-6", at: "2:24", note: "Jesus joins 1:27 and 2:24 to answer a question about divorce." },
    { ref: "Romans 5:12", at: "3:19", note: "Paul: sin and death entered the world through one man." },
    { ref: "1 Corinthians 15:22", at: "3:19", note: "\"As in Adam all die, so also in Christ all will be made alive.\"" },
    { ref: "Revelation 12:9", at: "3:1", note: "The Bible's last book names \"the old serpent… the devil and Satan, the deceiver\"." },
    { ref: "Romans 16:20", at: "3:15", note: "An echo of 3:15: \"The God of peace will quickly crush Satan under your feet.\"" },
    { ref: "Revelation 22:1-3", at: "3:24", note: "The story ends where it began: a river, the tree of life, and \"no curse any more\"." },
  ],
  didYouKnow: [
    "The Hebrew Bible's first word, **bereshit** (\"in the beginning\"), is also the Hebrew name of the book.",
    "God is called **Elohim** alone all through 1:1–2:3, and **Yahweh God** from 2:4 to the end of chapter 3.",
    "The first thing in the Bible called **\"not good\"** is loneliness (2:18), before any sin.",
    "The serpent is the first in the Bible to ask a question, and the question is about what God said.",
    "God's first question, **\"Where are you?\"**, is asked of someone hiding, not someone lost.",
  ],
  videos: [
    { youtubeId: "GQI72THyO5I", title: "Book of Genesis Summary: A Complete Animated Overview (Part 1)", channel: "BibleProject", length: "7:42", note: "The design of Genesis 1–11: God makes a good world and gives people a job, and people keep choosing their own idea of good. Watch it after reading; it sets up the next ten days." },
  ],
  quiz: [
    {
      id: "y1q1",
      q: "How do days 1–3 relate to days 4–6 in Genesis 1?",
      options: [
        { text: "Days 4–6 retell days 1–3 from the earth's point of view.", why: "Some readers see two passes over the same ground, but the clearer pattern is spaces made (1–3), then filled (4–6)." },
        { text: "Days 1–3 make the spaces; days 4–6 fill those spaces.", why: "Right: light/dark → sun, moon and stars; sky and sea → birds and fish; land → animals and people. It answers \"formless and empty\" (1:2)." },
        { text: "Days 1–3 bring order; days 4–6 bring life.", why: "Close (life comes on 5–6), but day 4's lights aren't alive; the pattern is spaces made, then filled." },
        { text: "Days 1–3 make what's fixed; days 4–6 make what moves.", why: "Close: lights, birds, fish and animals do move. But the text's own logic is form then fill, answering \"formless and empty\"." },
      ],
      answer: 1,
    },
    {
      id: "y1q2",
      q: "In its ancient setting, what would \"image of God\" (1:26–27) suggest first?",
      options: [
        { text: "That people share God's reason, conscience and creativity.", why: "A long-standing Christian reading, and not wrong in itself, but in the ancient setting an image first meant a representative: \"let them have dominion\"." },
        { text: "That people are God's children, sharing his likeness.", why: "Genesis 5:3 uses image and likeness of a son, so there's a family sense too, but the first sense in context is representing God's rule." },
        { text: "That people represent God's rule and care on the earth.", why: "Right: an image (tselem) stood for the one who sent it. Verse 26 goes straight on: \"Let them have dominion…\"." },
        { text: "That people, unlike animals, can know and relate to God.", why: "A real theme of the Bible, but in context the image is tied to a task: ruling and caring for the earth." },
      ],
      answer: 2,
    },
    {
      id: "y1q3",
      q: "What does the word \"helper\" (ezer) in 2:18 most often describe elsewhere?",
      options: [
        { text: "A partner who works alongside someone as an equal.", why: "Partly right (\"comparable to him\" stresses equality), but the word ezer itself is used mostly of God's help." },
        { text: "An ally who comes to help in war or danger.", why: "It's used that way a few times (Isaiah 30:5), but most often of God himself coming to help his people." },
        { text: "God himself, coming to rescue and back his people.", why: "Right: most of its 21 uses are about God (Exodus 18:4; Psalm 121:2). It means strong help, not a junior role." },
        { text: "A servant or assistant who serves a household.", why: "That's the English sense of \"helper\"; the Hebrew ezer is mostly used of God, not of servants." },
      ],
      answer: 2,
    },
    {
      id: "y1q4",
      q: "What does the woman add when she repeats God's command (3:3)?",
      options: [
        { text: "That they mustn't eat from the tree in the middle of the garden.", why: "She says that, and it matches God's command (2:17 doesn't name the middle, but 2:9 places the tree there). Her addition is \"don't touch it\"." },
        { text: "That they mustn't even touch the fruit, or they will die.", why: "Right: \"You shall not touch it\" isn't in 2:17. A small addition, but God's word is no longer exactly what he said." },
        { text: "That the tree would make them die on the day they ate.", why: "God said that (2:17); she actually softens it to \"lest you die\". Her addition is \"don't touch it\"." },
        { text: "That the tree was good for food and pleasant to look at.", why: "She sees that in 3:6, after the serpent speaks; what she adds to God's command in 3:3 is \"don't touch it\"." },
      ],
      answer: 1,
    },
    {
      id: "y1q5",
      q: "Which chain of results follows in chapter 3, in order?",
      options: [
        { text: "Fear, then hiding, then confession, then forgiveness.", why: "Fear and hiding come, but neither confesses; they blame, and consequences follow." },
        { text: "Shame, then blame, then hiding, then curses.", why: "Close, but the order is off: they hide (3:8) before they're questioned and blame (3:12)." },
        { text: "Shame, then hiding in fear, then blame, then curses.", why: "Right: fig leaves (3:7), hiding (3:8–10), \"the woman you gave me\" (3:12), then the consequences (3:14–19)." },
        { text: "Doubt, then desire, then shame, then exile.", why: "The first three are in the story, but the chain after eating is shame, hiding, blame, then the consequences." },
      ],
      answer: 2,
    },
    {
      id: "y1q6",
      q: "What does God do just before sending them out of the garden?",
      options: [
        { text: "He makes them garments of animal skins and clothes them.", why: "Right: 3:21. Their fig leaves are replaced with something God made. Care comes before the exile." },
        { text: "He tells them they will one day return to the garden.", why: "No such promise is given; the way back is guarded (3:24), though 3:15 holds a promise." },
        { text: "He gives the woman a new name, Eve, the mother of all the living.", why: "The man names her Eve (3:20), not God. God's act before the exile is clothing them (3:21)." },
        { text: "He promises that one of her offspring will crush the serpent.", why: "That's 3:15, spoken earlier to the serpent. Just before sending them out, God clothes them (3:21)." },
      ],
      answer: 0,
    },
  ],
  reflect: [
    "Which of the four gifts in Eden (a place, a job, a word, a partner) do you most take for granted?",
    "\"Has God really said…?\" Where does that question show up in your own thinking?",
    "God's first question was \"Where are you?\" How would you honestly answer it today?",
  ],
  sources: [
    { title: "The Bible Recap reading plan, Day 1 (YouVersion)", url: "https://www.bible.com/reading-plans/42399-the-bible-recap-with-tara-leigh-cobble/day/1" },
    { title: "Genesis 1:1 (Wikipedia): bara used only of God", url: "https://en.wikipedia.org/wiki/Genesis_1:1" },
    { title: "Bible Odyssey: The Two Creations in Genesis", url: "https://www.bibleodyssey.org/articles/the-two-creations-in-genesis/" },
    { title: "Bible Odyssey: Created in the Image of God", url: "https://www.bibleodyssey.org/passages/related-articles/created-in-the-image-of-god" },
    { title: "DTS Voice, Eugene Merrill: the \"why\" of Genesis 1–2", url: "https://voice.dts.edu/article/in-the-begining-the-why-of-genesis-1-2-eugene-h-merrill/" },
    { title: "ezer, helper (Bible Hub, Strong's 5828)", url: "https://biblehub.com/hebrew/5828.htm" },
    { title: "tselem, image (Bible Hub, Strong's 6754)", url: "https://biblehub.com/hebrew/6754.htm" },
    { title: "NET Bible note on Genesis 3:1 (Biblia)", url: "https://biblia.com/bible/gs-netbible/Ge3.1" },
    { title: "Michael Carasik, A Shrewd Snake (Gen 3:1)", url: "https://michaelcarasik.substack.com/p/a-shrewd-snake-gen-31" },
    { title: "Protevangelium (Wikipedia)", url: "https://en.wikipedia.org/wiki/Protevangelium" },
    { title: "BibleProject: Genesis 1-11 overview", url: "https://bibleproject.com/explore/video/genesis-1-11/" },
    { title: "BibleProject: Were Adam and Eve Priests in Eden?", url: "https://bibleproject.com/articles/were-adam-and-eve-priests-eden/" },
  ],
};
