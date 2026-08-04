import { areas } from "./areas";
import { bookOneChapters } from "./chapters";
import { characters } from "./characters";
import { itemCatalog } from "./items";
import { realms } from "./realms";
import type { AreaId, CharacterId, RealmId } from "./types";

export function getArea(id: AreaId) {
  return areas[id];
}

export function getChapter(number: number) {
  return bookOneChapters.find((chapter) => chapter.number === number);
}

export function getChaptersForArea(area: AreaId) {
  return bookOneChapters.filter((chapter) => chapter.gameAreas.includes(area));
}

export function getCharacter(id: CharacterId) {
  return characters[id];
}

export function getRealm(id: RealmId) {
  return realms[id];
}

export function getItem(id: string) {
  return itemCatalog[id];
}
