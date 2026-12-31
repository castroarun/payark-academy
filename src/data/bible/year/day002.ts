import type { BibleStudy } from "../types";

// Bible in a Year, Day 2: Genesis 4–7 (Day 2 of The Bible Recap's chronological plan, checked on its YouVersion plan page
// 31 Dec 2026). Our own study; the Recap's commentary is not used. Facts checked 31 Dec 2026:
// - Abel = hevel, "breath, vapour", the word Ecclesiastes uses for "vanity": Bible Hub / Strong's 1892, 1893.
// - Cain (Qayin) and Eve's "I have gotten" (qaniti, 4:1) sound alike: NET note at 4:1 (Biblia).
// - 4:7 "crouches" (robets) is related to an Akkadian word for a demon lurking at a door ("sin is the demon at the door",
//   Speiser): NET note at 4:7 (Biblia); same "desire… rule" pair as 3:16: UASV article on 4:7.
// - Lamech's 77 (4:24) and Matthew 18:22: Jesus' Greek phrase is the one the Greek Old Testament uses at Gen 4:24, so many
//   translations read "seventy-seven times" (the WEB has "seventy times seven"): NET note at Matthew 18:22.
// - 6:2 "God's sons": three main readings (angelic beings, the oldest Jewish reading, e.g. 1 Enoch; Seth's line, from Augustine
//   on; rulers/kings): Wikipedia "Sons of God"; NET note at 6:2.
// - Noah (Noach) and "favour" (chen, 6:8) are the same two Hebrew letters reversed: My Jewish Learning, "Was Noah Just God's
//   Favorite?". "Comfort" (5:29) and "was sorry" (6:6, 6:7) share the root n-ch-m: Leithart (Patheos), citing commentators.
// - Ark = tevah; used elsewhere only for the basket of baby Moses (Exodus 2:3): Bible Hub / Strong's 8392; Encyclopedia.com
//   "Ark of Moses". The WEB translates it "ship". 300 × 50 × 30 cubits ≈ 137 × 23 × 14 m (cubit ≈ 45.7 cm).
// - 7:11 fountains of the deep + windows of the sky: the separation of Genesis 1:6–9 undone; flood as "un-creation":
//   BibleProject Genesis 1–11; Wenham (Genesis 1–15) as cited widely.
// - Mesopotamian flood stories (Atrahasis; Gilgamesh tablet XI, Utnapishtim): Wikipedia "Gilgamesh flood myth".
// - Videos: BibleProject "Why the Design of Noah's Ark Matters" (g_oZTU3b-tE), id checked with YouTube oEmbed 31 Dec.
// Verse quotes copied from the WEB text.

export const YEAR_2: BibleStudy = {
  id: "year-2",
  bookId: "genesis",
  book: "Genesis",
  day: 2,
  chapters: [4, 5, 6, 7],
  title: "Outside the garden: a brother, a city, a flood",
  hook: "Four chapters and the story speeds up: the first murder, the first city, a song of revenge, a family line where everyone dies except one man who walks with God, and a world so full of violence that God is grieved to the heart. And in the middle of it all, one man finds favour.",
  warmup: [
    {
      id: "y2w1",
      q: "Guess first: what does the name Abel mean in Hebrew?",
      options: [
        { text: "\"Shepherd\", because he kept the flocks.", why: "He was a shepherd (4:2), but the name is a different word." },
        { text: "\"Breath\" or \"vapour\": something that's gone.", why: "Right: hevel, the word Ecclesiastes uses for \"vanity\". The one with the shortest life has a name that means breath." },
        { text: "\"Second\", because he was the younger son.", why: "A natural guess for a younger brother, but the Hebrew is hevel, breath." },
        { text: "\"Gift\", because his offering was accepted.", why: "His offering was accepted (4:4), but the name means breath, not gift." },
      ],
      answer: 1,
    },
    {
      id: "y2w2",
      q: "Guess: in Genesis 7, who shuts the door of the ark?",
      options: [
        { text: "Noah, once the last animals are inside.", why: "The natural guess, but the text says someone else did it." },
        { text: "Noah's sons, on their father's word.", why: "They're inside with him, but they don't close it." },
        { text: "God himself: \"Yahweh shut him in.\"", why: "Right: 7:16. The one who sent the flood is the one who closes the door on the people he is keeping." },
        { text: "Nobody: the rising water seals it.", why: "Water lifts the ship (7:17), but before the rain, the door is shut by Yahweh." },
      ],
      answer: 2,
    },
  ],
  lookFor: [
    "God's **questions** again: \"Why are you angry?\" and \"Where is Abel, your brother?\" Compare 3:9.",
    "How the line of **Cain** (4:17–24) and the line of **Seth** (4:25–5:32) differ: what each is known for.",
    "The refrain of chapter 5: **\"then he died\"**, and the one man it isn't said of.",
    "How the flood (7:11) undoes **day 2** of creation (1:6–8).",
  ],
  notes: [
    { ref: "4:1", text: "Eve says \"I have gotten (qaniti) a man\", and names him Cain (Qayin): the name sounds like the word. A proud first-mother's line." },
    { ref: "4:2", text: "Abel is hevel, \"breath\": the same word as Ecclesiastes' \"vanity\". The narrator gives him no words at all." },
    { ref: "4:4", text: "Abel brings \"the firstborn of his flock and of its fat\": the first and the best. Cain brings \"of the fruit of the ground\" (4:3). The text doesn't say why one is respected; Hebrews 11:4 says Abel offered \"by faith\"." },
    { ref: "4:7", text: "\"Sin crouches at the door. Its desire is for you, but you are to rule over it.\" Sin is pictured as an animal (or a demon) waiting at the doorway. The same \"desire… rule\" pair as 3:16." },
    { ref: "4:8", text: "Cain speaks to his brother and kills him. Abel is called \"his brother\" seven times in 4:1–11." },
    { ref: "4:9", text: "God asks a question again: \"Where is Abel, your brother?\" Cain answers with a lie and a sneer: \"Am I my brother's keeper?\"" },
    { ref: "4:10", text: "\"The voice of your brother's blood cries to me from the ground.\" The ground that took Adam's sweat now takes a brother's blood. Hebrews 12:24 says Jesus' blood \"speaks better than that of Abel\"." },
    { ref: "4:15", text: "Even the murderer is protected: God puts a sign on Cain so no one kills him. Judgment and mercy in the same breath." },
    { ref: "4:17", text: "Cain builds the Bible's first city and names it after his son. A city as a way to make a name and feel safe, away from God's presence (4:16)." },
    { ref: "4:22", text: "Cain's line invents a lot: tents and herds, music, bronze and iron tools. Real gifts, from the line that walked away." },
    { ref: "4:24", text: "Lamech's song turns Cain's protection into a boast: \"seventy-seven times\". Jesus reverses it in Matthew 18:22: not revenge without limit, but forgiveness." },
    { ref: "4:26", text: "In Seth's line: \"At that time men began to call on Yahweh's name.\" Worship begins, while Cain's line is building and boasting." },
    { ref: "5:1", text: "A new heading (toledot, \"the generations\") and an echo of 1:27: people are still made in God's likeness, even after the garden." },
    { ref: "5:5", text: "The chapter's refrain: \"…then he died.\" Eight times. \"You will surely die\" (2:17) is now the drumbeat of every life." },
    { ref: "5:24", text: "One man breaks the refrain: \"Enoch walked with God, and he was not found, for God took him.\" Hebrews 11:5: \"so that he wouldn't see death\"." },
    { ref: "5:27", text: "Methuselah: 969 years, the longest life in the Bible. Even he \"died\"." },
    { ref: "5:29", text: "Lamech names his son Noah: \"This one will comfort us… caused by the ground which Yahweh has cursed.\" A father hoping for relief from 3:17." },
    { ref: "6:2", text: "\"God's sons\" take \"men's daughters\". Main readings: heavenly beings crossing a line (the oldest Jewish reading); Seth's line mixing with Cain's (from Augustine on); or rulers taking whom they want. The point in every view: limits are being broken." },
    { ref: "6:4", text: "The Nephilim: the word may mean \"fallen ones\". They're called \"mighty men… men of renown\": literally \"men of the name\". Making a name again." },
    { ref: "6:5", text: "One of the darkest verses in the Bible: \"every imagination of the thoughts of man's heart was continually only evil\". In chapter 1 God saw that it was good; here he sees evil." },
    { ref: "6:6", text: "\"Yahweh was sorry… and it grieved him in his heart.\" God's response to evil isn't cold: it's grief." },
    { ref: "6:8", text: "\"But Noah found favour.\" In Hebrew, Noach and chen (favour) are the same two letters reversed. Grace comes first; the description of Noah comes next (6:9)." },
    { ref: "6:9", text: "Noah \"walked with God\", like Enoch. Only these two get that phrase before the flood." },
    { ref: "6:11", text: "The charge is violence (hamas): the earth \"filled with violence\". Lamech's song has become the whole world's tune." },
    { ref: "6:14", text: "The ark is a tevah: a box. The only other tevah in the Bible is the basket that saves baby Moses (Exodus 2:3), also sealed with pitch." },
    { ref: "6:15", text: "300 × 50 × 30 cubits: about 137 m long, 23 m wide, 14 m high. A floating box: the text mentions no rudder, sail or oars." },
    { ref: "6:18", text: "The first time the word \"covenant\" appears in the Bible. God binds himself to Noah before a drop of rain." },
    { ref: "6:22", text: "\"Thus Noah did. He did all that God commanded him.\" Noah never speaks in these chapters. He obeys." },
    { ref: "7:2", text: "Seven pairs of clean animals, two of the others (6:19 just said two). The extra clean ones are for sacrifice (8:20). Many scholars see two flood accounts woven together; others read 7:2 as the detail added to 6:19." },
    { ref: "7:11", text: "\"The fountains of the great deep burst open, and the sky's windows opened.\" On day 2 of creation God separated the waters above from the waters below. Here they come back together: creation running backwards." },
    { ref: "7:16", text: "\"Then Yahweh shut him in.\" God closes the door." },
    { ref: "7:23", text: "\"Only Noah was left, and those who were with him.\" Eight people (1 Peter 3:20). The chapter ends with water over everything for 150 days." },
  ],
  study: [
    {
      heading: "The setting: east of Eden",
      body: "Chapter 3 ended with people sent out of the garden, east, with the way back guarded. Chapters 4–7 show what life outside looks like. Sin, which was one bite of fruit, becomes a brother's murder in one generation, a revenge song in five, and a world \"filled with violence\" by chapter 6.\n\nBut the chapters also keep one thread alive: Seth's line, people who \"call on Yahweh's name\", Enoch who walks with God, and Noah who finds favour. Genesis 1–11 keeps showing two ways of being human side by side.",
    },
    {
      heading: "Cain and Abel: anger at the door",
      body: "Two brothers bring offerings. God \"respected\" Abel's and not Cain's. The text doesn't say why. Abel brought **the firstborn and the fat**, the first and the best; Hebrews 11:4 says he offered **by faith**. Cain's problem shows in his face: **\"Cain was very angry, and the expression on his face fell.\"**\n\nGod doesn't strike. He asks: \"Why are you angry?\" and warns: **sin crouches at the door**, like an animal waiting to pounce. Its desire is for you, **but you are to rule over it**. Cain has a choice. He kills his brother in the field.\n\nThen the questions of chapter 3 come back: \"Where is Abel, your brother?\" Cain: \"Am I my brother's keeper?\" Exile again: a \"fugitive and a wanderer\". And mercy again: a mark so no one kills him.",
    },
    {
      heading: "Two family lines",
      body: "**Cain's line (4:17–24)** builds the first city, invents herding, music and metalwork, and ends with Lamech, who takes two wives and sings about killing a young man: \"If Cain will be avenged seven times, truly Lamech seventy-seven times.\" Real gifts, and growing violence.\n\n**Seth's line (4:25–5:32)** is quieter. \"Men began to call on Yahweh's name.\" Chapter 5 is a list with a refrain: lived… had sons and daughters… **then he died.** Except Enoch, who \"walked with God… for God took him.\" And Noah, born with a hope: \"This one will comfort us.\"\n\nJesus picks up Lamech's number in Matthew 18:22: the answer to revenge without limit is forgiveness without limit.",
    },
    {
      heading: "Genesis 6: why the flood?",
      body: "Verses 1–4 are some of the strangest in the Bible: \"God's sons\" take \"men's daughters\", and the Nephilim appear. Readers disagree on who the sons of God are: heavenly beings, Seth's line, or powerful rulers. In each reading, the boundaries God set are being broken.\n\nThen the diagnosis: **\"every imagination of the thoughts of man's heart was continually only evil\"**, and the earth is **\"filled with violence\"**. God's reaction is not cold: he is **sorry**, and **grieved in his heart**.\n\nThe word for \"sorry\" (nacham) is the same root as Lamech's hope for Noah: \"comfort\". The comfort his father hoped for comes through the very grief of God.",
    },
    {
      heading: "Noah: favour first, then a box",
      body: "**\"But Noah found favour in Yahweh's eyes.\"** Grace comes before the description of Noah as righteous and blameless. Then God speaks the Bible's first **covenant** (6:18).\n\nThe ark is a **tevah**, a box. The text gives it no sail, rudder or oars: Noah isn't told to steer it. The only other tevah in the Bible is the little basket that carries baby Moses on the Nile. Both are sealed with pitch, both carry a future through the water.\n\nNoah never speaks in these chapters. The narrator says twice that he did everything God commanded (6:22; 7:5).",
    },
    {
      heading: "The flood as creation undone",
      body: "On day 2 of creation God separated the waters above from the waters below. In 7:11 **\"the fountains of the great deep burst open, and the sky's windows opened.\"** The two waters meet again. Everything that had \"the breath of life\" dies. The world goes back toward 1:2: formless, empty, water everywhere.\n\nOther peoples of the ancient world told flood stories too, most famously the Babylonian Gilgamesh and Atrahasis epics. Readers compare them in different ways. What stands out in Genesis: one God, a flood sent because of **violence** rather than noise or whim, grief in God's heart, and a covenant to keep one family and every kind of animal alive.\n\nAnd a small detail: **\"Yahweh shut him in\"** (7:16). The chapter ends under water. The story doesn't end there: tomorrow, \"God remembered Noah.\"",
    },
  ],
  words: [
    { word: "Abel (breath)", hebrew: "הֶבֶל", translit: "hevel", at: "4:2", body: "Breath, vapour, mist: the word behind Ecclesiastes' \"vanity of vanities\". The brother with the shortest life carries a name that means a breath that's gone." },
    { word: "Cain / I have gotten", hebrew: "קַיִן / קָנִיתִי", translit: "Qayin / qaniti", at: "4:1", body: "Eve names her firstborn with a pun on \"I have gotten (acquired) a man with Yahweh's help\". The firstborn is a prize; the second is a breath." },
    { word: "crouches", hebrew: "רֹבֵץ", translit: "robets", at: "4:7", body: "Lying in wait, like an animal ready to spring. A related Akkadian word names a demon that lurks at doorways, so one old translation reads: \"sin is the demon at the door.\"" },
    { word: "comfort / sorry", hebrew: "נָחַם", translit: "nacham", at: "6:6", body: "One root, two faces: Lamech hopes Noah \"will comfort us\" (5:29); then Yahweh \"was sorry\" he had made people (6:6–7). It can mean to grieve, to relent, or to comfort." },
    { word: "Noah / favour", hebrew: "נֹחַ / חֵן", translit: "Noach / chen", at: "6:8", body: "Noah is spelled nun-chet; favour (grace) is chet-nun: the same letters reversed. \"But Noach found chen.\"" },
    { word: "ark (box)", hebrew: "תֵּבָה", translit: "tevah", at: "6:14", body: "A box or chest, not a ship's word. It appears only for Noah's ark and for the basket that saves baby Moses (Exodus 2:3). The WEB translates it \"ship\"." },
  ],
  crossRefs: [
    { ref: "Hebrews 11:4", at: "4:4", note: "Why Abel's offering was accepted: \"By faith, Abel offered to God a more excellent sacrifice than Cain.\"" },
    { ref: "1 John 3:12", at: "4:8", note: "John's reading of Cain: \"his deeds were evil, and his brother's righteous.\"" },
    { ref: "Hebrews 12:24", at: "4:10", note: "Abel's blood cried for justice; Jesus' blood \"speaks better than that of Abel\"." },
    { ref: "Matthew 18:21-22", at: "4:24", note: "Lamech's \"seventy-seven times\" of revenge, turned into Jesus' answer about forgiveness." },
    { ref: "Hebrews 11:5", at: "5:24", note: "Enoch \"was taken away, so that he wouldn't see death\", because he pleased God." },
    { ref: "Jude 1:14", at: "5:24", note: "Jude quotes a prophecy credited to \"Enoch, the seventh from Adam\"." },
    { ref: "Matthew 24:37-39", at: "6:5", note: "Jesus: the days before his coming will be like the days of Noah: ordinary life, until the flood came." },
    { ref: "Hebrews 11:7", at: "6:22", note: "Noah built \"by faith\", warned \"about things not yet seen\"." },
    { ref: "2 Peter 2:5", at: "6:9", note: "Noah, \"a preacher of righteousness\", kept with seven others." },
    { ref: "Exodus 2:3", at: "6:14", note: "The other tevah: a papyrus basket \"coated with tar and with pitch\", carrying Moses on the Nile." },
    { ref: "1 Peter 3:20-21", at: "7:23", note: "\"Eight souls were saved through water\": Peter reads the flood as a picture of baptism." },
    { ref: "Isaiah 54:9", at: "7:23", note: "God's promise to his people later leans on this story: \"as I have sworn that the waters of Noah will no more go over the earth…\"" },
  ],
  didYouKnow: [
    "Abel never says a word in the Bible. Hebrews 11:4 says that through his faith \"he, being dead, still speaks\".",
    "The first city in the Bible is built by the first murderer (4:17).",
    "Chapter 5 says \"then he died\" eight times. Enoch is the one man in the list it isn't said of.",
    "Methuselah, the oldest man in the Bible at 969 years, is Enoch's son.",
    "The word \"covenant\" first appears in the Bible in 6:18, said to Noah.",
    "Noah doesn't say a single word until after the flood (9:25).",
  ],
  videos: [
    { youtubeId: "g_oZTU3b-tE", title: "Why the Design of Noah's Ark Matters", channel: "BibleProject", length: "", note: "A BibleProject Classroom session on the shape of the ark and why it echoes creation and the tabernacle. Watch after reading chapters 6–7." },
  ],
  quiz: [
    {
      id: "y2q1",
      q: "What does God say to Cain before the murder (4:6–7)?",
      options: [
        { text: "That his offering would be accepted next time if he brought the firstborn.", why: "Tempting, as Abel brought the firstborn, but God doesn't give a rule about offerings; he warns about sin at the door." },
        { text: "That sin is crouching at the door, but Cain is to rule over it.", why: "Right: God warns him and gives him the choice. Cain still has the power to master it." },
        { text: "That anger at a brother is the same as murder in God's eyes.", why: "That idea is Jesus' teaching in Matthew 5:21–22, not God's words to Cain." },
        { text: "That his brother Abel was the one God had chosen to bless.", why: "God never says that. He asks why Cain is angry and warns him about sin." },
      ],
      answer: 1,
    },
    {
      id: "y2q2",
      q: "What is Lamech's \"seventy-seven times\" (4:24) about?",
      options: [
        { text: "How many times he would forgive anyone who wronged him.", why: "That's the reversal Jesus makes in Matthew 18:22. Lamech is boasting about revenge." },
        { text: "How many generations his family would rule the land of Nod.", why: "Close to the family-line theme, but the number is about vengeance, not rule." },
        { text: "How much more vengeance he claims than God promised Cain.", why: "Right: Cain was protected \"sevenfold\" (4:15); Lamech turns that into a boast of unlimited revenge." },
        { text: "How many years he lived, the number linked to his name.", why: "Seth's line has a Lamech who lived 777 years (5:31), but that's a different man. This Lamech's number is about revenge." },
      ],
      answer: 2,
    },
    {
      id: "y2q3",
      q: "What breaks the refrain \"then he died\" in chapter 5?",
      options: [
        { text: "Methuselah, because he lived longer than anyone else.", why: "He lived 969 years, but the refrain still closes his life: \"then he died\" (5:27)." },
        { text: "Noah, because the flood interrupts the family list.", why: "The list stops at Noah's sons (5:32); his death comes in 9:29. The man the refrain skips is Enoch." },
        { text: "Seth, because he was given in Abel's place.", why: "Seth is a new hope (4:25), but his entry still ends \"then he died\" (5:8)." },
        { text: "Enoch, because he \"walked with God\" and God took him.", why: "Right: 5:24. The only life in the list that doesn't end in \"then he died\"." },
      ],
      answer: 3,
    },
    {
      id: "y2q4",
      q: "In Genesis 6:6, how does God respond to the evil he sees?",
      options: [
        { text: "He is sorry he made people, and grieved in his heart.", why: "Right: the text shows grief, not cold anger. The word for \"sorry\" (nacham) echoes \"comfort\" in Noah's name verse." },
        { text: "He decides to start again with a new man made from dust.", why: "God doesn't make a new Adam; he keeps Noah and his family." },
        { text: "He sends a warning through Enoch before deciding.", why: "Enoch was taken earlier (5:24); Jude credits him with a prophecy, but 6:6 records God's grief, not a warning." },
        { text: "He shortens human life, which is his whole judgment.", why: "6:3 does set 120 years, but that comes before 6:6 and isn't the whole response: grief comes next, then the flood." },
      ],
      answer: 0,
    },
    {
      id: "y2q5",
      q: "Where else in the Bible is the Hebrew word for Noah's ark (tevah) used?",
      options: [
        { text: "For the ark of the covenant, the gold chest in the tabernacle.", why: "Same English word, different Hebrew (aron). Tevah is used only for Noah's ark and Moses' basket." },
        { text: "For the basket that carried baby Moses on the Nile.", why: "Right: Exodus 2:3. Both are sealed with pitch and carry a future through the water." },
        { text: "For Jonah's ship that sailed for Tarshish.", why: "Jonah's ship is an ordinary ship word (oniyah). Tevah is only Noah's ark and Moses' basket." },
        { text: "For the coffin that held Joseph's body in Egypt.", why: "Joseph's coffin is an aron (Genesis 50:26), the same word as the ark of the covenant." },
      ],
      answer: 1,
    },
    {
      id: "y2q6",
      q: "Why does 7:11 read like creation running backwards?",
      options: [
        { text: "The flood lasts six days and God rests on the seventh.", why: "It rains forty days (7:12); the link to creation is the waters, not a seven-day count." },
        { text: "The waters above and below, kept apart on day 2, meet again.", why: "Right: the fountains of the deep and the windows of the sky reopen. Creation's separation is undone." },
        { text: "The animals come to Noah in the order they were made.", why: "The list in 6:20 is birds, livestock, creeping things, not the creation order, and that isn't the link." },
        { text: "Darkness covers the face of the earth, as before light on day 1.", why: "Close in spirit (the world heads back toward 1:2), but 7:11 describes the waters meeting, not darkness." },
      ],
      answer: 1,
    },
  ],
  reflect: [
    "God told Cain that sin was crouching at the door, and that he could rule over it. What is crouching at your door right now?",
    "\"Am I my brother's keeper?\" Who has God put in your care that you'd rather not be responsible for?",
    "Enoch and Noah \"walked with God\" in a world going the other way. What would that look like in your week?",
  ],
  sources: [
    { title: "The Bible Recap reading plan, Day 2 (YouVersion)", url: "https://www.bible.com/reading-plans/42399-the-bible-recap-with-tara-leigh-cobble/day/2" },
    { title: "NET Bible note on Genesis 4:7, \"sin is the demon at the door\" (Biblia)", url: "https://biblia.com/bible/gs-netbible/Ge4.7" },
    { title: "tevah, ark / basket (Bible Hub, Strong's 8392)", url: "https://biblehub.com/hebrew/8392.htm" },
    { title: "Ark of Moses (Encyclopedia.com / Encyclopaedia Judaica)", url: "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/ark-moses" },
    { title: "My Jewish Learning: Was Noah Just God's Favorite? (Noach / chen)", url: "https://www.myjewishlearning.com/article/was-noah-just-gods-favorite/" },
    { title: "Leithart: What's in a name? (nacham, Noah)", url: "https://www.patheos.com/blogs/leithart/?p=15455" },
    { title: "hevel, breath (Bible Hub, Strong's 1892)", url: "https://biblehub.com/hebrew/1892.htm" },
    { title: "Sons of God (Wikipedia)", url: "https://en.wikipedia.org/wiki/Sons_of_God" },
    { title: "Gilgamesh flood myth (Wikipedia)", url: "https://en.wikipedia.org/wiki/Gilgamesh_flood_myth" },
    { title: "BibleProject: Why the Design of Noah's Ark Matters", url: "https://www.youtube.com/watch?v=g_oZTU3b-tE" },
  ],
};
