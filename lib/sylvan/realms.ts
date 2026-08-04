import type { RealmRecord } from "./types";

export const realms: Record<string, RealmRecord> = {
  greatMeetingPlace: { id: "greatMeetingPlace", name: "The Great Meeting Place", identity: "Heart of Sylvan and home of the Great Oak and Crystal Tree.", palette: ["crystal violet", "ancient gold", "forest green"], inhabitants: ["Elders", "travelers from every realm"], landmarks: ["Great Oak", "Great Circle", "Crystal Tree"] },
  greatForest: { id: "greatForest", name: "The Great Forest", identity: "Realm of living roots, listening paths, and protectors.", palette: ["emerald", "silver", "moon blue"], inhabitants: ["Ma Yan", "Moon-Stags", "woodland fairies"], landmarks: ["Whispering Glen", "First Thicket"] },
  lakeOfLight: { id: "lakeOfLight", name: "Lake of Light", identity: "Realm of scholars, reflections, patterns, and recorded currents.", palette: ["lake blue", "silver", "parchment"], inhabitants: ["Sef Isles", "scholars", "young novices"], landmarks: ["Hall of Wisdom", "apprentice courtyard"] },
  greatMountains: { id: "greatMountains", name: "The Great Mountains", identity: "Ancient stone realm where fire, minerals, and curiosity meet.", palette: ["charcoal", "ember red", "copper"], inhabitants: ["Remy", "mountain fairies"], landmarks: ["Fire Stone fissures", "Sunken Falls"] },
  greatDunes: { id: "greatDunes", name: "The Great Dunes", identity: "Shifting keeper of time, secrets, and hidden routes.", palette: ["desert gold", "violet dusk", "obsidian"], inhabitants: ["Dune-Dwellers", "regional guides"], landmarks: ["Sand Hills", "Obsidian Crossing"] },
  torren: { id: "torren", name: "Torren", identity: "Realm of Keepers, tradition, endurance, and the first-oak body.", palette: ["sun gold", "oak brown", "iron"], inhabitants: ["Krak", "Yar", "Torren Keepers"], landmarks: ["Hidden River", "Great Elder Oak"] },
  vesper: { id: "vesper", name: "Vesper", identity: "Realm of Weavers who guard Day, Night, and the moving sky.", palette: ["amethyst", "midnight", "quartz white"], inhabitants: ["Vesper sky-weavers"], landmarks: ["Sky Gate", "Horizon Dunes"] },
  pondora: { id: "pondora", name: "Pondora", identity: "River realm of builders, dreamers, connection, and Ag.", palette: ["jade", "jasper", "river blue"], inhabitants: ["Elara", "Pondora builders"], landmarks: ["Great River bend", "Mosslight settlement"] },
};
