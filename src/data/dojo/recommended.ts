import type { DojoTopic } from "./channels";

// ─────────────────────────────────────────────────────────────
// Dojo "Recommended" shelf: videos from channels Arun doesn't follow yet.
// WRITTEN BY THE SCHEDULED AGENT "Dojo: video recommendations" (claude.ai scheduled task).
//
// Rules for the agent (Arun, 20 Dec 2026: "really informational videos, even outside our channels"):
// - Topics: nutrition, training, mindset; also sleep, blood work, heart health, longevity, injuries.
// - Quality bar: experts with real credentials (researchers, doctors, dietitians, coaches with a track record)
//   or channels that cite studies. No supplement sellers, product pitches, clickbait, "one weird trick",
//   miracle cures or diet tribes. Prefer long-form explainers, lectures and podcasts with named guests.
// - Never a channel already in DEFAULT_CHANNELS (channels.ts). Never repeat an id already in this list.
// - Check every video exists before adding it: https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json
//   must answer 200, and use its exact title and author_name.
// - `why`: one plain line on why it is worth his time (who the guest is, what it covers). No invented numbers.
// - At most 5 new items per run. Newest first. Keep the list to the last 60 items (drop the oldest).
// - `added` = today's date in IST (YYYY-MM-DD).
// ─────────────────────────────────────────────────────────────

export interface Recommendation {
  id: string;
  title: string;
  channel: string;
  /** Channel handle from oEmbed author_url, e.g. "@hubermanlab" (lets him follow it) */
  handle?: string;
  topic: DojoTopic;
  why: string;
  added: string;
}

export const RECOMMENDED: Recommendation[] = [
  { id: "ZkPbh4K2P4w", title: "Episode 176: JoAnn Manson on Women’s Health Initiative, menopause and her findings on hormone the...", channel: "TheIHMC", handle: "@IHMC", topic: "other", why: "JoAnn Manson, a Harvard epidemiology professor and one of the chief investigators of the Women's Health Initiative, talks for over an hour about menopause and what that trial really found on hormone therapy.", added: "2026-12-31" },
  { id: "glLlePEHpEM", title: "Katy Milkman on \"How to Change\" - Think Better Speaker Series", channel: "The University of Chicago Booth School of Business", handle: "@chicagobooth", topic: "mindset", why: "Katy Milkman, a Wharton professor who co-directs the Behavior Change for Good research centre, talks about her book How to Change and what research shows helps new habits stick.", added: "2026-12-31" },
  { id: "lw4D-f1C7DE", title: "Light, clocks and sleep: keeping an eye on the time, by Prof Russell Foster", channel: "Oxford University Scientific Society", handle: "@oxforduniversityscientific3517", topic: "other", why: "Russell Foster, the Oxford professor who founded its Sleep and Circadian Neuroscience Institute, explains how light sets the body clock and how that shapes sleep.", added: "2026-12-31" },
  { id: "3noH7CIZ6dE", title: "The 2022 Stanley N. Gershoff Memorial Lecture: Dr. Christopher Gardner", channel: "Friedman School of Nutrition Science and Policy", handle: "@tuftsfriedman", topic: "nutrition", why: "Christopher Gardner, a nutrition scientist and Rehnborg Farquhar Professor of Medicine at Stanford, gives Tufts' Gershoff Memorial Lecture, titled \"Choose your Food and Nutrition Adventure\".", added: "2026-12-28" },
  { id: "UmBxhDDH7Rk", title: "Making Sense of Muscle Hypertrophy with Prof. Brad Schoenfeld", channel: "Dr. Laurent Bannock", handle: "@Laurent_Bannock", topic: "training", why: "Brad Schoenfeld, an exercise science professor at Lehman College (City University of New York) and one of the best-known muscle growth researchers, explains what the evidence says about building muscle.", added: "2026-12-28" },
  { id: "fNbHYCBWxtg", title: "Resistance Training for Women  Strength, Periodisation & Menopause with Professor William Kraemer", channel: "Tony Boutagy, PhD ", handle: "@tonyboutagy-PhD", topic: "training", why: "William Kraemer, a professor who has researched resistance training for decades, talks with exercise scientist Tony Boutagy about strength training for women, planning training over time, and menopause.", added: "2026-12-28" },
  { id: "-vQV9JGJ0K8", title: "2026 Dyslipidemia Guidelines: LDL, ApoB and Lp(a) Risk Assessment", channel: "Houston Methodist", handle: "@HoustonMethodist", topic: "other", why: "Sadeer Al-Kindi, a preventive cardiologist at Houston Methodist, explains what the 2026 cholesterol guideline changes: better LDL estimates, when ApoB adds to LDL, and testing Lp(a) at least once.", added: "2026-12-24" },
  { id: "T16Mdbo2kXA", title: "Talking Persistent Low Back Pain with Professor Peter O'Sullivan", channel: "Clinical Physio", handle: "@ClinicalPhysio", topic: "other", why: "Peter O'Sullivan, a Curtin University professor who developed Cognitive Functional Therapy (tested in the RESTORE trial in The Lancet), on making sense of long-lasting back pain.", added: "2026-12-24" },
  { id: "4TzMY9OLf1I", title: "General / Functional Lecture on Sarcopenia, Changes in Muscle (...) - Gustavo Duque, MD, PhD, FRACP", channel: "Academic Medical Education", handle: "@AcademicMedicalEducation", topic: "training", why: "Gustavo Duque, a McGill University geriatrics professor who researches muscle and bone loss with age, lectures on sarcopenia and what happens to muscle as we get older.", added: "2026-12-24" },
  { id: "VJGDLnjsBzk", title: "Stanford Nephrologist, Dr. Glenn Chertow, Discusses High Blood Pressure", channel: "Stanford Health Care", handle: "@StanfordHospital", topic: "other", why: "An older (2011) but thorough public talk by Glenn Chertow, Stanford professor of medicine and kidney specialist, on how high blood pressure is diagnosed and treated.", added: "2026-12-24" },
  { id: "fWOGR_HnBjk", title: "The 80/20 Rule: Why Most of Your Training Should Be Easy, in conversation with Dr. Stephen Seiler", channel: "Uphill Athlete", handle: "@UphillAthlete", topic: "training", why: "Stephen Seiler, professor of sport science at the University of Agder, explains why most endurance training should be easy, how to judge an easy day, and training as you age.", added: "2026-12-21" },
  { id: "GXNq1Vs3cFw", title: "How to Fix Insomnia: CBT-I with Dr. Ashley Mason | Being Well", channel: "Forrest Hanson", handle: "@ForrestHanson", topic: "other", why: "Ashley Mason, a UCSF psychologist who directs a sleep research lab, explains how insomnia takes hold and how CBT-I, the talk-and-habit treatment for it, works.", added: "2026-12-21" },
  { id: "F84aoIU0aiw", title: "Muscle Health, Protein, and Longevity | Stuart Phillips, PhD", channel: "Ty Beal", handle: "@TyBealPhD", topic: "nutrition", why: "Stuart Phillips, McMaster professor and Canada Research Chair in skeletal muscle health, on how much protein you need, plant versus animal protein, and why lifting matters more.", added: "2026-12-21" },
  { id: "WBllzAb_vAk", title: "The Most Honest Man In Nutrition Research | Kevin Hall PhD", channel: "Doctor Mike", handle: "@DoctorMike", topic: "nutrition", why: "Kevin Hall, who spent over two decades as a scientist at the US National Institutes of Health, on fat loss, low-carb diets, the Biggest Loser study and ultra-processed foods.", added: "2026-12-21" },
  { id: "HN6WlO4T2zo", title: "Dr. Jackie Whittaker: What you knee-d to know to avoid osteoarthritis after a knee injury", channel: "McCaig Institute for Bone and Joint Health", handle: "@mccaiginstituteforboneandjoint", topic: "other", why: "Jackie Whittaker, a University of British Columbia researcher who studies knee arthritis after sports injuries, on protecting the knee after an injury.", added: "2026-12-21" },
];
