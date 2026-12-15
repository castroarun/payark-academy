import type { DayMaterial } from "../types";

// Day 1: foundations. No paper; everything the next 89 days build on.
// The field guide (/research/guide) holds the same material as a reference.

export const DAY01: DayMaterial = {
  day: 1,
  title: "Foundations: how to read and judge a research paper",
  brief: [
    {
      heading: "Start here: how to use this page",
      body: "This page teaches the words and ideas you'll use for the next 89 days. Nobody gets all of it on the first read, and you don't need to. Every idea comes back again and again with real papers, and the [field guide](/research/guide) keeps it all for you to look up.\n\nThe skill you're building is called **critical appraisal**. It just means: reading a study and deciding how far to trust what it claims, and for whom.\n\n#### One example to carry through the page\n\nTo make the words concrete, we'll use one **made-up** study all the way down. (It's invented to teach the words. The numbers aren't from real research.)\n\n*\"Does a daily protein shake help men who lift build more muscle?\"* Researchers take 100 men who already lift. They split them into two groups at random. One group drinks a protein shake every day for 12 weeks; the other drinks a shake that looks and tastes the same but has no protein. At the end they measure how much muscle each person gained.\n\nWhenever a new word comes up, you'll see what it means for this study.\n\nToday is longer than other days (about 60–75 minutes). Read slowly. If a part doesn't click, write the question in **My notes** at the bottom and move on.",
    },
    {
      heading: "1. What a paper is made of",
      body: "Almost every paper has the same parts, in the same order. Knowing what each part is *for* tells you how much to trust it.\n\n#### Abstract\n\nThe short summary paragraph at the very top, usually a few hundred words. It's written by the authors, so think of it as their **advert** for the paper. It's useful for deciding whether to read on. It's never enough to judge the paper, because it's the place authors most often make results sound better than they are (that's called *spin*, see section 6).\n*In our example:* \"Protein supplementation significantly increased muscle mass in trained men.\"\n\n#### Introduction\n\nWhy they did the study. The **last paragraph** usually states the exact question. Write it down.\n\n#### Methods\n\nHow the study was done: who took part, how they were split into groups, what each group did, what was measured and how. **This is where most of the judging happens**, because a study can only be as good as its methods.\n*In our example:* 100 trained men, split at random, protein shake vs a look-alike shake, 12 weeks, muscle measured with a body scan.\n\n#### Results\n\nWhat they found, in numbers. Start with how many people began and how many finished, then the main result.\n\n#### Discussion\n\nThe authors explaining what their results mean, plus the study's weak points (*limitations*). It's their argument, so read it last and with a critical eye.\n\n#### Declarations\n\nA small section at the end: who paid for the study, any **conflicts of interest** (for example, an author paid by a protein company) and the **registration number** (a public record of the plan, made before the study started). Short, and often very telling.\n\n**Q: Why not just read the abstract?**\nA: Because the abstract is the authors' own summary. The methods and numbers are where you find out whether the claim holds up.",
    },
    {
      heading: "2. Read in three passes, not front to back",
      body: "Reading a paper from the first word to the last is slow and you get lost. Go through it three times instead, each time with a different job.\n\n- **Pass 1, about 5 min: is it worth reading?** Title, abstract, the question (last paragraph of the introduction), the first lines of the conclusion, and a look at every figure and table.\n- **Pass 2, about 20 min: understand it.** Read the methods carefully. Then read the results with the figures beside you. Skim the discussion.\n- **Pass 3, about 15 min: be the sceptic.** Read the limitations, then think of the ones they didn't mention. Check who paid. Ask: does the conclusion really follow from the numbers?\n\nThe Read tab has a timer for each pass.",
    },
    {
      heading: "3. PICO: four questions that pin down any study",
      body: "Before judging a study, make sure you know exactly what it tested. PICO is four questions:\n\n- **P, Population:** who was studied? Age, sex, health, training experience.\n- **I, Intervention:** what was tried, exactly? How much, how often, for how long?\n- **C, Comparison:** compared with what? Nothing, a fake treatment (*placebo*), usual care, another programme?\n- **O, Outcome:** what was measured, and how?\n\n*In our example:*\n- P: 100 men who already lift weights\n- I: a protein shake every day for 12 weeks\n- C: a look-alike shake with no protein (a placebo)\n- O: muscle gained, measured by a body scan\n\n**Q: Why does this matter so much?**\nA: Because a result only applies to people like those in the study. If P is young men who lift, it doesn't automatically tell you about a 55-year-old woman or someone who has just had a baby. And an O measured on a bathroom scale is much weaker than one measured by a scan. If you can't write PICO, you don't understand the study yet.",
    },
    {
      heading: "4. Kinds of study, and why the kind matters",
      body: "The **design** is how a study is set up. It decides what the study *can* prove. You'll meet three kinds most often.\n\n#### Randomised controlled trial (RCT)\n\nPeople are put into groups **at random**, like a coin toss, then each group gets something different. Our example is an RCT.\n*Why random matters:* chance spreads everything evenly between the groups: age, diet, sleep, genes, even things nobody thought to measure. So if the groups end up different, the only real difference between them was the treatment. That's why an RCT can show that something **causes** a result.\n\n#### Cohort study\n\nResearchers don't give anyone anything. They **watch** what people already do (how much they walk, what they eat) and see what happens to them over years.\n*Example:* follow 50,000 people for 10 years and compare those who walk a lot with those who don't.\n*The catch:* people who walk a lot also tend to differ in other ways (they may smoke less or eat better). So a cohort can show that two things **go together** (an *association*), but not that one causes the other.\n\n#### Systematic review and meta-analysis\n\n- A **systematic review** collects **every** study on one question, using a written plan for where to search and which studies count, and checks the quality of each one.\n- A **meta-analysis** is the maths step: it combines the numbers from those studies into one overall answer.\nThink of it as: review = gathering and judging; meta-analysis = adding up.\n*Important:* it's only as good as the studies it combines. Ten weak studies added together is still weak evidence.\n\n#### Reading a forest plot (the chart in a meta-analysis)\n\n- Each **row** is one study.\n- The **square** is that study's result; a bigger square means the study counts for more (usually because it was bigger).\n- The **horizontal line** through the square is how uncertain that result is (its *confidence interval*, section 5). Longer line = less sure.\n- The **vertical line** down the middle means \"no difference\".\n- The **diamond** at the bottom is the combined answer from all the studies.\nIf a study's line crosses the middle line, that study on its own can't tell whether the treatment helps.\n\n#### Other kinds you'll meet now and then\n\n- **Case-control:** start with people who have a disease and look back at what they did before. Relies on memory, which is often wrong.\n- **Cross-sectional:** a one-time snapshot, so you can't tell which came first.\n- **Crossover trial:** everyone tries both treatments, one after the other.\n- **Network meta-analysis:** compares many options at once (A vs B vs C), partly by indirect comparison. Be careful with \"X ranked best\".\n- **Umbrella review:** a review of reviews.\n- **Cochrane review:** a systematic review done to very strict standards.\n- **Mendelian randomisation:** uses people's genes as a natural experiment.\n- **Animal, cell and lab studies, case reports, expert opinion:** good for ideas worth testing, not answers about people.\n- **Guidelines:** expert recommendations, as good as the evidence underneath them.\n\n**Q: So is an RCT always better than a cohort?**\nA: Usually for \"does X cause Y?\", but not always. A badly run trial can be worse than a careful cohort. That's exactly tomorrow's paper.",
    },
    {
      heading: "5. The numbers, in plain words",
      body: "You don't need to calculate anything. You need to know what each number is telling you.\n\n#### p-value\n\n**What it is:** a measure of how surprising the result would be *if the treatment did nothing at all*.\n*An everyday version:* flip a normal coin 10 times. Getting 9 or 10 heads happens only about 1 time in 100. If you saw it, you'd start to suspect the coin. A small p-value is that kind of \"this would be surprising if nothing were going on\".\n*In our example:* \"muscle gain was higher with protein, p = 0.03\" means: if protein really did nothing, a difference this big would turn up by chance only about 3 times in 100.\n**What it is not:**\n- Not the chance the treatment works (p = 0.03 does **not** mean \"97% sure\").\n- Not how big or important the effect is. A huge study can get a tiny p-value for an effect too small to matter.\n- Not a pass/fail line. p = 0.04 and p = 0.06 are almost the same evidence, even though one is \"under 0.05\".\n\"**Statistically significant**\" just means p was below 0.05. It doesn't mean important.\n\n#### Confidence interval (CI)\n\n**What it is:** the range the true answer probably sits in. It's the most useful number in most papers.\n*In our example:* \"protein group gained 1.0 kg more muscle (95% CI 0.2 to 1.8)\". Best guess 1.0 kg; the true extra gain is probably somewhere between 0.2 and 1.8 kg.\n**How to read it:**\n- **Narrow** range = precise. **Wide** range = unsure.\n- If the range includes **zero** (for example −0.5 to 2.5), \"no effect at all\" is still possible.\n- For ratios (below), the \"no effect\" value is **1** instead of zero.\n\n#### Effect size: how big is the difference?\n\n- **Mean difference:** the gap between groups in real units (kg, mmHg). Always ask: is a gap this size worth having?\n- **Standardised mean difference** (also called **Cohen's d**): a gap put on a common scale so different studies can be compared. Roughly 0.2 = small, 0.5 = medium, 0.8 = large.\n\n#### Ratios: risk ratio, odds ratio, hazard ratio\n\nWays of comparing how often something happens in two groups.\n- **1** = no difference.\n- **0.80** = 20% lower in the treated group.\n- **1.25** = 25% higher.\n\n#### Relative vs absolute risk, and NNT\n\nThis is the most common way health news misleads.\n- *Example:* a pill \"**halves** the risk of a heart attack\". Without it, 2 in 100 people have one; with it, 1 in 100.\n- **Relative** drop: 50% (1 is half of 2). Sounds big.\n- **Absolute** drop: 1 person in 100. That's the real-life difference.\n- **NNT (number needed to treat):** how many people take the pill for one of them to benefit. 100 ÷ 1 = **100 people**.\nAlways look for the absolute numbers.\n\n#### Other words you'll meet\n\n- **Power:** whether a study was big enough to spot a real effect. A small study finding \"no effect\" may just mean \"too small to tell\".\n- **Primary outcome:** the one main thing the study was built to measure. **Secondary outcomes** are extras. If the main one shows nothing and an extra looks good, treat the extra as a hint, not a finding.\n- **Surrogate vs hard outcome:** a marker (cholesterol, blood pressure) vs what people actually care about (heart attacks, deaths, being able to climb stairs). Improving a marker doesn't always improve the real thing.\n- **Intention-to-treat:** analysing everyone in the group they were put in, even if they dropped out. Keeps the comparison fair.\n- **I² (heterogeneity):** in a meta-analysis, how much the studies disagree. Above about 75% is a lot.\n- **GRADE:** the final rating of how sure we can be (high, moderate, low, very low), found in good reviews and guidelines.\n\n**Q: Which number should I look at first?**\nA: The effect size with its confidence interval. It tells you how big the effect is *and* how sure we are. The p-value adds very little once you have those.",
    },
    {
      heading: "6. Bias: ways a study can mislead you",
      body: "**Bias** means anything that pushes a result away from the truth. It's usually not cheating, just how the study was set up. The most common kinds:\n\n- **Confounding:** a hidden third factor explains the link. *Example:* coffee drinkers once looked more likely to get heart disease, until researchers noticed that coffee drinkers also smoked more. Smoking was the real cause.\n- **Reverse causation:** the arrow points the other way. *Example:* people who are getting ill move less, so \"not moving\" looks deadlier than it is.\n- **Healthy-user bias:** people who take supplements tend to be healthier in lots of other ways (they exercise, eat well, see doctors). So supplements look good in cohorts, then often show nothing in trials.\n- **Selection bias:** the people studied aren't like the people you'll use it on.\n- **Measurement bias:** the measuring is rough. *Examples:* asking people to remember what they ate last month; one single blood test; assessors who knew which group each person was in.\n- **Attrition (dropout) bias:** more people quit one group than the other, or for different reasons.\n- **Publication bias:** studies with exciting results get published; studies that found nothing often don't. So the published papers can look more positive than the truth.\n- **Outcome switching and p-hacking:** changing the main outcome after seeing the data, or trying analysis after analysis until one gets p < 0.05.\n- **Conflict of interest:** the authors gain if the result is positive (for example, funded by the company selling the product). It doesn't make the result wrong, but it means check harder.\n\n#### Spin\n\n**Spin** is wording that makes results sound better than the numbers show. It isn't lying; the numbers are usually in the paper. It's how they're described.\nWhat it looks like:\n- \"A **trend towards** benefit\" = the result wasn't statistically clear.\n- \"**Promising**\" or \"**may** help\" for a result that didn't reach the main goal.\n- A good-looking *secondary* result put in the title, while the main result showed nothing.\n- Only the relative risk (\"halves the risk\") with no absolute numbers.\n*In our example:* if muscle gain wasn't clearly better (CI −0.5 to 2.5), but the abstract says \"protein showed promising gains in muscle\", that's spin.\n**How to protect yourself:** read the numbers in the results first, then go back and reread the abstract. Does it match?",
    },
    {
      heading: "7. Strong or weak? Ten questions for any paper",
      body: "Ask these of every paper. You'll answer them in your journal each day.\n\n1. **Is it the right kind of study for the question?** For \"does X cause Y?\", you want a trial.\n2. **Who was studied?** Are they like the people you care about?\n3. **How many people, for how long?** Did they work out in advance how many they needed? Was it long enough for the result to show?\n4. **Were the groups alike at the start?** Randomised, with nobody able to steer who went where?\n5. **Was the result measured well?** By people who didn't know who was in which group?\n6. **Was the plan registered in advance,** and is the headline result the one they planned?\n7. **Who dropped out,** and were they still counted?\n8. **How big is the effect, and how sure are we?** Effect size, confidence interval, absolute numbers.\n9. **Does it fit with other evidence?**\n10. **Who paid,** and is the conclusion in proportion to the results?\n\nMostly strong answers: trust 4–5 out of 5. Weak answers on 4, 5 or 6 are enough to drop it to 2–3. The [field guide](/research/guide#designs) lists strong and weak signs for each kind of study.",
    },
    {
      heading: "8. Check a paper's standing before you trust it",
      body: "- **Retracted or corrected?** On the paper's PubMed page, look for \"Retraction\", \"Erratum\" (a correction) or \"Expression of concern\". You can also search the [Retraction Watch Database](https://retractiondatabase.org/).\n- **Registered?** Trials should have a registration number (for example an NCT number on [ClinicalTrials.gov](https://clinicaltrials.gov/), or CTRI, ChiCTR or ISRCTN via the [WHO registry search](https://trialsearch.who.int/)). Check it was registered *before* the study started, and that the main outcome is the same.\n- **Proper journal?** PubMed shows whether the journal is indexed in MEDLINE. Be wary of journals you can't find there, and of fast \"pay to publish\" ones.\n- **What do other scientists say?** Check [PubPeer](https://pubpeer.com/) for comments, and look for letters or later studies that criticise it (Day 28 is an example).",
    },
    {
      heading: "9. Who the evidence is about",
      body: "Most exercise and nutrition research is done on young, healthy men who don't train. Before you use a result, ask whether it was tested on people like the one in front of you: women, pregnant women or new mothers, women around menopause, children and teens, older adults, or people with knee osteoarthritis, back pain, heart disease, diabetes or cancer.\n\nResults often carry over between groups, but sometimes they don't. Days 5, 10, 20–23, 27, 29, 36 and 50 test exactly this.",
    },
    {
      heading: "10. How each day works",
      body: "1. **Brief:** why this paper, and the one idea it teaches.\n2. **Read:** the three passes, with a timer.\n3. **Journal:** your judgement in a fixed form: PICO, the main result with its numbers, warning signs, a 1–5 trust rating, what it changes, one lesson. It saves as you type.\n4. **Compare:** after you submit, a worked example answer opens. See what you caught and what you missed.\n5. **Quiz:** every answer explained.\n6. **Discuss:** ask Claude anything about the paper, including \"explain this word to me\". The chat sees the paper and your journal, and is saved with the day.\n\nThe next day opens when you finish the journal and the quiz.\n\n**Q: What if I still don't understand a word?**\nA: Ask about it in Discuss on that day (\"explain spin with an example from this paper\"), or look it up in the [field guide](/research/guide). Seeing it in a real paper is usually what makes it click.",
    },
  ],
  journal: [
    { id: "why", label: "Why do you want to read research?", hint: "What decisions, for you or for clients, do you want it to change?", kind: "long" },
    { id: "designs", label: "In your own words: what's the difference between a systematic review, a meta-analysis and an RCT?", hint: "One line each.", kind: "long" },
    { id: "trap", label: "Which of the ten strong-or-weak questions do you think you'll miss most often?", hint: "Pick one and say why.", kind: "short" },
    { id: "claim", label: "One health claim you've heard and want to check by Day 90", hint: "For example: \"you need 30 g of protein per meal\", or \"don't lift heavy when pregnant\".", kind: "long" },
  ],
  appraisal: [
    {
      heading: "A model answer: review, meta-analysis, RCT",
      body: "- **Systematic review:** a planned, reproducible search for all the studies on a question, with set rules for inclusion and a quality check of each.\n- **Meta-analysis:** the statistical pooling of those studies' results into one estimate (the diamond on a forest plot). A review can exist without one, if the studies are too different to pool.\n- **RCT:** a single study where people are randomly assigned to groups, which is what lets it show cause.",
    },
    {
      heading: "What good journal entries look like",
      body: "Short and specific beats long and general. \"Small sample\" is weak; \"14 per group, so a 1 kg difference could easily be chance (CI −0.2 to 2.1)\" is strong. Always write the numbers down: effect, confidence interval, sample size, duration.",
    },
    {
      heading: "The traps most beginners fall into",
      body: "- Reading the abstract and stopping. Abstracts are where spin lives.\n- Treating p < 0.05 as \"true\" and p > 0.05 as \"no effect\". Look at the interval instead.\n- Forgetting the comparison group. \"Improved by 20%\" means nothing if the control improved by 18%.\n- Missing who was studied.\n- Trusting a big number of studies. A meta-analysis of 40 weak studies is still weak.\n- Relative risk without absolute risk.",
    },
    {
      heading: "Your claim to check",
      body: "Keep it in mind. Somewhere in the 90 days a paper will touch it. When that happens, use Discuss to ask how far that paper actually supports it.",
    },
  ],
  quiz: [
    {
      id: "d1q1",
      q: "A trial reports p = 0.03 for its main outcome. What does that tell you?",
      options: [
        { text: "There's a 97% chance the treatment works and a 3% chance it doesn't.", why: "This is the most common mistake. The p-value is worked out by first assuming the treatment does nothing, so it can't also tell you the chance that it works. 0.03 means 'this result would be rare if there were no effect', not '97% sure it works'." },
        { text: "With no real effect, a result this extreme turns up about 3% of the time.", why: "Think of it as a 'how surprising?' test. Step 1: imagine the treatment does nothing at all. Step 2: ask how often chance alone would give a result this big or bigger. Answer: about 3 times in 100. That's rare, so the result would be surprising if nothing were going on. What it doesn't tell you: how likely the treatment is to work, or how big the effect is." },
        { text: "The effect is large enough to make a real difference to most patients.", why: "No. The p-value depends on two things at once: how big the effect is and how many people were studied. In a very large study, even a tiny effect nobody would notice can get p = 0.03. To judge whether it matters, look at the size of the effect and its confidence interval." },
        { text: "There's only a 3% chance that bias in the design produced this result.", why: "No. The p-value only does arithmetic on the numbers it's given and assumes the study was run fairly. It can't measure bias: a badly run study can still produce a tiny p-value. You judge bias from how the study was designed and run." },
      ],
      answer: 1,
    },
    {
      id: "d1q2",
      q: "A supplement \"cut the risk of heart attack by 50%\". Risk went from 2 in 1,000 to 1 in 1,000. What's the number needed to treat?",
      options: [
        { text: "2, because halving the risk means one in every two people benefits.", why: "NNT = 2 would mean one in every two people who take it is spared a heart attack. That needs the risk to fall by 50 people per 100 (for example, from 60 in 100 to 10 in 100). Here it fell by only 1 person per 1,000." },
        { text: "50, because a 50% cut means 50 people take it for one to benefit.", why: "This mixes up two kinds of drop. 50% is the relative drop: 1 is half of 2. NNT counts people, and it comes from the absolute drop (1 fewer heart attack per 1,000 people), not the relative one." },
        { text: "1,000, because the risk drops by only 1 person per 1,000 taking it.", why: "Three steps. 1) Without the supplement: 2 heart attacks per 1,000 people. With it: 1 per 1,000. 2) So it prevents 2 − 1 = 1 heart attack for every 1,000 people who take it. 3) NNT = 1,000 ÷ 1 = 1,000. So 1,000 people take it for one of them to avoid a heart attack; the other 999 get no benefit. '50%' only sounds big because it compares 1 with 2." },
        { text: "500, because halving a risk of 2 in 1,000 helps one person in 500.", why: "This divides 1,000 by the 2 heart attacks you started with. But only one of those two is prevented; the other still happens. Prevented = 2 − 1 = 1 per 1,000, so NNT = 1,000." },
      ],
      answer: 2,
    },
    {
      id: "d1q3",
      q: "What's the difference between a systematic review and a meta-analysis?",
      options: [
        { text: "None: they're two names for a study that pools results from other studies.", why: "They often come in the same paper, so people mix them up. But one is finding and judging studies, the other is adding their numbers together. You can have a review without any maths at the end." },
        { text: "A systematic review finds and judges studies; a meta-analysis pools them.", why: "They're two different steps. Systematic review = the search: a written plan to find every relevant study, check each one's quality and summarise them. Meta-analysis = the maths: combining the numbers from those studies into one overall result. Most meta-analyses sit inside a systematic review, but a review can stop before the maths if the studies are too different to add together." },
        { text: "A meta-analysis is a systematic review that only includes randomised trials.", why: "No. A meta-analysis can combine any kind of study, including cohort studies that follow people for years (you'll see these on Days 7 and 82). What it combines decides how much to trust it; Day 2 is about exactly that." },
        { text: "A systematic review is written by experts; a meta-analysis by statisticians.", why: "Who writes it isn't the difference; often the same team does both. The difference is the step: finding and judging the studies, versus adding their numbers together. (A review where an expert simply picks studies they like is a narrative review, a third thing.)" },
      ],
      answer: 1,
    },
    {
      id: "d1q4",
      q: "In a forest plot, a study's confidence-interval line crosses the vertical \"no effect\" line. What does that mean for that study?",
      options: [
        { text: "The study found the treatment caused more harm than benefit.", why: "Crossing doesn't point either way. It means the line covers both sides: some benefit, no effect and some harm all fit the data. A study showing clear harm would have its whole line on the harm side." },
        { text: "The study's result fits with the treatment having no effect.", why: "Each horizontal line is the range of results that fit that study's data (its 95% confidence interval). The vertical line means 'no difference'. If a study's line crosses it, benefit, no effect and harm all fit its data, so on its own the study can't show the treatment works. It still counts: its numbers go into the overall diamond at the bottom." },
        { text: "The study is too uncertain and should be dropped from the review.", why: "No. Studies are chosen by quality before anyone looks at their results. Dropping studies because their result is unclear would tilt the review toward the answer you wanted. Its numbers still help the pooled estimate." },
        { text: "The study disagrees with the overall result shown by the diamond.", why: "Not necessarily. A study can cross the line and still lean the same way as the diamond. Crossing is about how uncertain that one study is, not whether it disagrees." },
      ],
      answer: 1,
    },
    {
      id: "d1q5",
      q: "A cohort study finds people who drink 3 cups of coffee a day die less. Which conclusion is justified?",
      options: [
        { text: "Drinking 3 cups of coffee a day helps people live longer.", why: "That says coffee causes longer life. To show cause, you'd need to assign people to drink coffee or not, at random. Here people chose for themselves, so other differences between them could explain the result." },
        { text: "Coffee drinkers died less, but other differences may explain it.", why: "A cohort study only watches what people already do; nobody was told to drink coffee. So you can say the two go together ('associated'), not that coffee causes it. Coffee drinkers may differ in other ways, such as income, health or smoking. The researchers adjust for the ones they measured, but some can be left over. You'll read this exact paper on Day 79." },
        { text: "Nothing, because it isn't a randomised trial and can't be trusted.", why: "Too far. You can't make people drink coffee for 20 years in a trial, so cohorts are often the best evidence we have for long-term effects. They just need careful reading." },
        { text: "Coffee lowers mortality, since the authors adjusted for confounders.", why: "Adjusting helps, but only for the things they measured, and only as well as they measured them. Some differences can remain (left-over confounding), so it still isn't proof that coffee is the cause." },
      ],
      answer: 1,
    },
    {
      id: "d1q6",
      q: "Supplement users in a large cohort live longer, but trials of the same supplement show no benefit. What's the most likely explanation?",
      options: [
        { text: "The trials were too short or too small to pick up the benefit.", why: "Sometimes true of a single trial. But the same pattern (cohorts look good, trials show nothing) turns up for supplement after supplement. That points to something about cohorts, not about trial length." },
        { text: "People who take supplements tend to be healthier in other ways too.", why: "This is healthy-user bias. People who choose to take supplements also tend to exercise, eat better, smoke less and see doctors more. A cohort compares them with everyone else, so it picks up their whole healthier lifestyle, not just the pill. A trial hands out the pill at random, so both groups have the same mix of people and only the pill differs. Tested on its own, the benefit disappears. Days 56–59 and 83 show real examples." },
        { text: "Trial participants took lower doses than people take in real life.", why: "Possible for one supplement, but the same pattern turns up across many supplements and doses. The common thread is who chooses to take them, not the dose." },
        { text: "The cohort followed people for longer, so it's the better evidence.", why: "Longer follow-up is a strength of cohorts, but it can't fix the main problem: the people who chose supplements differ from those who didn't. On the question 'does the pill cause the benefit?', the randomised trial is the better test." },
      ],
      answer: 1,
    },
    {
      id: "d1q7",
      q: "A trial randomised 120 people, 30 dropped out, and only the 90 who finished were analysed. What's the concern?",
      options: [
        { text: "Losing a quarter of the people leaves too few for a reliable result.", why: "Size is a separate question. The bigger problem is which people were left out, and whether that broke the fairness of the comparison." },
        { text: "Those who stayed may differ from those who left, so the groups aren't equal.", why: "Random assignment makes the two groups alike at the start. If people then drop out, and those who leave are different (for example, the ones who felt worse or found it too hard), the people left are no longer alike. Comparing only the finishers can make a treatment look better than it is. The fix is intention-to-treat: analyse everyone in the group they were put in, finished or not. Check dropout numbers and reasons for each group (Day 39 is an example)." },
        { text: "It's fine as long as about the same number left each group.", why: "Equal numbers aren't enough. If people left one group because it was too hard and the other because it was boring, the people left are still different. Check the reasons, not just the counts." },
        { text: "Analysing only finishers is right, since dropouts never got the treatment.", why: "This is the trap. Removing people after randomisation undoes the random split that made the groups fair. Intention-to-treat analyses everyone in the group they were put in." },
      ],
      answer: 1,
    },
    {
      id: "d1q8",
      q: "A trial was registered with \"blood pressure at 12 months\" as its primary outcome, but the paper headlines a positive change in cholesterol. What should you think?",
      options: [
        { text: "Nothing's wrong: trials report several outcomes and cholesterol matters too.", why: "Cholesterol may well matter. The problem isn't the topic. The trial was built to answer a different question, and that answer isn't what's being headlined." },
        { text: "Possible outcome switching: check what happened to blood pressure first.", why: "Before it started, the trial wrote down its main question: blood pressure at 12 months. The paper now leads with cholesterol instead. Measure enough things and one will look good by chance, so swapping the headline is a warning sign. Find out what happened to blood pressure, and treat the cholesterol result as a side finding." },
        { text: "The cholesterol result is probably false and should be ignored.", why: "Not false, just weaker. It's one of many things measured, not the question the trial was designed and sized to answer. Note it as a side finding." },
        { text: "It's fine as long as the cholesterol result is statistically significant.", why: "Significance doesn't fix it. Measure enough things and one will cross p < 0.05 by chance. What matters is whether it was the planned main outcome." },
      ],
      answer: 1,
    },
    {
      id: "d1q9",
      q: "A meta-analysis reports I² = 85%. What does that tell you?",
      options: [
        { text: "85% of the studies in the meta-analysis found a positive result.", why: "I² isn't a count of studies. It describes how spread out their results are." },
        { text: "The studies' results differ far more than chance alone would explain.", why: "I² measures how much the studies disagree with each other. Studies always differ a bit by chance; I² is the share of the disagreement that's bigger than chance would explain. 85% is high: the studies give quite different answers, so one overall number may be averaging very different results. Look for the authors' explanation, for example results split by age or dose (subgroup analyses)." },
        { text: "We can be about 85% confident that the pooled result is correct.", why: "I² says how much the studies disagree, not how sure we are of the answer." },
        { text: "85% of the weight in the pooled result comes from the biggest studies.", why: "Study weights are shown by the squares in the forest plot, not by I². I² is about how much the results disagree." },
      ],
      answer: 1,
    },
    {
      id: "d1q10",
      q: "A study of young men shows a training method builds muscle. A client is 6 months postpartum. What's the right move?",
      options: [
        { text: "Use it as is: muscle responds to training the same way in everyone.", why: "Muscle often responds in similar ways, but you can't assume it. This study says nothing about women after childbirth." },
        { text: "Look for evidence in postpartum women first, then adapt with care.", why: "The first question about any study is: who was in it? That's the P (Population) in PICO. Young men aren't 6 months postpartum: their bodies, recovery and risks, such as the pelvic floor, are different. So look first for evidence in postpartum women, then use the young-men study with care. Day 29 covers pelvic floor training after birth." },
        { text: "Don't use it: research on men doesn't apply to women at all.", why: "Too far. Research on one group often helps others. You just check who it was tested on before you apply it." },
        { text: "Use it, but halve the volume to allow for postpartum recovery.", why: "Halving is a guess made to look like a rule; nothing in the study supports that number. Find evidence in postpartum women and adjust from that and from how she responds." },
      ],
      answer: 1,
    },
  ],
  links: [
    { title: "Field guide (this course): designs, strong vs weak, bias and numbers", url: "/research/guide", note: "Keep it open while you read." },
    { title: "CASP checklists (free, one per study type)", url: "https://casp-uk.net/casp-tools-checklists/", note: "Print the systematic review and RCT ones for Phases 1 and 2." },
    { title: "Greenhalgh: How to read a paper. Getting your bearings (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127173/", note: "The classic series, free. The book of the same name expands it." },
    { title: "Greenhalgh: Statistics for the non-statistician I (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127256/" },
    { title: "Greenhalgh: Statistics for the non-statistician II: \"significant\" relations (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127270/" },
    { title: "PubMed user guide: filters (article type, free full text)", url: "https://pubmed.ncbi.nlm.nih.gov/help/" },
    { title: "Stronger By Science: research breakdowns", url: "https://www.strongerbyscience.com/research-spotlight/", note: "Strength-training studies appraised in plain language." },
  ],
};
