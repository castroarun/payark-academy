import type { Devotion } from "../devotions";

// Devotion for Sun 27 Dec 2026: Genesis 1:1–2 and Job 12:7–10, with Job 12:1–6 as setting. Facts checked 26 Dec 2026:
// - tohu wa-bohu "formless and void"; bohu apparently coined to rhyme with tohu; the pair returns in Jeremiah 4:23
//   (Wikipedia "Genesis 1:2", citing Alter 2004; Isaiah 34:11 also uses both words).
// - merachefet "hovering": this form only here and in Deuteronomy 32:11, of an eagle over its young
//   (NET note via Biblia; Carasik on Gen 1:2).
// - ruach elohim can also be read "a mighty wind" (Wikipedia "Genesis 1:2").
// - Job 12:9 is the only place in the poetic dialogue where Job or his friends use the name Yahweh, and some
//   manuscripts have "God" there (Reformation Study Bible at Job 38:1; Barnes; Guzik). The same phrase,
//   "Yahweh's hand has done this", is in Isaiah 41:20.
// - Job 12:1–3 is a sarcastic reply to Zophar; 12:7 begins God's hand in creation (12:7–12): Enduring Word; Wikipedia "Job 12".
// - In Job 12:10 "breath of all mankind" is ruach (Darby/YLT "spirit"), the same word as Genesis 1:2.
// Verse quotes copied from the WEB text.

export const DEVOTION_2026_12_27: Devotion = {
  id: "2026-12-27",
  date: "2026-12-27",
  bookDay: "January 3",
  bookEntry: "The Spiritual Life",
  title: "Ask the animals",
  passages: ["Genesis 1:1-2", "Job 12:7-10"],
  context: ["Job 12:1-6"],
  podcast: {
    dayId: "devotion-2026-12-27",
    title: "Ask the animals",
    audio: { src: "/audio/bible/devotion-2026-12-27.mp3", seconds: 437, starts: [0.0, 13.01, 18.87, 30.09, 39.87, 43.89, 55.33, 60.17, 77.07, 80.15, 104.25, 115.13, 133.69, 137.49, 146.97, 153.37, 172.05, 178.37, 197.05, 202.12, 207.12, 210.55, 226.77, 229.71, 242.55, 247.83, 261.89, 272.95, 277.41, 298.97, 303.95, 315.83, 318.17, 328.23, 334.21, 342.99, 350.05, 372.55, 379.35, 383.39, 387.79, 426.37, 432.74] },
    lines: [
      { who: "Joel", text: "[curious] Mira, today's reading pairs two passages that are, what, a thousand pages apart? The first two verses of the Bible, and a few verses from Job." },
      { who: "Mira", text: "Genesis one, verses one and two. And Job twelve, verses seven to ten." },
      { who: "Joel", text: "So my question is: what does a man sitting in ashes, arguing with his friends, have to do with the first morning of the world?" },
      { who: "Mira", text: "[laughs] More than you'd think. Let's start at the very beginning. \"In the beginning, God created the heavens and the earth.\"" },
      { who: "Joel", text: "The most famous sentence ever written, probably." },
      { who: "Mira", text: "And then verse two. \"The earth was formless and empty. Darkness was on the surface of the deep and God's Spirit was hovering over the surface of the waters.\"" },
      { who: "Joel", text: "Formless and empty. That sounds… bleak." },
      { who: "Mira", text: "In Hebrew it's a little rhyme: tohu wa-bohu. Tohu means formless, a waste. And bohu has no clear meaning of its own. It seems to be there mainly to rhyme with tohu and make it stronger." },
      { who: "Joel", text: "[laughs] So it's like saying \"helter-skelter.\"" },
      { who: "Mira", text: "Kind of! A sound that means chaos. And here's the interesting part. The prophet Jeremiah uses the same pair much later, when he warns Israel about coming disaster: \"I saw the earth, and, behold, it was waste and void, and the heavens, and they had no light.\" Like creation running backwards." },
      { who: "Joel", text: "Okay. So the world starts as tohu wa-bohu, dark, watery, empty. And then the Spirit is… hovering." },
      { who: "Mira", text: "This is my favourite word in the passage. Merachefet. In that form, it shows up only one other time in the whole Bible. Deuteronomy thirty-two, verse eleven, where God cares for Israel \"as an eagle that stirs up her nest, that flutters over her young.\"" },
      { who: "Joel", text: "[softly] Oh. So it's a bird over a nest." },
      { who: "Mira", text: "That's the picture. Not a cold wind sweeping over the water. Something close, and caring, and about to bring life." },
      { who: "Joel", text: "Is it Spirit, though, or wind? I've seen translations say \"a mighty wind.\"" },
      { who: "Mira", text: "Good catch. The Hebrew is ruach elohim, and ruach can mean spirit, breath or wind. So some read it as a great wind. Most English Bibles say the Spirit of God. Keep that word ruach in your pocket, because it's coming back in Job." },
      { who: "Joel", text: "Okay, Job. Set the scene for me. Because Job is not in a good place." },
      { who: "Mira", text: "No. Job has lost his children, his wealth and his health, and three friends have come to explain why. Their basic argument is: God punishes the wicked, so you must have done something. And the friend who's just spoken, Zophar, has been pretty harsh." },
      { who: "Joel", text: "And Job's reply starts with…" },
      { who: "Mira", text: "[laughs] Sarcasm. \"No doubt, but you are the people, and wisdom will die with you.\"" },
      { who: "Joel", text: "Ha! Okay, he's had enough." },
      { who: "Mira", text: "He says, I have understanding as well as you. Who doesn't know such things? And then he complains that robbers prosper and people who provoke God feel secure. The neat rule his friends keep repeating doesn't match what he sees." },
      { who: "Joel", text: "And then he says the line in our reading." },
      { who: "Mira", text: "\"But ask the animals, now, and they will teach you; the birds of the sky, and they will tell you. Or speak to the earth, and it will teach you. The fish of the sea will declare to you.\"" },
      { who: "Joel", text: "So, what's he saying? Go and ask a cow?" },
      { who: "Mira", text: "[laughs] Partly, yes! His point is that what his friends are lecturing him about is so obvious, even the animals know it. Everything alive knows who's in charge. Listen to the next line." },
      { who: "Mira", text: "\"Who doesn't know that in all these, Yahweh's hand has done this, in whose hand is the life of every living thing, and the breath of all mankind?\"" },
      { who: "Joel", text: "Yahweh's hand. Is that unusual in Job?" },
      { who: "Mira", text: "Very. And this is the thing most people miss. In all the long poetic speeches between Job and his friends, chapter after chapter, nobody uses God's personal name, Yahweh. They say God, or the Almighty. This verse is the one exception. And to be fair, some old manuscripts have \"God\" even here." },
      { who: "Joel", text: "So the only time the personal name breaks through the whole argument…" },
      { who: "Mira", text: "…is when Job points at creation. And the phrase itself, \"Yahweh's hand has done this,\" turns up word for word in Isaiah, talking about God making rivers flow in the desert." },
      { who: "Joel", text: "And you said ruach would come back." },
      { who: "Mira", text: "Verse ten. \"The breath of all mankind.\" That word breath is ruach. The same word as the Spirit hovering over the waters in Genesis one." },
      { who: "Joel", text: "[pause] Oh, that's lovely. So the ruach that hovered over the empty world at the start…" },
      { who: "Mira", text: "…is the breath in every human being. Including Job, sitting in the ashes. And including you, listening to this." },
      { who: "Joel", text: "So, back to my question. What does Job have to do with the first morning of the world?" },
      { who: "Mira", text: "Genesis shows God bringing life out of chaos, hovering over it like a bird over a nest. And Job, in the middle of his own chaos, his own tohu wa-bohu, says: look around. Every animal, every bird, every fish knows that life is in God's hand. Even when the explanations from my friends are wrong." },
      { who: "Joel", text: "He doesn't have an answer for his suffering. But he still knows whose hand it's in." },
      { who: "Mira", text: "That's it. And that's not a small thing." },
      { who: "Joel", text: "So, something to carry today." },
      { who: "Mira", text: "Go outside for a minute today. Look at one living thing. A bird, a tree, a dog on the street. And let it teach you what Job said. The life of every living thing, and the breath in you, are in God's hand. Even in the parts of your life that feel formless and empty right now." },
      { who: "Joel", text: "Ask the animals." },
      { who: "Mira", text: "[laughs] Ask the animals. See you tomorrow." },
    ],
  },
};
