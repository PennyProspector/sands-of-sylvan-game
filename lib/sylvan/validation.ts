import { areas } from "./areas";
import { bookOneChapters } from "./chapters";
import { characters } from "./characters";
import { itemCatalog } from "./items";
import { realms } from "./realms";
import { AREA_IDS } from "./types";

export function validateSylvanLibrary() {
  const issues: string[] = [];
  const chapterNumbers = bookOneChapters.map((chapter) => chapter.number);

  if (chapterNumbers.join(",") !== Array.from({ length: 18 }, (_, index) => index + 1).join(",")) {
    issues.push("Book I chapters must be numbered consecutively from 1 through 18.");
  }

  for (const areaId of AREA_IDS) {
    const area = areas[areaId];
    if (!area) issues.push(`Missing area record: ${areaId}`);
    else if (!realms[area.realm]) issues.push(`Area ${areaId} references missing realm ${area.realm}.`);
  }

  for (const chapter of bookOneChapters) {
    for (const areaId of chapter.gameAreas) {
      if (!areas[areaId]) issues.push(`Chapter ${chapter.number} references missing area ${areaId}.`);
    }
  }

  for (const character of Object.values(characters)) {
    if (!character.lesson || !character.voice) issues.push(`Character ${character.id} needs both lesson and voice guidance.`);
  }

  for (const requiredItem of ["satchel", "oakHandle", "dayCrystal", "nightCrystal", "staffComplete"]) {
    if (!itemCatalog[requiredItem]) issues.push(`Missing required item: ${requiredItem}`);
  }

  return issues;
}

export const libraryIssues = validateSylvanLibrary();
