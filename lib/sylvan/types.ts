export const AREA_IDS = [
  "meeting", "storm", "shallows", "finder", "bridge", "torrenMeadow",
  "northMeadow", "southStones", "yarHut", "hiddenRiver", "highHills",
  "oakPath", "greatOak", "razorBank", "razorCrossing", "vesperGate",
  "horizonDunes", "pondoraBend", "mosslightShelter", "greatReturn",
] as const;

export type AreaId = typeof AREA_IDS[number];
export type CharacterId =
  | "remy" | "maYan" | "sef" | "ebNeed" | "lemme" | "nimy"
  | "krak" | "yar" | "elara" | "talla" | "huskberry" | "pineLilly" | "moonStag";
export type RealmId =
  | "greatMeetingPlace" | "greatForest" | "lakeOfLight" | "greatMountains"
  | "greatDunes" | "torren" | "vesper" | "pondora";
export type ItemKind = "keepsake" | "provision" | "map" | "quest";
export type Rarity = "Common" | "Uncommon" | "Rare";

export type InventoryItem = {
  id: string;
  name: string;
  kind: ItemKind;
  icon: string;
  description: string;
  rarity?: Rarity;
  laterUse?: string;
  loreStatus?: "mystery" | "revealed";
};

export type ChapterRecord = {
  number: number;
  title: string;
  slug: string;
  focus: string;
  lesson: string;
  gameAreas: AreaId[];
  status: "playable" | "partial" | "planned";
};

export type CharacterRecord = {
  id: CharacterId;
  name: string;
  role: string;
  origin: string;
  nature: string[];
  lesson: string;
  voice: string;
  portrait?: string;
};

export type RealmRecord = {
  id: RealmId;
  name: string;
  identity: string;
  palette: string[];
  inhabitants: string[];
  landmarks: string[];
};

export type AreaRecord = {
  id: AreaId;
  name: string;
  chapterLabel: string;
  chapterNumbers: number[];
  realm: RealmId;
};
