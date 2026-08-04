import type { AreaId, AreaRecord } from "./types";

export const areas: Record<AreaId, AreaRecord> = {
  meeting: { id: "meeting", name: "The Great Meeting Place", chapterLabel: "Chapter 7", chapterNumbers: [7], realm: "greatMeetingPlace" },
  storm: { id: "storm", name: "The Broken Sky", chapterLabel: "Chapter 8", chapterNumbers: [8], realm: "greatMeetingPlace" },
  shallows: { id: "shallows", name: "The Churning Shallows", chapterLabel: "Chapter 8", chapterNumbers: [8], realm: "greatDunes" },
  finder: { id: "finder", name: "The Edge of the Great Dunes", chapterLabel: "Chapter 8", chapterNumbers: [8], realm: "greatDunes" },
  bridge: { id: "bridge", name: "The Obsidian Crossing", chapterLabel: "Chapter 8", chapterNumbers: [8], realm: "greatDunes" },
  torrenMeadow: { id: "torrenMeadow", name: "The Meadow Beyond", chapterLabel: "Chapter 9", chapterNumbers: [9], realm: "torren" },
  northMeadow: { id: "northMeadow", name: "The Singing Grass Route", chapterLabel: "Chapter 9", chapterNumbers: [9], realm: "torren" },
  southStones: { id: "southStones", name: "The Standing Stone Route", chapterLabel: "Chapter 9", chapterNumbers: [9], realm: "torren" },
  yarHut: { id: "yarHut", name: "Yar's Root-and-Stone Hut", chapterLabel: "Chapter 9", chapterNumbers: [9], realm: "torren" },
  hiddenRiver: { id: "hiddenRiver", name: "The Hidden River Bends", chapterLabel: "Chapter 9", chapterNumbers: [9], realm: "torren" },
  highHills: { id: "highHills", name: "The High Hills", chapterLabel: "Chapter 9", chapterNumbers: [9], realm: "torren" },
  oakPath: { id: "oakPath", name: "The Path of the Old Ones", chapterLabel: "Chapter 10", chapterNumbers: [10], realm: "torren" },
  greatOak: { id: "greatOak", name: "The Great Elder Oak", chapterLabel: "Chapter 10", chapterNumbers: [10], realm: "torren" },
  razorBank: { id: "razorBank", name: "The Razor-Gash River", chapterLabel: "Chapters 11–12", chapterNumbers: [11, 12], realm: "greatForest" },
  razorCrossing: { id: "razorCrossing", name: "The Three-Fold Crossing", chapterLabel: "Chapter 13", chapterNumbers: [13], realm: "greatForest" },
  vesperGate: { id: "vesperGate", name: "The Vesper Sky Gate", chapterLabel: "Chapter 14", chapterNumbers: [14], realm: "vesper" },
  horizonDunes: { id: "horizonDunes", name: "The Horizon Dunes", chapterLabel: "Chapter 14", chapterNumbers: [14], realm: "vesper" },
  pondoraBend: { id: "pondoraBend", name: "Pondora · The River's Bend", chapterLabel: "Chapter 15", chapterNumbers: [15], realm: "pondora" },
  mosslightShelter: { id: "mosslightShelter", name: "The Mosslight Shelter", chapterLabel: "Chapter 16", chapterNumbers: [16], realm: "pondora" },
  greatReturn: { id: "greatReturn", name: "The Great Circle Return", chapterLabel: "Chapters 17–18", chapterNumbers: [17, 18], realm: "greatMeetingPlace" },
};

export const areaNames = Object.fromEntries(
  Object.entries(areas).map(([id, record]) => [id, record.name]),
) as Record<AreaId, string>;
