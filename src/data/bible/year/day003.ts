import type { BibleStudy } from "../types";

// Bible in a Year, Day 3: Genesis 8–11 (Day 3 of The Bible Recap's chronological plan, checked on its YouVersion plan page
// 31 Dec 2026). Our own study; the Recap's commentary is not used. Facts checked 31 Dec 2026:
// - 8:1 "God remembered Noah" as the turning point at the centre of the flood story's mirror structure: G. J. Wenham,
//   "The Coherence of the Flood Narrative", Vetus Testamentum 28 (1978); also his Genesis 1–15 (WBC).
// - Ararat = the region of Urartu (eastern Turkey / Armenia), "mountains of Ararat", not one named peak: Wikipedia "Mount Ararat".
// - qeshet "bow" normally a warrior's bow; some read God hanging up his battle bow, others question it: NET note at 9:13 (Biblia).
// - 9:25: Noah curses Canaan, not Ham; race and skin colour are never mentioned; the "curse of Ham" reading was used to justify
//   slavery of Black Africans: Wikipedia "Curse of Ham"; D. M. Goldenberg, "Black and Slave" (Bible and Interpretation, 2017).
// - Table of Nations counts 70 nations (a traditional number of totality); Deut 32:8: USCCB (NABRE) notes on Genesis 10;
//   Encyclopedia.com "Nations, The Seventy".
// - Babel / balal "confuse" sound play: NET note at 11:9. Akkadian Bab-ilim "gate of god": Wikipedia "Tower of Babel".
// - "make a name" (11:4) answered by "make your name great" (12:2): Tabletalk, "The City and Tower of Babel" (2025).
// - shem = "name"; Shem the son of Noah: Bible Hub / Strong's 8034, 8035.
// - Peleg, "in his days the earth was divided" (10:25), palag "divide": Bible Hub / Strong's 6389, 6385.
// - Video: BibleProject "The Bible's Two Types of Cities" (5yZLFmVHfaw, 7:01), checked with YouTube oEmbed 31 Dec.
// Verse quotes copied from the WEB text.

export const YEAR_3: BibleStudy = {
  id: "year-3",
  bookId: "genesis",
  book: "Genesis",
  day: 3,
  chapters: [8, 9, 10, 11],
  title: "God remembered: a rainbow, the nations, a tower",
  hook: "The water goes down, the world starts again, and God makes a promise to every living thing. Then the old story repeats: a family shamed, nations spreading out, and a city that wants to make a name for itself. The day ends with a man called Abram, and a wife who has no child.",
  warmup: [
    {
      id: "y3w1",
      q: "Guess first: what does the name Shem, Noah's son, mean in Hebrew?",
      options: [
        { text: "\"Firstborn\", the son with the birthright.", why: "He's named first in the lists, but the name is a different word." },
        { text: "\"Name\": the same word as \"let's make a name\".", why: "Right: shem means name. Babel's builders want a shem (11:4); the next list is the line of Shem, which leads to Abram." },
        { text: "\"Peace\", from the same root as shalom.", why: "It sounds close, but shalom is a different root. Shem means name." },
        { text: "\"Survivor\", because he came through the flood.", why: "He did, but the name means name." },
      ],
      answer: 1,
    },
    {
      id: "y3w2",
      q: "Guess: whom does Noah curse after he wakes from his wine (9:25)?",
      options: [
        { text: "Ham, the son who saw him uncovered.", why: "The natural guess, and the reason it's wrongly called \"the curse of Ham\". The text names someone else." },
        { text: "Canaan, Ham's son.", why: "Right: \"Canaan is cursed.\" Ham himself isn't cursed, and nothing is said about race or skin." },
        { text: "All of Ham's sons together.", why: "Ham had four sons (10:6); only Canaan is named in the curse." },
        { text: "Nobody: he blesses Shem and Japheth only.", why: "He does bless them, but he also curses Canaan, three times over." },
      ],
      answer: 1,
    },
  ],
  lookFor: [
    "The turning point: **\"God remembered Noah\"** (8:1). What happens after it?",
    "What God says **\"in his heart\"** in 8:21, and how it compares with 6:5.",
    "Words from Genesis 1 that come back in chapter 9: **be fruitful, multiply, image**.",
    "How many times **\"make a name\"** and **\"scatter\"** come up in 11:1–9, and the name of the next family line.",
  ],
  notes: [
    { ref: "8:1", text: "\"God remembered Noah.\" Remember in the Bible isn't recalling a forgotten fact; it means turning to act. Many read it as the centre of the whole flood story: everything rises before it, everything falls after it." },
    { ref: "8:4", text: "\"Ararat's mountains\": the region later called Urartu, in eastern Turkey and Armenia. The text names a range, not a single peak." },
    { ref: "8:7", text: "First a raven, which goes \"back and forth\". Then a dove, three times: no rest for her foot; an olive leaf; then she doesn't come back." },
    { ref: "8:11", text: "\"In her mouth was a freshly plucked olive leaf.\" Life is growing again. The dove with an olive leaf became a sign of peace." },
    { ref: "8:20", text: "Noah's first act on dry land isn't building a house: it's an altar. And his first recorded words are still to come." },
    { ref: "8:21", text: "\"The imagination of man's heart is evil from his youth.\" The same diagnosis as 6:5, but now it's the reason for patience, not judgment. People haven't changed; God promises." },
    { ref: "8:22", text: "Seedtime and harvest, cold and heat, day and night will not stop. Every season since is a promise being kept." },
    { ref: "9:1", text: "\"Be fruitful, multiply, and replenish the earth\": the blessing of 1:28 spoken again. A new beginning for a new humanity." },
    { ref: "9:3", text: "Meat is now given for food, with one limit: not with its blood (9:4), \"its life\". Leviticus 17:11 explains why blood is set apart." },
    { ref: "9:6", text: "\"Whoever sheds man's blood, his blood will be shed by man, for God made man in his own image.\" After the violence of chapter 6, human life is protected because of the image of God." },
    { ref: "9:11", text: "The first covenant in the Bible is with \"every living creature\": not only people, and not only those who believe." },
    { ref: "9:13", text: "\"I set my rainbow in the cloud.\" The Hebrew qeshet is the word for a warrior's bow. Many read it as God hanging up his bow: the war is over." },
    { ref: "9:16", text: "\"I will look at it, that I may remember.\" The rainbow is a sign for God as much as for us." },
    { ref: "9:21", text: "The man who \"walked with God\" gets drunk and lies uncovered in his tent. Genesis doesn't hide its heroes' failures." },
    { ref: "9:23", text: "Shem and Japheth walk in backwards and cover their father: the opposite of Ham, who saw and told. Covering again, like God's garments in 3:21." },
    { ref: "9:25", text: "Noah's first recorded words are a curse, on Canaan, not Ham. This verse was later twisted into a \"curse of Ham\" to justify slavery of Black Africans; the text says nothing about race or skin." },
    { ref: "10:1", text: "The Table of Nations: about 70 peoples descended from Shem, Ham and Japheth. Seventy is a number of fullness: every nation on earth is in God's family tree." },
    { ref: "10:8", text: "Nimrod, \"a mighty one in the earth\", founds kingdoms including Babel in the land of Shinar (10:10). The tower story doesn't come from nowhere." },
    { ref: "10:25", text: "Peleg, \"for in his days the earth was divided\" (palag, divide). Many link this to Babel." },
    { ref: "11:1", text: "\"One language and one speech.\" Chapter 10 already listed peoples \"after his language\": chapter 11 steps back to tell how that happened." },
    { ref: "11:3", text: "\"Brick for stone… tar for mortar\": how Mesopotamia built, with baked mud bricks and bitumen. Their great temple-towers (ziggurats) were built this way." },
    { ref: "11:4", text: "\"Let's make a name for ourselves, lest we be scattered.\" God told people to fill the earth (9:1); they want to gather and stay." },
    { ref: "11:5", text: "\"Yahweh came down to see\" the tower \"whose top reaches to the sky\". A gentle joke: the sky-high tower is so small God has to come down to see it." },
    { ref: "11:7", text: "\"Come, let's go down.\" The builders said \"Come, let's\" twice (11:3–4); God answers in the same words." },
    { ref: "11:9", text: "Babel sounds like balal, \"confuse\". In Babylon's own language the name meant \"gate of god\"; Genesis turns it into \"confusion\"." },
    { ref: "11:10", text: "\"This is the history of the generations of Shem\": Shem means \"name\". The people who wanted to make a name are followed by the line of Name." },
    { ref: "11:26", text: "Ten generations from Shem to Abram, and life spans shrinking as the list goes on." },
    { ref: "11:30", text: "\"Sarai was barren. She had no child.\" Said twice in one line. The next chapter's promises of a great nation start with an empty cradle." },
    { ref: "11:31", text: "Terah leaves Ur of the Chaldees for Canaan, but stops halfway, in Haran. Tomorrow's story starts there." },
  ],
  study: [
    {
      heading: "The setting: the end of the beginning",
      body: "These four chapters close Genesis 1–11, the story of the whole world before Abraham. The flood ends, the world gets a new start with Noah, the nations spread out, and one more act of pride, Babel, scatters them.\n\nThen the camera narrows to one family line, Shem's, and one man in it, Abram. From chapter 12 the Bible will follow his family. But it never forgets the nations of chapter 10: God's plan for Abram is that \"all the families of the earth will be blessed through you\" (12:3).",
    },
    {
      heading: "God remembered: the flood reversed",
      body: "**\"God remembered Noah\"** (8:1). In the Bible, to remember is to act on someone's behalf. Many readers see this line as the hinge of the whole flood story: before it, the waters rise; after it, they fall.\n\nAnd look how the world comes back: a **wind** passes over the earth (the same word as the Spirit over the waters in 1:2), the fountains and windows close, dry land appears, birds go out, and living things are told to **be fruitful and multiply**. It's creation again.\n\nNoah's first act is to build an **altar**. And God says in his heart: I won't curse the ground again, **\"because the imagination of man's heart is evil from his youth.\"** The same diagnosis as 6:5. The flood didn't fix the human heart. Now God commits himself to patience with a world that hasn't changed.",
    },
    {
      heading: "Chapter 9: a new start, with limits and a promise",
      body: "God blesses Noah with the words of 1:28. But the world is different now:\n- **Fear**: animals will fear people (9:2).\n- **Food**: meat is allowed, but **not with its blood**, because the life is in the blood (9:3–4).\n- **Justice**: \"whoever sheds man's blood\" must answer for it, **\"for God made man in his own image\"** (9:6). The answer to violence is that every human life carries God's image.\n\nThen the **covenant**, the first one spelled out in the Bible. It's made with Noah, his descendants and **every living creature**. Its sign is the **bow** in the clouds. The Hebrew word normally means a warrior's bow. Many read it as God hanging up his weapon: the war is over. The rainbow is also a reminder for God: \"I will look at it, that I may remember.\"",
    },
    {
      heading: "Noah's tent: shame, covering, and a misused verse",
      body: "The story turns quickly. Noah plants a vineyard, gets drunk, and lies uncovered. **Ham sees and tells** his brothers. **Shem and Japheth walk in backwards and cover him.** Covering again, as God covered Adam and Eve.\n\nNoah's first recorded words are a curse, on **Canaan**, Ham's son, and blessings on Shem and Japheth. Many read it as pointing ahead to Israel (from Shem) and the Canaanites in the land.\n\nThis passage was later twisted into a so-called \"curse of Ham\" and used for centuries to justify the slavery of Black Africans. The text doesn't curse Ham, and it says nothing about race or skin colour. Most Jewish and Christian readers today reject that reading entirely.",
    },
    {
      heading: "Chapter 10: every nation in the family tree",
      body: "The **Table of Nations** lists the peoples descended from Noah's three sons: about **seventy** of them, a number that stands for fullness. Some are familiar: Egypt (Mizraim), Canaan, Assyria (Asshur), the Greeks (Javan).\n\nThe point is bigger than geography. Before Israel appears, Genesis says every nation on earth belongs to one human family under one God. Paul says the same in Athens: \"He made from one blood every nation of men\" (Acts 17:26).\n\nTwo names to notice: **Nimrod**, a mighty man who founds Babel (10:8–10), and **Peleg**, \"for in his days the earth was divided\".",
    },
    {
      heading: "Babel: making a name",
      body: "Everyone speaks one language. They settle on a plain in Shinar and say: **\"Come, let's make bricks… let's build ourselves a city, and a tower whose top reaches to the sky, and let's make a name for ourselves, lest we be scattered.\"**\n\nGod's command was to fill the earth; they want to gather and stay. They want a name: security and fame on their own terms. The tower reaches \"to the sky\", but **\"Yahweh came down to see it\"**. Then God answers their \"Come, let's\" with his own: \"Come, let's go down, and there confuse their language.\"\n\nThe place is called **Babel**: in Babylon's own language, \"gate of god\"; in Hebrew it sounds like **balal**, \"confuse\".\n\nThen comes a list of the line of **Shem**, which means \"name\". It ends with Abram, and tomorrow God will say to him: **\"I will make your name great\"** (12:2). The name they tried to build, God gives. Christians also see Babel reversed at Pentecost, when people \"from every nation\" each hear God's works \"in our own language\" (Acts 2).",
    },
  ],
  words: [
    { word: "remembered", hebrew: "זָכַר", translit: "zakhar", at: "8:1", body: "To remember, and to act on it. When God \"remembers\" someone (Noah, Abraham 19:29, Rachel 30:22, Israel in Egypt Exodus 2:24), something is about to change for them." },
    { word: "bow", hebrew: "קֶשֶׁת", translit: "qeshet", at: "9:13", body: "The ordinary word for a warrior's bow. The \"rainbow\" is God's bow set in the clouds; many read it as a weapon hung up after the war." },
    { word: "name", hebrew: "שֵׁם", translit: "shem", at: "11:4", body: "The builders want to \"make a shem\" for themselves. The next list is the line of Shem (\"Name\"), ending with Abram, to whom God says \"I will make your name great\" (12:2)." },
    { word: "Babel / confuse", hebrew: "בָּבֶל / בָּלַל", translit: "Bavel / balal", at: "11:9", body: "Babel (Babylon) sounds like balal, to mix or confuse. In Akkadian, the city's name meant \"gate of god\"; Genesis turns it into a pun on confusion." },
    { word: "divided (Peleg)", hebrew: "פֶּלֶג / פָּלַג", translit: "Peleg / palag", at: "10:25", body: "\"In his days the earth was divided.\" Peleg's name means division; many link it to the scattering at Babel." },
  ],
  crossRefs: [
    { ref: "Leviticus 17:11", at: "9:4", note: "Why blood is set apart: \"the life of the flesh is in the blood.\"" },
    { ref: "Ezekiel 1:28", at: "9:13", note: "Ezekiel sees God's glory shining \"as the appearance of the rainbow that is in the cloud in the day of rain\"." },
    { ref: "Revelation 4:3", at: "9:13", note: "In John's vision \"there was a rainbow around the throne\": the promise is kept at the centre of heaven." },
    { ref: "Acts 17:26", at: "10:32", note: "Paul in Athens: \"He made from one blood every nation of men\": the Table of Nations in one line." },
    { ref: "Genesis 12:1-3", at: "11:4", note: "Tomorrow: \"I will make your name great… All the families of the earth will be blessed through you.\"" },
    { ref: "Acts 2:5-11", at: "11:9", note: "Pentecost: people \"from every nation under the sky\" each hear God's works \"in our own languages\"." },
    { ref: "Revelation 7:9", at: "11:9", note: "The end of the story: a multitude \"out of every nation and of all tribes, peoples, and languages\" before the throne." },
    { ref: "Hebrews 11:8", at: "11:31", note: "Where Terah stopped, Abram goes on: \"He went out, not knowing where he went.\"" },
  ],
  didYouKnow: [
    "Noah doesn't say a word in the Bible until 9:25, and his first words are a curse.",
    "The first covenant God spells out in the Bible includes the animals: \"every living creature\" (9:10).",
    "\"Ararat\" is a region, not a single mountain: the text says the ship rested on \"Ararat's mountains\".",
    "In Babylon's own language, Babel meant \"gate of god\". Genesis hears it as balal, \"confusion\".",
    "Shem means \"name\": the family line that follows Babel is literally \"the generations of Name\".",
  ],
  videos: [
    { youtubeId: "5yZLFmVHfaw", title: "The Bible's Two Types of Cities", channel: "BibleProject", length: "7:01", note: "From Cain's city to Babel to the new Jerusalem: why the Bible's story moves from a garden to a city. Watch after reading chapter 11." },
  ],
  quiz: [
    {
      id: "y3q1",
      q: "What does God say \"in his heart\" after Noah's sacrifice (8:21)?",
      options: [
        { text: "That people are now cleansed, so he won't need to curse the ground.", why: "Tempting, as the flood washed the earth, but God says the opposite: the heart is still evil from youth." },
        { text: "That because the human heart is evil from youth, he won't curse the ground again.", why: "Right: the same diagnosis as 6:5, but now it leads to patience. God commits himself, though people haven't changed." },
        { text: "That he will destroy the earth again if violence ever fills it a second time like before.", why: "He promises the opposite: never again a flood to destroy all flesh (9:11)." },
        { text: "That Noah's righteousness has earned a covenant for all his descendants.", why: "Noah is called righteous (7:1), but 8:21 grounds the promise in God's patience, not Noah's merit." },
      ],
      answer: 1,
    },
    {
      id: "y3q2",
      q: "What reason does God give for punishing murder in 9:6?",
      options: [
        { text: "Because the blood of the victim cries out from the ground.", why: "That's Abel's story (4:10). In 9:6 the reason given is the image of God." },
        { text: "Because life is in the blood, which belongs to God alone.", why: "Close: that's 9:4 about eating meat, and Leviticus 17:11. The reason in 9:6 is the image." },
        { text: "Because God made every person in his own image.", why: "Right: every human life carries God's image, so taking it must be answered for." },
        { text: "Because violence brought the flood.", why: "True of chapter 6 (6:11), but the reason spoken in 9:6 is the image of God." },
      ],
      answer: 2,
    },
    {
      id: "y3q3",
      q: "What does the Hebrew word for \"rainbow\" (qeshet) usually mean?",
      options: [
        { text: "A warrior's bow, the weapon used with arrows.", why: "Right: the ordinary word for a bow. Many read the rainbow as God's bow hung up after the war." },
        { text: "An arch or vault, like the dome of the sky.", why: "The sky's dome in Genesis 1 is a different word (raqia). Qeshet is a bow." },
        { text: "A sign or mark, like the mark given to Cain.", why: "Sign is a different word (ot): the bow is called a sign (9:12), but qeshet itself means bow." },
        { text: "A band of colour, from the root for \"light\".", why: "That's what a rainbow looks like, but the Hebrew is the word for a bow used in war." },
      ],
      answer: 0,
    },
    {
      id: "y3q4",
      q: "Who is cursed in Genesis 9:25, and what does the text say about race?",
      options: [
        { text: "Ham is cursed; the text links it to his descendants in Africa.", why: "This is the later \"curse of Ham\" reading. The text curses Canaan, not Ham, and says nothing about race." },
        { text: "Canaan is cursed; the text says nothing about race or skin.", why: "Right: Ham isn't cursed, and race and colour are never mentioned. The later \"curse of Ham\" misused this verse to defend slavery." },
        { text: "Ham and Canaan are cursed together for what Ham saw.", why: "Ham saw, but the curse is spoken over Canaan alone." },
        { text: "Canaan is cursed, along with all of Ham's other sons.", why: "Cush, Mizraim and Put aren't named in the curse; only Canaan is." },
      ],
      answer: 1,
    },
    {
      id: "y3q5",
      q: "What do the builders of Babel want, in their own words (11:4)?",
      options: [
        { text: "To reach heaven and take God's place.", why: "A common way to retell it, but their own words are about a name and not being scattered." },
        { text: "To make a name for themselves and not be scattered.", why: "Right: fame and safety on their own terms, against God's word to fill the earth (9:1)." },
        { text: "To build a temple where they could worship the true God.", why: "Their tower may look like a ziggurat, but they say nothing of worship: they want a name." },
        { text: "To protect themselves from a second flood.", why: "An old Jewish and Christian guess (Josephus), but the text gives their reason: a name, and not being scattered." },
      ],
      answer: 1,
    },
    {
      id: "y3q6",
      q: "How does the end of chapter 11 answer Babel?",
      options: [
        { text: "It lists the 70 nations scattered from the tower.", why: "That's chapter 10, which comes before Babel in the text. Chapter 11 ends with Shem's line and Abram." },
        { text: "It shows the scattered languages coming back together in Ur.", why: "Nothing is reunited in Ur; Christians see Babel reversed much later, at Pentecost (Acts 2)." },
        { text: "It traces Shem (\"name\") to Abram, whose name God will make great.", why: "Right: the people who wanted to make a name are followed by the line of Name, and 12:2 gives Abram the name they tried to build." },
        { text: "It shows Terah finishing the journey to Canaan.", why: "Terah sets out for Canaan but stops in Haran and dies there (11:31–32)." },
      ],
      answer: 2,
    },
  ],
  reflect: [
    "\"God remembered Noah.\" Where do you need God to remember you right now, to turn and act?",
    "Shem and Japheth walked in backwards to cover their father's shame. Whose shame could you cover instead of passing on?",
    "Babel wanted to make a name for itself. Where are you trying to build your own name, and what would it mean to let God give it?",
  ],
  sources: [
    { title: "The Bible Recap reading plan, Day 3 (YouVersion)", url: "https://www.bible.com/reading-plans/42399-the-bible-recap-with-tara-leigh-cobble/day/3" },
    { title: "NET Bible note on Genesis 9:13, qeshet (Biblia)", url: "https://biblia.com/bible/gs-netbible/Ge9.13" },
    { title: "NET Bible note on Genesis 11:9, Babel / balal (Biblia)", url: "https://biblia.com/bible/gs-netbible/genesis/11/9" },
    { title: "Curse of Ham (Wikipedia)", url: "https://en.wikipedia.org/wiki/Curse_of_Ham" },
    { title: "David M. Goldenberg, Black and Slave: the Origins and History of the Curse of Ham (2017)", url: "https://bibleinterp.arizona.edu/sites/bibleinterp.arizona.edu/files/docs/Hampdf_0.pdf" },
    { title: "USCCB (NABRE) notes on Genesis 10: seventy nations", url: "https://bible.usccb.org/bible/genesis/10" },
    { title: "Nations, The Seventy (Encyclopedia.com)", url: "https://encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/nations-seventy" },
    { title: "Tower of Babel (Wikipedia)", url: "https://en.wikipedia.org/wiki/Tower_of_Babel" },
    { title: "Tabletalk: The City and Tower of Babel", url: "https://tabletalkmagazine.com/article/2025/02/the-city-and-tower-of-babel/" },
    { title: "shem, name (Bible Hub, Strong's 8034)", url: "https://biblehub.com/hebrew/8034.htm" },
    { title: "Mount Ararat (Wikipedia)", url: "https://en.wikipedia.org/wiki/Mount_Ararat" },
    { title: "BibleProject: The Bible's Two Types of Cities", url: "https://www.youtube.com/watch?v=5yZLFmVHfaw" },
  ],
};
