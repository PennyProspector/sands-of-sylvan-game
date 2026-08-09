import type { ChapterRecord } from "./types";

export const prologue = {
  title: "The Birth of Sylvan",
  focus: "The Great Breath gives form, life, memory, and choice to Sylvan.",
} as const;

export const bookOneChapters: ChapterRecord[] = [
  { number: 1, title: "Remy's First Adventure", slug: "remys-first-adventure", focus: "Remy and the Fire Stone", lesson: "Curiosity becomes wisdom when it makes room for care.", gameAreas: [], status: "playable" },
  { number: 2, title: "The Weight of a Shield", slug: "weight-of-a-shield", focus: "Ma Yan and the Moon-Stag", lesson: "Protection begins by listening to what the vulnerable need.", gameAreas: [], status: "playable" },
  { number: 3, title: "The Scholar's Lesson", slug: "scholars-lesson", focus: "Sef and the novice courtyard", lesson: "Knowledge becomes useful when others can cross the bridge it builds.", gameAreas: [], status: "playable" },
  { number: 4, title: "The Elders", slug: "the-elders", focus: "Eb Need, Lemme, and Nimy", lesson: "History, nurture, and translation keep wisdom alive together.", gameAreas: [], status: "playable" },
  { number: 5, title: "The Lore Beneath the Sand", slug: "lore-beneath-the-sand", focus: "The Staff, Ag, and the three tribes", lesson: "Power requires memory, possibility, strength, and binding.", gameAreas: [], status: "playable" },
  { number: 6, title: "The Whisper Calls", slug: "the-whisper-calls", focus: "The Old Ones enter their rest", lesson: "The young must inherit knowledge rather than merely receive answers.", gameAreas: [], status: "playable" },
  { number: 7, title: "The Journey Begins", slug: "journey-begins", focus: "The three are chosen and blessed", lesson: "Different beginnings can serve one shared purpose.", gameAreas: ["meeting"], status: "playable" },
  { number: 8, title: "The Sand Hills Await", slug: "sand-hills-await", focus: "Storm, shallows, and the desert threshold", lesson: "Strength listens, knowledge observes, and curiosity learns to pause.", gameAreas: ["storm", "shallows", "finder", "bridge"], status: "playable" },
  { number: 9, title: "The Guides of Torren", slug: "guides-of-torren", focus: "Krak, Yar, and the hidden route", lesson: "Guidance appears through many voices and more than one direction.", gameAreas: ["torrenMeadow", "northMeadow", "southStones", "yarHut", "hiddenRiver", "highHills"], status: "playable" },
  { number: 10, title: "The Staff", slug: "the-staff", focus: "The Great Elder Oak", lesson: "The first relic component is earned through knowledge and reverence.", gameAreas: ["oakPath", "greatOak"], status: "playable" },
  { number: 11, title: "The Convergence of Three", slug: "convergence-of-three", focus: "The Razor-Gash River", lesson: "Individual gifts must first recognize their limits.", gameAreas: ["razorBank"], status: "playable" },
  { number: 12, title: "Individual Limits", slug: "individual-limits", focus: "Three separate attempts fail", lesson: "Failure becomes knowledge when pride makes room for reflection.", gameAreas: ["razorBank"], status: "playable" },
  { number: 13, title: "The Three-Fold Cord", slug: "three-fold-cord", focus: "The shared bridge plan", lesson: "Air, strength, and craft form one working system.", gameAreas: ["razorCrossing"], status: "playable" },
  { number: 14, title: "Day and Night", slug: "day-and-night", focus: "Vesper and the two crystals", lesson: "Memory and possibility need one another without becoming the same.", gameAreas: ["vesperGate", "horizonDunes"], status: "playable" },
  { number: 15, title: "The River's Bend", slug: "rivers-bend", focus: "Elara and the Ag binding", lesson: "Silver binds different powers without erasing their nature.", gameAreas: ["pondoraBend"], status: "playable" },
  { number: 16, title: "The Shelter of Three", slug: "shelter-of-three", focus: "Talla and the Mosslight families", lesson: "A great task must still make room for a small village's hope.", gameAreas: ["mosslightShelter"], status: "playable" },
  { number: 17, title: "The Vision Quest", slug: "vision-quest", focus: "The Staff reveals two futures", lesson: "Wisdom belongs to those willing to choose and accept responsibility.", gameAreas: ["greatReturn"], status: "playable" },
  { number: 18, title: "What the Elders Saw", slug: "what-the-elders-saw", focus: "The Elders reflect the travelers' growth", lesson: "Unity does not require surrendering individual truth.", gameAreas: ["greatReturn"], status: "playable" },
];

export const epilogue = {
  title: "The Next Thread",
  focus: "Nimy finds the surviving name The Loom of Elements.",
} as const;
