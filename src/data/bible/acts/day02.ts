import type { BibleStudy } from "../types";

// Acts 3–4. Facts checked 24 Dec 2026:
// - Beautiful Gate: location uncertain; often identified with the Nicanor Gate (Corinthian bronze, Josephus); the Greek
//   hōraios can also mean "timely": Wikipedia "Beautiful Gate"; Lexham Bible Dictionary (Biblia); ISBE "Gate, the Beautiful".
// - Annas high priest AD 6–15, deposed by Valerius Gratus; Caiaphas AD 18–36, his son-in-law (John 18:13); five of Annas's
//   sons later held the office: Encyclopedia of the Bible (Bible Gateway) "Caiaphas"; Wikipedia "Annas".
// - agrammatos / idiōtēs in 4:13: Thayer (via Blue Letter Bible) "unversed in the learning of the Jewish schools", cf. John
//   7:15; Trench's Synonyms; T. J. Kraus, New Testament Studies (1999) on the words as neutral, not an insult.
// - archēgos "Prince / Author" (3:15), also Hebrews 2:10, 12:2: Bible Hub Strong's 747.
// - BibleProject "Holy Spirit" theme video, 4:11: bibleproject.com/videos/holy-spirit.
// - All quotations checked against the WEB text in this repo (Deut 18:15,19; Gen 22:18; Ps 118:22; Ps 2:1–2; Isa 35:6).

export const ACTS_2: BibleStudy = {
  id: "acts-3-4",
  bookId: "acts",
  book: "Acts",
  day: 2,
  chapters: [3, 4],
  title: "Silver and gold have I none: a healing, an arrest, a prayer",
  hook: "A man who has never walked is carried to the temple gate every day to beg. Peter has no money to give him. What he gives instead gets the man leaping through the temple, gets Peter and John a night in custody, and puts two fishermen in front of the same high priests who handed Jesus to Pilate.",
  warmup: [
    {
      id: "a2w1",
      q: "Before you read: the Sadducees arrest Peter and John in 4:1–2. What did the Sadducees not believe in?",
      options: [
        { text: "The temple and its sacrifices, which they wanted to end.", why: "The opposite: the chief priests who ran the temple were mostly Sadducees." },
        { text: "The resurrection of the dead, and so of Jesus too.", why: "Luke tells us they say \"there is no resurrection\" (Acts 23:8; Luke 20:27). So preaching \"in Jesus the resurrection from the dead\" (4:2) hits them twice: it's a doctrine they reject, and it's about a man their leaders had executed." },
        { text: "The law of Moses, which they said was out of date.", why: "No: the Sadducees held to the written law of Moses. It was later traditions and the resurrection they rejected." },
        { text: "The coming of a Messiah from the family of David.", why: "That's not what 4:2 says upset them. The issue is the resurrection." },
      ],
      answer: 1,
    },
    {
      id: "a2w2",
      q: "Guess: how old was the man who was healed?",
      options: [
        { text: "A boy of about twelve, carried by his parents.", why: "4:22 gives his age, and he's an adult." },
        { text: "A young man of about twenty, newly brought there.", why: "No: 3:2 says he was laid there daily, and 4:22 gives a much older age." },
        { text: "More than forty, lame from birth all that time.", why: "4:22: \"more than forty years old\". Luke saves the detail to the end of the story: everyone in Jerusalem had known this man as lame for decades, which is why the council \"can't deny it\" (4:16)." },
        { text: "Over seventy, which is why the crowd knew him well.", why: "Close in spirit, but 4:22 says \"more than forty\"." },
      ],
      answer: 2,
    },
  ],
  lookFor: [
    "Peter says \"look at us\" in 3:4, then \"why do you look at us?\" in 3:12. What changes between the two?",
    "Count how often \"the name\" of Jesus comes up in these two chapters. Why does Luke keep repeating it?",
    "Peter's two speeches (3:12–26 and 4:8–12) each quote the Old Testament. Find the quotes.",
    "Notice what the believers pray for in 4:29–30, and what they don't pray for.",
  ],
  notes: [
    { ref: "3:1", text: "\"The ninth hour\": about 3 p.m. (hours counted from sunrise), one of the regular times of prayer at the temple. The first believers still keep the temple's hours." },
    { ref: "3:2", text: "The \"Beautiful\" gate isn't named this way anywhere else. Many link it to the Nicanor Gate, made of Corinthian bronze; others to an outer eastern gate. Its exact place is uncertain." },
    { ref: "3:4", text: "\"Look at us\": Peter wants the man's full attention, not his hand held out to the crowd." },
    { ref: "3:6", text: "\"What I have, that I give you\": the apostles have no money and no status, but they have the name of Jesus. Compare 4:35: soon money is laid at their feet, but it isn't what heals." },
    { ref: "3:8", text: "\"Walking, leaping, and praising God\". Isaiah 35:6 pictured God's coming rescue this way: \"Then the lame man will leap like a deer.\"" },
    { ref: "3:11", text: "Solomon's porch: a covered walkway (a colonnade) in the temple courts. Jesus walked and taught there too (John 10:23), and the believers will meet there (5:12)." },
    { ref: "3:12", text: "Peter turns the attention away from himself at once: not \"our own power or godliness\"." },
    { ref: "3:13", text: "\"His Servant Jesus\": an echo of Isaiah's suffering servant, who is \"exalted and lifted up\" after suffering (Isaiah 52:13)." },
    { ref: "3:14", text: "The contrast is sharp: they rejected \"the Holy and Righteous One\" and asked for a murderer instead (Barabbas, Luke 23:18–19)." },
    { ref: "3:15", text: "\"The Prince of life\": the Greek archēgos means leader, founder, pioneer. They killed the one who leads people into life." },
    { ref: "3:17", text: "\"In ignorance\": Peter accuses and opens a door in the same breath. Jesus prayed \"they don't know what they are doing\" (Luke 23:34)." },
    { ref: "3:19", text: "\"Turn again… times of refreshing\": repentance isn't only feeling sorry; it leads to being refreshed by God." },
    { ref: "3:21", text: "\"The restoration of all things\": the same root as the disciples' question in 1:6 about \"restoring\" the kingdom. The answer is bigger than they asked." },
    { ref: "3:22", text: "Deuteronomy 18:15: God would raise up a prophet like Moses. Peter says it's Jesus." },
    { ref: "3:25", text: "Genesis 22:18, God's promise to Abraham: all the families of the earth blessed through his offspring. The \"ends of the earth\" from 1:8 were in the plan from Abraham on." },
    { ref: "3:26", text: "\"To you first\": the message goes to Israel first, then out to the nations. Paul says the same (Romans 1:16)." },
    { ref: "4:1", text: "The \"captain of the temple\" ran the temple police. The arrest comes from the people in charge of the temple itself." },
    { ref: "4:4", text: "About 5,000 men believe. The Greek word means men, not people, so the total with women and children was likely larger." },
    { ref: "4:6", text: "Annas had been high priest AD 6–15 and was still powerful; Caiaphas, his son-in-law, held the office AD 18–36. The same men who questioned Jesus (John 18:13, 24)." },
    { ref: "4:7", text: "\"By what power, or in what name?\": they ask the exact question Peter wants to answer." },
    { ref: "4:8", text: "\"Filled with the Holy Spirit\": Jesus promised this for exactly this moment (Luke 12:11–12)." },
    { ref: "4:11", text: "Psalm 118:22, the rejected stone. Jesus quoted it to the same leaders (Luke 20:17). Now Peter says it to their faces: you are the builders." },
    { ref: "4:12", text: "\"No other name\": in the setting of this healing, \"saved\" covers both the man's body made whole and salvation itself. The same Greek word is used for both." },
    { ref: "4:13", text: "\"Unlearned and ignorant\": not stupid. The words mean without formal training in the law, and ordinary laymen. What they noticed instead: \"they had been with Jesus\"." },
    { ref: "4:16", text: "\"We can't deny it\": the council admits the miracle and still tries to stop the message." },
    { ref: "4:19", text: "\"Judge for yourselves\": the first time in Acts that God's command and human authority clash. Peter says it again more sharply in 5:29." },
    { ref: "4:24", text: "\"With one accord\" again. Their first response to threats is to pray together, and they start with God as Creator: the threat is small next to him." },
    { ref: "4:25", text: "Psalm 2:1–2: nations rage, rulers plot against the Lord and his anointed. They read their own week through it: Herod, Pilate, the nations, the people." },
    { ref: "4:29", text: "They don't ask for the threats to stop, or for protection. They ask for boldness." },
    { ref: "4:31", text: "The place shakes and they are filled with the Spirit again. Being \"filled\" isn't once only: Peter was filled in 2:4 and again in 4:8." },
    { ref: "4:32", text: "\"One heart and soul… all things in common\". Luke repeats the picture from 2:44–45, with more detail." },
    { ref: "4:34", text: "\"Neither was there among them any who lacked\": an echo of Deuteronomy 15:4, \"there will be no poor with you\"." },
    { ref: "4:36", text: "Barnabas, \"Son of Encouragement\": a nickname from the apostles. He'll be the one who vouches for Paul (9:27) and travels with him (13:2)." },
    { ref: "4:37", text: "A Levite with a field. Levites had no tribal land in Israel (Numbers 18:23–24), but they could own property, as Jeremiah, a priest, bought a field (Jeremiah 32:7–9)." },
  ],
  study: [
    {
      heading: "\"What I have, that I give you\"",
      body: "Chapter 3 opens quietly: two apostles walking to afternoon prayer. The man at the gate has been there every day, probably for years. He expects coins.\n\nPeter's line is the heart of the story: \"I have no silver or gold, but what I have, that I give you\" (3:6). The apostles are poor; what they carry is **the name of Jesus**. The healing is total and immediate: feet and ankles strong, the man walking, leaping, praising God, and going **into** the temple. A man who was kept at the door now walks inside.\n\nLuke doesn't tell us the man's name. He tells us his age (over 40, 4:22) and that everyone knew him. That's the point: this can't be faked or denied (4:16).",
    },
    {
      heading: "Peter's second sermon (3:12–26)",
      body: "A crowd gathers in Solomon's porch. Peter's sermon follows the same lines as at Pentecost:\n1. **It wasn't us** (3:12). Not our power, not our holiness.\n2. **You rejected him; God raised him** (3:13–15). Notice the titles: Servant, Holy and Righteous One, Prince (founder) of life.\n3. **His name did this** (3:16).\n4. **You acted in ignorance; now turn** (3:17–19). Accusation and invitation in the same breath.\n5. **The prophets said so** (3:21–25): Moses promised a prophet like himself (Deuteronomy 18:15); God promised Abraham a blessing for every family on earth (Genesis 22:18).\n\nNotice what Peter does with Israel's own Scriptures: Jesus isn't a break from Israel's story but its fulfilment. And \"to you first\" (3:26): the blessing comes to Israel first, then through Israel to everyone.",
    },
    {
      heading: "Before the council (4:1–22)",
      body: "The temple leaders arrest Peter and John that evening. Next morning they face the council, the same leaders who tried Jesus: **Annas**, high priest AD 6–15 and still powerful; **Caiaphas**, his son-in-law and the serving high priest (AD 18–36); and the high priest's family.\n\nTheir question: \"By what power, or in what name, have you done this?\" (4:7). Peter, filled with the Spirit, answers it head on:\n- the name is Jesus of Nazareth, **whom you crucified, whom God raised** (4:10);\n- he's the stone you builders threw away, now the cornerstone (Psalm 118:22);\n- there's salvation in no other name (4:12).\n\nThe council is stuck. The healed man is standing there (4:14); the whole city knows (4:16). So they fall back on threats: don't speak in this name. Peter and John's answer is short and calm: \"Whether it is right in the sight of God to listen to you rather than to God, judge for yourselves, for we can't help telling the things which we saw and heard\" (4:19–20).",
    },
    {
      heading: "\"Unlearned and ignorant\": what the council saw",
      body: "In 4:13 the council notices two things about Peter and John: they are **bold**, and they are **agrammatoi kai idiōtai**, translated \"unlearned and ignorant\" (KJV) or \"uneducated, common men\".\n\nThese aren't insults like \"stupid\". **Agrammatos** means without formal schooling in the law: John 7:15 asks the same of Jesus, \"How does this man know letters, having never been educated?\" **Idiōtēs** means a private person, a layman, not a trained specialist. (English \"idiot\" comes from it, but the meaning drifted much later.)\n\nSo the surprise is: men with no rabbinic training are arguing from Scripture before the experts, and doing it well. The council's explanation is the best line in the chapter: \"they had been with Jesus.\"",
    },
    {
      heading: "The prayer under pressure (4:23–31)",
      body: "Released, Peter and John go back to \"their own company\" and report the threats. The group's response is to pray, together. Luke gives the prayer in full, and its shape is worth studying:\n1. **Start with who God is**: Maker of heaven, earth, sea and everything in them (4:24).\n2. **Read the moment through Scripture**: Psalm 2, where nations and rulers rage against God's anointed (4:25–26). They see Herod, Pilate, the nations and Israel's leaders in it (4:27).\n3. **Trust God's plan**: even this happened within what God's hand had planned (4:28).\n4. **Ask for boldness, not safety** (4:29), and for God to keep healing in Jesus' name (4:30).\n\nThe answer is immediate: the place shakes, they are filled with the Spirit, and they speak with boldness (4:31). It's a small Pentecost, and it shows the Spirit's filling can happen again.",
    },
    {
      heading: "One heart, and Barnabas (4:32–37)",
      body: "Luke closes with another snapshot of the community, fuller than 2:44–45. \"One heart and soul\"; nobody called their things their own; owners of land or houses sold them and brought the money to the apostles, and it was given out \"as anyone had need\". The result echoes God's hope for Israel in Deuteronomy 15:4: no poor among you.\n\nThen Luke zooms in on one example: **Joseph, nicknamed Barnabas**, \"Son of Encouragement\", a Levite from Cyprus, who sells a field. Remember him: he'll stand up for Paul when nobody trusts him (9:27) and travel with him on the first mission (13:2).\n\nThe next scene (5:1–11) is the shadow side of this generosity: a couple who pretend to give everything. Luke puts the good example right before the bad one on purpose.",
    },
  ],
  words: [
    {
      word: "Prince, founder, pioneer",
      hebrew: "ἀρχηγός",
      translit: "archēgos", at: "3:15",
      body: "Someone who goes first and leads others after him: a founder, a pioneer, a leader. Peter calls Jesus \"the archēgos of life\" (3:15) and again in 5:31. Hebrews uses the same word for Jesus as the \"author\" of salvation and of faith (Hebrews 2:10, 12:2). They killed the one who leads the way into life.",
    },
    {
      word: "Name",
      hebrew: "ὄνομα",
      translit: "onoma", at: "3:6",
      body: "In the Bible a name stands for the person, with his authority and presence. \"In the name of Jesus Christ of Nazareth\" (3:6) means acting with his authority, as his representative. That's why the council's question is \"in what name?\" (4:7) and why they forbid speaking \"in this name\" (4:17).",
    },
    {
      word: "Boldness",
      hebrew: "παρρησία",
      translit: "parrēsia", at: "4:13",
      body: "Literally \"saying everything\": speaking openly, freely, without fear. The council notices it in 4:13; the believers pray for it in 4:29; they receive it in 4:31. Acts ends on this word too: Paul preaching \"with all boldness\" (28:31).",
    },
    {
      word: "Unlearned, layman",
      hebrew: "ἀγράμματος, ἰδιώτης",
      translit: "agrammatos, idiōtēs", at: "4:13",
      body: "Agrammatos: without formal schooling (here, in the law). Idiōtēs: a private person, not a trained specialist. Together they mean \"not professionals\", not \"fools\". English \"idiot\" comes from idiōtēs, but that meaning came much later.",
    },
  ],
  crossRefs: [
    { ref: "Isaiah 35:6", at: "3:8", note: "\"Then the lame man will leap like a deer, and the tongue of the mute will sing.\" A picture of God's coming rescue, acted out at the temple gate." },
    { ref: "Luke 5:24-25", at: "3:7", note: "Jesus heals a paralysed man, who \"rose up… and departed to his house, glorifying God\". Peter's healing mirrors his master's." },
    { ref: "John 10:23", at: "3:11", note: "\"Jesus was walking in the temple, in Solomon's porch.\" The apostles teach where Jesus taught." },
    { ref: "Isaiah 52:13", at: "3:13", note: "\"Behold, my servant will deal wisely. He will be exalted and lifted up, and will be very high.\" The servant who suffers and is then glorified." },
    { ref: "Luke 23:34", at: "3:17", note: "\"Father, forgive them, for they don't know what they are doing.\" Peter's \"you did this in ignorance\" echoes Jesus' prayer on the cross." },
    { ref: "Deuteronomy 18:15", at: "3:22", note: "\"Yahweh your God will raise up to you a prophet from among you, of your brothers, like me. You shall listen to him.\" The prophet like Moses." },
    { ref: "Genesis 22:18", at: "3:25", note: "\"All the nations of the earth will be blessed by your offspring.\" God's promise to Abraham, the root of the mission to the nations." },
    { ref: "John 18:13", at: "4:6", note: "Jesus was taken first to Annas, \"for he was father-in-law to Caiaphas, who was high priest that year.\" Same men, same room." },
    { ref: "Luke 12:11-12", at: "4:8", note: "\"When they bring you before the synagogues, the rulers, and the authorities… the Holy Spirit will teach you in that same hour what you must say.\" Promise kept." },
    { ref: "Psalm 118:22", at: "4:11", note: "\"The stone which the builders rejected has become the cornerstone.\" Jesus applied it to himself (Luke 20:17)." },
    { ref: "John 7:15", at: "4:13", note: "\"How does this man know letters, having never been educated?\" The same surprise the council feels about Peter and John." },
    { ref: "Acts 5:29", at: "4:19", note: "\"We must obey God rather than men.\" Peter's sharper version of the same answer, at the next arrest." },
    { ref: "Psalm 2:1-2", at: "4:25", note: "\"Why do the nations rage… the rulers take counsel together, against Yahweh, and against his Anointed.\" The psalm the church prays." },
    { ref: "Deuteronomy 15:4", at: "4:34", note: "\"There will be no poor with you.\" The community lives out what the law hoped for." },
    { ref: "Acts 9:27", at: "4:36", note: "\"But Barnabas took him, and brought him to the apostles.\" The Son of Encouragement vouches for Saul when nobody else will." },
  ],
  didYouKnow: [
    "The Greek name of the gate, hōraios, usually means beautiful, but it can also mean \"at the right time\". Scholars still disagree about which gate it was.",
    "Annas had stopped being high priest in AD 15, yet Luke still calls him \"the high priest\" in 4:6. Five of his sons later held the office, and so did his son-in-law Caiaphas.",
    "The English word \"idiot\" comes from idiōtēs (4:13), which simply meant a private person or layman. The insulting meaning came much later.",
    "Psalm 118:22, the rejected stone that became the cornerstone, is quoted or echoed in the Gospels, Acts and 1 Peter (1 Peter 2:7). Peter, who quotes it here, uses it again in his letter.",
    "\"Barnabas\" was a nickname the apostles gave Joseph (4:36). His real name almost disappears; the nickname is how the whole New Testament knows him.",
  ],
  videos: [
    { youtubeId: "oNNZO9i1Gjc", title: "Holy Spirit (Why the Holy Spirit Isn't Just a \"Force\")", channel: "BibleProject", length: "4:11", note: "What \"spirit\" (ruach, pneuma) means in the Bible, from Genesis 1 to Pentecost. Useful for 4:8 and 4:31, where believers are \"filled\" again." },
  ],
  quiz: [
    {
      id: "a2q1",
      q: "Why does Peter say \"Why do you fasten your eyes on us?\" (3:12) after telling the man \"Look at us\" (3:4)?",
      options: [
        { text: "He wants the crowd to look to the healed man, not at the apostles.", why: "Close, but the point is where they look for the power: not to Peter and John's own godliness, but to Jesus." },
        { text: "He wants the man's attention, but not the crowd's praise.", why: "\"Look at us\" was to get the man's attention for what Jesus would do. Once the crowd starts staring at the apostles as if they did it, Peter points away from himself: \"as though by our own power or godliness\"." },
        { text: "He's turning the crowd's amazement into a chance to preach.", why: "True of what follows, but the question's point is the contrast: the man's attention, yes; the crowd's praise, no." },
        { text: "He's pointing them to the man's own faith as the cause.", why: "Faith is mentioned in 3:16, but it's faith in Jesus' name. Peter's contrast is the man's attention, yes; the crowd's praise for the apostles, no." },
      ],
      answer: 1,
    },
    {
      id: "a2q2",
      q: "What did the council mean when they saw Peter and John were \"unlearned and ignorant\" (4:13)?",
      options: [
        { text: "That they had little schooling and could barely read.", why: "\"Unlearned\" (agrammatos) can mean that, but in context it means not trained as rabbis: laymen speaking boldly." },
        { text: "That they spoke plainly, without any rhetorical training.", why: "Partly the impression, but the words point to formal training: they weren't schooled as rabbis." },
        { text: "That they hadn't been trained as rabbis; they were laymen.", why: "Agrammatos: without formal schooling in the law. Idiōtēs: a layman, not a specialist. The surprise is that such men argue from Scripture so boldly. The explanation: \"they had been with Jesus\"." },
        { text: "That they were fishermen from Galilee, not Jerusalem.", why: "True of their background, but the phrase is about training: they hadn't studied as rabbis." },
      ],
      answer: 2,
    },
    {
      id: "a2q3",
      q: "What do the believers ask God for in their prayer after the threats (4:29–30)?",
      options: [
        { text: "That God would turn the leaders' hearts so they'd stop.", why: "A natural prayer, but they don't ask that; they ask for boldness to keep speaking, and for healing." },
        { text: "That God would protect them while they kept preaching.", why: "Close, but they don't ask for safety; they ask for boldness, and for signs in Jesus' name." },
        { text: "That God would show he was with them, as he had with the prophets.", why: "They do ask for signs, but the heart of the prayer is boldness to keep speaking." },
        { text: "Boldness to keep speaking, and more healing in Jesus' name.", why: "\"Grant to your servants to speak your word with all boldness, while you stretch out your hand to heal\" (4:29–30). They pray to keep doing exactly what got them arrested." },
      ],
      answer: 3,
    },
    {
      id: "a2q4",
      q: "Why does Peter quote God's promise to Abraham (Genesis 22:18) at the end of his sermon in 3:25?",
      options: [
        { text: "To show that blessing every family on earth was the plan.", why: "\"All the families of the earth will be blessed through your offspring.\" The mission to the ends of the earth (1:8) isn't a new idea: it was promised to Abraham, and it comes first to Abraham's children (3:26)." },
        { text: "To show that the promise to Abraham came true first for Israel.", why: "Peter does say \"to you first\" (3:26), but the quote's point is the scope: all families of the earth." },
        { text: "To show the healing as a sign of God keeping his covenant.", why: "The covenant is in view, but the quoted words stress who is blessed: every family on earth." },
        { text: "To show Jesus as Abraham's offspring through whom blessing comes.", why: "That's part of it, but the reason for this quote is the plan's reach: every family on earth." },
      ],
      answer: 0,
    },
    {
      id: "a2q5",
      q: "Which Old Testament text does Peter use in front of the council to say the leaders rejected Jesus (4:11)?",
      options: [
        { text: "Isaiah 53: the servant who was despised and rejected by men.", why: "That passage fits the theme, and 3:13 echoes Isaiah's servant, but 4:11 quotes a psalm." },
        { text: "Psalm 22: the righteous sufferer who is mocked by his enemies.", why: "Psalm 22 is quoted at the cross in the Gospels, not here." },
        { text: "Psalm 118: the stone the builders rejected became the cornerstone.", why: "Psalm 118:22. Jesus used it about himself to the same leaders (Luke 20:17). Peter makes it pointed: \"you, the builders\"." },
        { text: "Daniel 2: the stone cut without hands that fills the whole earth.", why: "A stone image, but a different one. Peter quotes the rejected cornerstone of Psalm 118." },
      ],
      answer: 2,
    },
    {
      id: "a2q6",
      q: "Why does Luke make a point of telling us the healed man was \"more than forty years old\" (4:22)?",
      options: [
        { text: "To show he was old enough to testify before the council.", why: "Age did matter for witnesses in some settings, but Luke's point is that decades of lameness made the miracle undeniable." },
        { text: "Because he'd been lame for decades, the miracle couldn't be denied.", why: "Lame from birth and over forty: everyone in Jerusalem knew him. It explains why the council admits \"we can't deny it\" (4:16) and can only threaten." },
        { text: "To echo the forty years Israel wandered before entering the land.", why: "An attractive echo, but Luke's stated purpose is that a man lame from birth for 40+ years couldn't be faked." },
        { text: "To show how long he had begged at the gate, known to all.", why: "Close, and the crowd knew him (3:10), but the age is given to show the miracle couldn't be denied." },
      ],
      answer: 1,
    },
  ],
  reflect: [
    "\"What I have, that I give you\" (3:6). You may not have what people expect from you. What do you have that you could give someone this week?",
    "People noticed Peter and John \"had been with Jesus\" (4:13). What would make that noticeable in you, at work or at the gym?",
    "Under threat, the believers prayed for boldness, not safety. Where in your life would you pray for safety first? What would praying for boldness look like there?",
    "Barnabas got a nickname for what he did for others: Son of Encouragement. What nickname would your habits earn you? Who could you encourage today?",
  ],
  sources: [
    { title: "Beautiful Gate (Wikipedia): location debate; hōraios can mean \"timely\"", url: "https://en.wikipedia.org/wiki/Beautiful_Gate" },
    { title: "Beautiful Gate (Lexham Bible Dictionary, Biblia): Nicanor or Shushan Gate", url: "https://biblia.com/books/lbd/word/Beautiful_Gate" },
    { title: "Gate, the Beautiful (International Standard Bible Encyclopedia)", url: "https://www.biblestudytools.com/dictionary/gate-the-beautiful/" },
    { title: "Caiaphas (Encyclopedia of the Bible, Bible Gateway): dates, Annas", url: "https://www.biblegateway.com/resources/encyclopedia-of-the-bible/Caiaphas" },
    { title: "Annas (Wikipedia): high priest AD 6–15; his sons in office", url: "https://en.wikipedia.org/wiki/Annas" },
    { title: "agrammatos (Blue Letter Bible, Thayer's Lexicon)", url: "https://www.blueletterbible.org/lexicon/g62/mgnt" },
    { title: "Trench's Synonyms: agrammatos and idiōtēs (StudyLight)", url: "https://www.studylight.org/lexicons/trench/unlearned.html" },
    { title: "Kraus, \"Uneducated, Ignorant, or Even Illiterate?\" New Testament Studies 45 (1999)", url: "https://www.cambridge.org/core/journals/new-testament-studies/article/abs/uneducated-ignorant-or-even-illiterate-aspects-and-background-for-an-understanding-of-apammatoi-and-iitai-in-acts-413/33DA1E01344A050F7FE78C3F9C16F96C" },
    { title: "archēgos, \"prince, founder\" (Bible Hub, Strong's 747)", url: "https://biblehub.com/greek/747.htm" },
    { title: "parrēsia, \"boldness\" (Bible Hub, Strong's 3954)", url: "https://biblehub.com/greek/3954.htm" },
    { title: "BibleProject: Holy Spirit (video, 4:11)", url: "https://bibleproject.com/videos/holy-spirit/" },
    { title: "World English Bible (public domain)", url: "https://ebible.org/web/" },
  ],
};
