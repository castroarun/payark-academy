import type { BibleStudy } from "../types";

// Acts 1–2. Facts checked 22 Dec 2026:
// - Luke as author, Acts as volume 2 of Luke-Acts, the Acts 1:8 outline (2–7 / 8–12 / 13–28): BibleProject guide to Acts.
// - Dating views (early 60s vs c. 80–90): Bible and Interpretation, "When and Why Was the Acts of the Apostles Written?".
// - Luke and Acts together are more than a quarter of the New Testament: EBSCO Research Starters, "Acts".
// - Title "Acts of the Apostles" first used by Irenaeus (late 2nd century): Wikipedia, "Acts of the Apostles".
// - Sabbath day's journey = 2,000 cubits (about 900 m to 1 km), from rabbinic reading of Joshua 3:4 / Numbers 35:5: ISBE.
// - Pentecost = Feast of Weeks, 50 days after Passover (Leviticus 23:15–16); the later link with the giving of the
//   law at Sinai, and the debate about when it began: Bible Gateway Encyclopedia of the Bible, TheTorah.com.
// - homothumadon "with one accord": 11 times in the Greek NT, 10 in Acts (Thayer via Blue Letter Bible).
// - martys "witness" (Strong's 3144) and koinonia "fellowship" (Strong's 2842): Bible Hub.
// - Psalm 110:1 the most-quoted OT verse in the NT: The Gospel Coalition, "Psalm 110".
// - Counted from the WEB text in this repo: 15 peoples and places in 2:9–11; Matthias named only in Acts 1:23 and 1:26.

export const ACTS_1: BibleStudy = {
  id: "acts-1-2",
  bookId: "acts",
  book: "Acts",
  day: 1,
  chapters: [1, 2],
  title: "Wind and fire: the waiting room and the birthday",
  hook: "Jesus leaves, and the first thing his followers are told to do is… nothing. Wait. Ten days later a sound like wind fills a house, fire rests on 120 ordinary people, and a crowd from 15 lands hears them in their own languages. By evening, 3,000 people have joined.",
  warmup: [
    {
      id: "a1w1",
      q: "Before you read: who wrote Acts, according to the book's own opening line?",
      options: [
        { text: "Peter, the leading apostle in the first chapters.", why: "Peter is the main figure in chapters 1–12, but the book never names him as its writer." },
        { text: "Paul, who writes \"we\" in the travel chapters.", why: "The \"we\" passages begin later (16:10), and Paul is a character described by someone else, not the narrator." },
        { text: "The author of \"the first book\" to Theophilus.", why: "1:1 points back to \"the first book I wrote, Theophilus\": Luke 1:1–4 is addressed to the same man. So Acts is volume two of one work, Luke-Acts. Church tradition names that author Luke, Paul's travelling companion (Colossians 4:14)." },
        { text: "John, who also wrote a Gospel and three letters.", why: "John appears beside Peter in Acts 3–4, but nothing links him to writing this book." },
      ],
      answer: 2,
    },
    {
      id: "a1w2",
      q: "Guess: Pentecost was already a festival before Acts 2. What was it?",
      options: [
        { text: "The festival of Tabernacles, at the end of harvest.", why: "Tabernacles (Booths) is the autumn harvest feast. Pentecost is the Feast of Weeks, 50 days after Passover." },
        { text: "The Feast of Weeks, 50 days after Passover.", why: "Pentecost means \"fiftieth\" in Greek. It's Shavuot, the Feast of Weeks: count seven weeks from Passover and celebrate the wheat harvest on day 50 (Leviticus 23:15–16). It was one of three feasts when pilgrims came to Jerusalem, which is why the city is full in Acts 2." },
        { text: "The day the temple was first dedicated by Solomon.", why: "Solomon dedicated the temple at a different feast (1 Kings 8:2), not on Pentecost." },
        { text: "A fast day remembering the fall of Jerusalem.", why: "That fast (Tisha B'Av) is a different day. Pentecost was a joyful harvest feast." },
      ],
      answer: 1,
    },
  ],
  lookFor: [
    "Read 1:8 twice. It's a map: watch for where the story is in each chapter as you go through Acts.",
    "Count the times the group is \"with one accord\" or \"together\". What are they doing each time?",
    "In 2:9–11, how many peoples and places can you count? Where would they all be going home to?",
    "Peter quotes three Old Testament passages in chapter 2. Find them and notice what each one proves to the crowd.",
  ],
  notes: [
    { ref: "1:1", text: "\"All that Jesus **began** to do and to teach\": the Gospel was the beginning. Acts is what Jesus goes on doing, now through his Spirit and his people." },
    { ref: "1:3", text: "Forty days of appearances. Forty is a testing-and-preparing number in Scripture: Moses on the mountain, Israel's 40 years, Jesus' 40 days in the wilderness." },
    { ref: "1:6", text: "Their question is still about Israel's kingdom and its timing. Jesus doesn't scold them; he changes the subject from **when** to **what you'll do**: be witnesses." },
    { ref: "1:8", text: "The book's table of contents in one verse: Jerusalem (chapters 2–7), Judea and Samaria (8–12), the ends of the earth (13–28)." },
    { ref: "1:9", text: "\"A cloud received him\": in the Old Testament the cloud is God's presence (Exodus 40:34). Jesus goes up into the presence of God, not into space." },
    { ref: "1:11", text: "\"Will come back in the same way\": the angels turn their eyes from the sky to the job. Stop staring up; go and wait in the city." },
    { ref: "1:12", text: "A \"Sabbath day's journey\" was 2,000 cubits, about 900 metres to 1 km: the distance the rabbis allowed on the Sabbath. Olivet is that close to the city." },
    { ref: "1:14", text: "\"With one accord\" is one Greek word, homothumadon. Of its 11 uses in the New Testament, 10 are in Acts. Notice who is in the room: the women, Mary, and Jesus' brothers, who once didn't believe in him (John 7:5)." },
    { ref: "1:15", text: "About 120 people: the whole church on the day it chose a new apostle." },
    { ref: "1:18", text: "Judas's death. Matthew 27:3–8 tells it differently: he hanged himself, and the priests bought the field with his money. Readers have long tried to fit the two together (see the Study tab)." },
    { ref: "1:20", text: "Peter quotes Psalm 69:25 and Psalm 109:8, both psalms of a betrayed man, and reads them about Judas." },
    { ref: "1:22", text: "The test for an apostle here: someone who was with Jesus from John's baptism to the ascension, so they can be a witness \"of his resurrection\"." },
    { ref: "1:26", text: "Casting lots was an accepted way to leave a choice to God (Proverbs 16:33). It's the last time the church does it in the Bible; from chapter 2 on, the Spirit guides." },
    { ref: "2:1", text: "Pentecost, the Feast of Weeks: 50 days after Passover. Jesus died at Passover; the Spirit comes at the next pilgrim feast." },
    { ref: "2:2", text: "\"Wind\": in Greek, pnoē, close to pneuma, the word for spirit and breath. Hebrew does the same with ruach. Remember Genesis 2:7 and Ezekiel 37:9–10: God's breath makes the dead live." },
    { ref: "2:3", text: "Fire is God's presence: the burning bush (Exodus 3:2), the fire on Sinai (Exodus 19:18), the fire that fell when Solomon's temple was dedicated (2 Chronicles 7:1). Now it rests on people. They are becoming God's temple." },
    { ref: "2:6", text: "Each hears in his own language: Babel in reverse. At Babel (Genesis 11) one language split into many and people scattered; here many languages hear one message and people gather." },
    { ref: "2:9", text: "Fifteen peoples and places, from Parthia and Elam in the east to Rome in the west: roughly the world as a Jew in Jerusalem knew it." },
    { ref: "2:13", text: "\"Filled with new wine\": the mockers' explanation. Peter's reply in 2:15 is almost funny: it's only nine in the morning." },
    { ref: "2:15", text: "\"The third hour\": hours were counted from sunrise, so about 9 a.m." },
    { ref: "2:17", text: "Joel 2:28–32. Notice who gets the Spirit: sons and daughters, young and old, even servants. In the Old Testament the Spirit came on chosen leaders; now on \"all flesh\"." },
    { ref: "2:23", text: "Both things at once: God's \"determined counsel\" and human guilt (\"you… crucified\"). Peter doesn't try to resolve it; he states both." },
    { ref: "2:25", text: "Psalm 16:8–11. Peter's argument: David died and his tomb is still here (2:29), so the one who would \"not see decay\" must be someone else." },
    { ref: "2:34", text: "Psalm 110:1, the Old Testament verse quoted most often in the New Testament. Jesus used it himself (Luke 20:41–44)." },
    { ref: "2:37", text: "\"Cut to the heart\": the same crowd that could have shouted at Peter asks, \"What shall we do?\"" },
    { ref: "2:38", text: "Repent (turn around), be baptized in Jesus' name, receive the Spirit. The promise is for \"all who are far off\" (2:39), a phrase Isaiah 57:19 uses." },
    { ref: "2:42", text: "Four things they \"continued steadfastly\" in: teaching, fellowship (koinonia), breaking bread, prayer." },
    { ref: "2:44", text: "\"All things in common\": sharing as anyone had need (2:45). Chapters 4–5 show it was voluntary (5:4), and the next chapters show how hard it was to keep." },
  ],
  study: [
    {
      heading: "Volume two: what Jesus \"began\"",
      body: "Acts opens like a sequel because it is one. Luke 1:1–4 and Acts 1:1 are both addressed to **Theophilus** (\"friend of God\"), and Acts picks up exactly where Luke ended: the ascension near Bethany (Luke 24:50–53). Together the two volumes are more than a quarter of the New Testament.\n\nThe key word is in 1:1: \"all that Jesus **began** both to do and to teach\". The Gospel was Jesus' work in his body; Acts is his work continuing through his Spirit and his people. Some readers suggest a better title would be \"the Acts of the Holy Spirit\". The title we use, \"Acts of the Apostles\", was added later: it's first found in Irenaeus, late in the 2nd century.",
    },
    {
      heading: "Who wrote it, and when?",
      body: "**Author:** the book doesn't name him. Early church tradition says Luke, the doctor and travelling companion of Paul (Colossians 4:14; Philemon 24). Supporting this, some later chapters switch to \"we\" (starting at 16:10), as if the writer joined Paul's journeys.\n\n**Date:** two main views.\n- **Early 60s AD.** The story stops with Paul under house arrest in Rome, waiting for trial, around AD 60–62. If Luke knew how the trial or Paul's life ended, why not say? So he may have written then.\n- **About AD 80–90.** Most modern scholars who write on Acts prefer this. Reasons given: Luke's Gospel seems to use Mark, and may look back on Jerusalem's fall in AD 70; and Acts never mentions Paul's letters.\n\nThe ending is a deliberate puzzle either way. You'll meet it on the last day of the book.",
    },
    {
      heading: "Chapter 1: the waiting room",
      body: "Jesus' last instruction is not \"go\" but \"wait\" (1:4). The disciples still have a political question: \"Are you now restoring the kingdom to Israel?\" (1:6). Jesus doesn't deny the kingdom; he moves them from timetables to a task: **you will receive power, and you will be my witnesses** (1:8).\n\nThen he is \"taken up\" and a cloud receives him. Two men in white (like the two at the empty tomb, Luke 24:4) tell them to stop staring at the sky.\n\nWhat do 120 people do while they wait? They **pray together** (1:14), and they **fix the circle of twelve** (1:15–26). Twelve apostles for the twelve tribes of Israel: Jesus is rebuilding Israel around himself, and Judas's gap has to be filled before the Spirit comes. The method, drawing lots, sounds odd to us, but it was a biblical way of saying \"Lord, you choose\" (1:24).",
    },
    {
      heading: "Two accounts of Judas's death",
      body: "Acts 1:18–19: Judas bought a field, fell headlong and burst open; the field was called **Akeldama**, Aramaic for \"field of blood\".\nMatthew 27:3–8: Judas returned the silver and hanged himself; the priests used the money to buy a potter's field, called \"the field of blood\".\n\nThe main ways readers handle this:\n- **Harmonise:** he hanged himself, and the body later fell (a rope or branch broke); the priests bought the field \"on his behalf\" with his money, so Luke can say he \"obtained\" it.\n- **Two traditions:** the early church remembered Judas's shameful end and the field's grim name, and Matthew and Luke tell different versions of how it happened.\n\nBoth accounts agree on the core: Judas died in disgrace, and a field in Jerusalem was known as the field of blood. Read both and decide which explanation you find convincing.",
    },
    {
      heading: "Chapter 2: why wind, fire and languages?",
      body: "Luke describes the Spirit's arrival with three signs, each loaded with Old Testament meaning:\n1. **Wind** (2:2): the breath of God that gives life (Genesis 2:7; Ezekiel 37:9–14, the valley of dry bones).\n2. **Fire** (2:3): God's presence, as on Sinai (Exodus 19:18) and when fire fell on Solomon's new temple (2 Chronicles 7:1–3). Now the fire rests on each person: the people themselves are becoming God's dwelling place.\n3. **Languages** (2:4–11): Babel reversed. At Babel human pride brought confusion and scattering (Genesis 11:1–9). At Pentecost God's gift brings understanding and gathering.\n\n**Pentecost and Sinai.** Later Jewish tradition remembers Shavuot as the day God gave the law at Sinai. Many Christian readers see Pentecost as its answer: the law written on stone, now the Spirit written on hearts (Jeremiah 31:33; Ezekiel 36:26–27). Scholars debate whether that Sinai link was already made in the 1st century or became central later, after the temple fell in AD 70. So treat it as a rich connection, not a proven fact about what the crowd was thinking.",
    },
    {
      heading: "Peter's sermon: three texts, one claim",
      body: "The same Peter who denied Jesus to a servant girl (Luke 22:56–57) now stands up before thousands. His sermon has a simple shape:\n1. **This is what Joel promised** (2:16–21): the Spirit poured on all kinds of people in the \"last days\".\n2. **You killed Jesus; God raised him** (2:22–24). Both are true: God's plan and their guilt.\n3. **David said so** (2:25–31, Psalm 16): David died and stayed buried, so \"you will not let your Holy One see decay\" must point beyond David, to the Messiah.\n4. **We saw it** (2:32): \"to which we all are witnesses\".\n5. **He now reigns** (2:33–35, Psalm 110:1) and has poured out the Spirit you are watching.\n\nConclusion (2:36): God has made this Jesus, whom you crucified, **both Lord and Christ**. When they ask what to do, the answer is turn, be baptized, receive the gift (2:38).",
    },
    {
      heading: "The first church: 2:42–47",
      body: "Luke gives a snapshot of the new community. They were devoted to:\n- **the apostles' teaching:** learning who Jesus is;\n- **fellowship (koinonia):** a shared life, which here included sharing possessions \"as anyone had need\" (2:45);\n- **breaking bread:** meals together at home, which likely included the Lord's Supper;\n- **prayer:** in the temple and at home.\n\nNotice they still go to the temple daily (2:46). These first believers are Jews who see Jesus as Israel's Messiah, not people starting a new religion.\n\nIs 2:44–45 a command for all churches? Readers differ. Some see a model to follow; many note that it was voluntary (5:4) and that later letters ask for generosity rather than shared ownership (2 Corinthians 8:13–15). Either way, the point is love made practical: nobody in need.",
    },
  ],
  words: [
    {
      word: "Witness",
      hebrew: "μάρτυς",
      translit: "martys", at: "1:8",
      body: "Someone who saw something and tells what they saw: a courtroom word. It's the job Jesus gives in 1:8, and the qualification for an apostle in 1:22. Because so many witnesses were killed for their testimony, the word later took on the meaning it has in English: martyr.",
    },
    {
      word: "With one accord",
      hebrew: "ὁμοθυμαδόν",
      translit: "homothumadon", at: "1:14",
      body: "Literally \"with the same passion\": homo (same) + thumos (strong feeling). Of its 11 uses in the Greek New Testament, 10 are in Acts. It's Luke's favourite way to describe the early church (1:14, 2:46), though he also uses it for crowds united against the apostles (7:57).",
    },
    {
      word: "Spirit, breath, wind",
      hebrew: "πνεῦμα",
      translit: "pneuma", at: "2:2",
      body: "One Greek word covers spirit, breath and wind, like Hebrew ruach. So the \"sound like the rushing of a mighty wind\" (2:2) is a picture: the breath of God arriving, as in Genesis 2:7 and Ezekiel 37. Our \"pneumatic\" (air-driven) and \"pneumonia\" come from the same root.",
    },
    {
      word: "Fellowship",
      hebrew: "κοινωνία",
      translit: "koinonia", at: "2:42",
      body: "Sharing, partnership, having something in common. Related to koinos, \"common\", the same root as \"all things in common\" in 2:44. For Luke, fellowship isn't just being friendly; it's a shared life, including shared money.",
    },
  ],
  crossRefs: [
    { ref: "Luke 1:3", at: "1:1", note: "The first book's opening, addressed to the same Theophilus: Luke wrote an orderly account \"having traced the course of all things accurately\"." },
    { ref: "Luke 24:49", at: "1:4", note: "The end of volume one: \"stay in the city of Jerusalem until you are clothed with power from on high.\" Acts 1:4–8 picks it up word for word." },
    { ref: "Isaiah 49:6", at: "1:8", note: "God's servant will be \"a light to the nations, that you may be my salvation to the end of the earth\": the same horizon as Acts 1:8. Paul quotes it in Acts 13:47." },
    { ref: "Exodus 40:34", at: "1:9", note: "The cloud covers the tabernacle and God's glory fills it. The cloud that receives Jesus is the cloud of God's presence." },
    { ref: "Daniel 7:13", at: "1:9", note: "\"One like a son of man\" comes \"with the clouds of the sky\" to the Ancient of Days and receives a kingdom. The ascension looks like this scene." },
    { ref: "Matthew 27:5-8", at: "1:18", note: "Matthew's account of Judas's death and the \"field of blood\". Compare with Acts 1:18–19." },
    { ref: "Proverbs 16:33", at: "1:26", note: "\"The lot is cast into the lap, but its every decision is from Yahweh.\" Why drawing lots was a way of asking God to choose." },
    { ref: "Leviticus 23:15-16", at: "2:1", note: "The command behind Pentecost: count fifty days from the day after the Sabbath of Passover week, then bring a new grain offering." },
    { ref: "Ezekiel 37:9-10", at: "2:2", note: "\"Come from the four winds, breath, and breathe on these slain\": the dry bones stand up alive. Wind, breath and Spirit are one idea." },
    { ref: "Exodus 19:18", at: "2:3", note: "Sinai: \"Yahweh descended on it in fire.\" God's fire once rested on a mountain; at Pentecost it rests on people." },
    { ref: "Genesis 11:7-9", at: "2:6", note: "Babel: God confuses the one language and scatters the people. Pentecost runs the story backwards." },
    { ref: "Joel 2:28-29", at: "2:17", note: "The prophecy Peter quotes: \"I will pour out my Spirit on all flesh\", on sons and daughters, old and young, servants male and female." },
    { ref: "Psalm 16:10", at: "2:27", note: "\"You will not leave my soul in Sheol, neither will you allow your holy one to see corruption.\" Peter's key text for the resurrection." },
    { ref: "Psalm 110:1", at: "2:34", note: "\"Sit at my right hand, until I make your enemies your footstool.\" The most-quoted Old Testament verse in the New Testament." },
    { ref: "Jeremiah 31:33", at: "2:38", note: "The new covenant: \"I will put my law in their inward parts, and I will write it in their heart.\" Many readers see Pentecost as this promise coming true." },
    { ref: "Deuteronomy 15:4", at: "2:45", note: "\"There will be no poor with you.\" Acts 4:34 echoes it: \"neither was there among them any who lacked.\"" },
  ],
  didYouKnow: [
    "Acts 1:8 is the book's whole outline: Jerusalem (chapters 2–7), Judea and Samaria (8–12), the ends of the earth (13–28). The story ends in Rome, the capital of the known world.",
    "Matthias, chosen in 1:26 to replace Judas, is never mentioned again anywhere in the New Testament. In the WEB text his name appears only twice, both in Acts 1.",
    "The list of nations in 2:9–11 names 15 peoples and places, from Parthia (modern Iran) to Rome.",
    "\"Akeldama\" (1:19) is Aramaic, the everyday language of Jerusalem. Luke keeps the local name and translates it for his Greek readers.",
    "Luke's two books, Luke and Acts, together make up more than a quarter of the New Testament.",
    "The book's title, \"Acts of the Apostles\", isn't in the text. It's first found in Irenaeus, a church leader writing late in the 2nd century.",
  ],
  videos: [
    { youtubeId: "CGbNw855ksw", title: "Book of Acts Summary: A Complete Animated Overview (Part 1)", channel: "BibleProject", length: "8:16", note: "Acts 1–12 in eight minutes: the Spirit as God's presence in a new temple, and the 1:8 map of the book. It covers the next six days, so it's worth watching today." },
  ],
  quiz: [
    {
      id: "a1q1",
      q: "Why does Peter insist (1:21–22) that Judas's replacement must have been with Jesus from John's baptism to the ascension?",
      options: [
        { text: "Only someone Jesus had trained from the start could lead well.", why: "Training mattered, but Peter's stated reason is witness: he must be able to testify to the resurrection (1:22)." },
        { text: "The new apostle must be an eyewitness to Jesus and his resurrection.", why: "That's the job description in 1:22: \"a witness with us of his resurrection\". Apostles in this sense are eyewitnesses who can tell what they saw, which is why there are no more after this generation." },
        { text: "The Twelve had to match Israel's twelve tribes with true disciples.", why: "The number twelve does echo the tribes, but the condition Peter sets is about witness to Jesus' resurrection." },
        { text: "Only someone who'd seen all of Jesus' ministry could teach it fully.", why: "Close, but the purpose Peter names is narrower: to be a witness with them of his resurrection." },
      ],
      answer: 1,
    },
    {
      id: "a1q2",
      q: "What does the speaking in many languages at Pentecost most clearly echo?",
      options: [
        { text: "Babel, where one language split into many, now reversed.", why: "At Babel (Genesis 11) languages divided and people scattered. At Pentecost many languages hear one message and people gather. Luke's list of nations (2:9–11) underlines it." },
        { text: "Sinai, where Jewish tradition said the law was heard in many tongues.", why: "Some later Jewish writings say that, and Sinai echoes are real, but languages scattered at Babel and now understood is the clearest echo." },
        { text: "Joel's prophecy that God's Spirit would be poured out on all flesh.", why: "Peter quotes Joel to explain the Spirit, but the many languages most clearly echo Babel reversed." },
        { text: "Isaiah's promise that the nations would stream to Jerusalem.", why: "A real theme behind the crowd from many nations, but the languages themselves echo Babel." },
      ],
      answer: 0,
    },
    {
      id: "a1q3",
      q: "In 2:29 Peter points out that David's tomb is \"with us to this day\". Why does that matter for his argument?",
      options: [
        { text: "It reminds them that David himself expected a future king.", why: "Peter does say David was a prophet who foresaw the Christ, but the tomb's point is that David's body did see decay." },
        { text: "It shows that the crowd could check his facts for themselves.", why: "Part of the force, but the argument is that David decayed in his tomb, so Psalm 16 can't be about him." },
        { text: "It shows Psalm 16's \"not see decay\" can't be about David himself.", why: "David died, was buried and decayed, and his tomb is right there. So when Psalm 16 says God's Holy One won't see decay, it must point to someone else: the Messiah, whom God raised (2:31–32)." },
        { text: "It shows David's hope was for resurrection at the end of time.", why: "Peter's argument goes the other way: David's body is still in the tomb, so the psalm points to someone else." },
      ],
      answer: 2,
    },
    {
      id: "a1q4",
      q: "Matthew and Acts describe Judas's death differently. What do both accounts agree on?",
      options: [
        { text: "That Judas bought the field with the silver himself, before he died.", why: "Acts says \"this man obtained a field\"; Matthew says the priests bought it. Both agree he died in disgrace and the field was called the field of blood." },
        { text: "That Judas regretted what he'd done and tried to return the money.", why: "Matthew says he was remorseful and returned it; Acts doesn't. Both agree on the disgrace and the \"field of blood\"." },
        { text: "That the priests used the money to buy a burial field.", why: "That's Matthew's account; Acts tells it differently. Both agree on the disgrace and the \"field of blood\"." },
        { text: "That he died in disgrace and a field was called \"field of blood\".", why: "Both agree on the core: a shameful death and a field in Jerusalem known as the field of blood (Akeldama). They differ on how he died and who bought the field." },
      ],
      answer: 3,
    },
    {
      id: "a1q5",
      q: "In 1:6 the disciples ask if Jesus will now restore the kingdom to Israel. How does he answer?",
      options: [
        { text: "He tells them the kingdom will be spiritual, not political.", why: "A common reading, but he doesn't correct the hope itself; he sets the timing aside and gives them a task." },
        { text: "He sets the timing aside and gives them a task: be my witnesses.", why: "\"It isn't for you to know times or seasons\" (1:7), \"but you will receive power… you will be witnesses\" (1:8). He moves them from the calendar to the mission." },
        { text: "He says it will come once the gospel reaches the ends of the earth.", why: "1:8 does map the mission, but Jesus doesn't tie it to the kingdom's timing; he says the timing isn't theirs to know." },
        { text: "He says it will come soon, after they receive the Spirit.", why: "He promises the Spirit soon (1:5, 8), but says the times are not theirs to know." },
      ],
      answer: 1,
    },
    {
      id: "a1q6",
      q: "Joel's prophecy, quoted in 2:17–18, stresses something new about who receives the Spirit. What?",
      options: [
        { text: "Israel first, and then the nations: Jews and Gentiles alike.", why: "Acts later shows the Spirit reaching Gentiles, but Joel's stress is on every kind of person: sons and daughters, young, old, servants." },
        { text: "It will come with visible signs in the sky and on earth.", why: "Joel mentions signs too (2:19–20), but the new emphasis is who receives it: all kinds of people." },
        { text: "Every believer, not only the prophets, priests and leaders.", why: "Close, but Joel's lines stress range: sons and daughters, young, old, even servants, men and women." },
        { text: "All kinds of people: sons and daughters, young, old, servants too.", why: "In much of the Old Testament the Spirit came on chosen leaders: judges, kings, prophets. Joel promises the Spirit on \"all flesh\": men and women, young and old, slaves too. Pentecost is that promise arriving." },
      ],
      answer: 3,
    },
  ],
  reflect: [
    "Jesus' first instruction was \"wait\". What are you being asked to wait for right now, and how could you wait the way the 120 did (together, praying)?",
    "The disciples wanted a timetable; Jesus gave them a task. Where do you want to know \"when\" before you'll do \"what\"?",
    "Peter went from denying Jesus to a servant girl to preaching to thousands. Write down one thing you're afraid to say or do that this story speaks to.",
    "Which of the four in 2:42 (teaching, fellowship, breaking bread, prayer) is strongest in your life now, and which is weakest?",
  ],
  sources: [
    { title: "BibleProject guide: Acts (Luke-Acts as one work, the 1:8 outline)", url: "https://bibleproject.com/guides/book-of-acts/" },
    { title: "When and Why Was the Acts of the Apostles Written? (Bible and Interpretation)", url: "https://bibleinterp.arizona.edu/opeds/actapo358006" },
    { title: "Acts: Research Starters (EBSCO), Luke-Acts over a quarter of the New Testament", url: "https://www.ebsco.com/research-starters/religion-and-philosophy/acts" },
    { title: "Acts of the Apostles: name first used by Irenaeus (Wikipedia)", url: "https://en.wikipedia.org/wiki/Acts_of_the_Apostles" },
    { title: "Sabbath Day's Journey (International Standard Bible Encyclopedia)", url: "https://www.biblestudytools.com/encyclopedias/isbe/sabbath-days-journey.html" },
    { title: "Pentecost / Feast of Weeks (Encyclopedia of the Bible, Bible Gateway)", url: "https://www.biblegateway.com/resources/encyclopedia-of-the-bible/Pentecost" },
    { title: "Shavuot: how the festival of harvest grew, and when it became the feast of the Torah (TheTorah.com)", url: "https://www.thetorah.com/article/shavuot-how-the-festival-of-harvest-grew" },
    { title: "homothumadon, \"with one accord\" (Blue Letter Bible, Thayer's index)", url: "https://www.blueletterbible.org/lexicon/g3661/mgnt" },
    { title: "martys, \"witness\" (Bible Hub, Strong's 3144)", url: "https://biblehub.com/greek/3144.htm" },
    { title: "koinonia, \"fellowship\" (Bible Hub, Strong's 2842)", url: "https://biblehub.com/greek/2842.htm" },
    { title: "Psalm 110:1, the Old Testament verse the New Testament quotes most (The Gospel Coalition)", url: "https://www.thegospelcoalition.org/article/psalm-110/" },
    { title: "World English Bible (public domain)", url: "https://ebible.org/web/" },
  ],
};
