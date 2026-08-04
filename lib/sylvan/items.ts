import type { InventoryItem } from "./types";

export const AG_GOAL = 100;

export const itemCatalog: Record<string, InventoryItem> = {
  satchel: { id: "satchel", name: "Traveler's Satchel", kind: "quest", icon: "◒", description: "A sturdy side satchel with room for discoveries and provisions." },
  riverBead: { id: "riverBead", name: "Polished River Bead", kind: "keepsake", icon: "●", description: "A blue-green bead shaped smooth by the waters of Sylvan. Useful for friendly trade." },
  journeyBread: { id: "journeyBread", name: "Journey Bread", kind: "provision", icon: "◇", description: "A wrapped portion of festival bread. Restores strength during a long journey." },
  shelterRibbon: { id: "shelterRibbon", name: "Shelter Ribbon", kind: "provision", icon: "⌁", description: "A woven token recognized by friendly village shelters." },
  eastRoadMap: { id: "eastRoadMap", name: "Map to the Sand Hills", kind: "map", icon: "▱", description: "A hand-marked route from the Great Meeting Place toward the first desert path." },
  flint: { id: "flint", name: "Piece of Flint", kind: "keepsake", icon: "◆", rarity: "Common", loreStatus: "mystery", description: "A hard, sharp-edged stone. Its importance is not immediately clear.", laterUse: "When struck correctly, flint can make a spark, shape a cutting edge, or leave a durable trail mark." },
  plantFiber: { id: "plantFiber", name: "Twist of Plant Fiber", kind: "keepsake", icon: "⌁", rarity: "Common", loreStatus: "mystery", description: "A small length of strong natural fiber. It seems too simple to matter—yet.", laterUse: "Several fibers can be twisted into cord for repairs, shelter ties, map bundles, and careful bindings." },
  windSeed: { id: "windSeed", name: "Whistling Seed", kind: "keepsake", icon: "❧", rarity: "Uncommon", description: "A hollow seed that sings in moving air. Some guides trade for these." },
  riverGlass: { id: "riverGlass", name: "River Glass", kind: "keepsake", icon: "◇", rarity: "Uncommon", description: "Water-smoothed glass useful for lantern lenses and friendly exchanges." },
  healingMoss: { id: "healingMoss", name: "Comfort Moss", kind: "provision", icon: "♧", rarity: "Rare", description: "Soft living moss used to cushion a resting place." },
  mapThread: { id: "mapThread", name: "Mapmaker's Thread", kind: "keepsake", icon: "▱", rarity: "Rare", description: "A strong colored thread used to mark routes across parchment maps." },
  oakHandle: { id: "oakHandle", name: "Oak Body of the Staff", kind: "quest", icon: "♧", description: "The crooked first-oak body of the Staff of Dreams. Its Day, Night, and binding elements are still missing." },
  dayCrystal: { id: "dayCrystal", name: "Quartz Crystal of Day", kind: "quest", icon: "✧", description: "The clear crystal carries hope, direction, and paths that may yet become." },
  nightCrystal: { id: "nightCrystal", name: "Amethyst Crystal of Night", kind: "quest", icon: "◆", description: "The violet crystal remembers what has passed without deciding what must come next." },
  staffComplete: { id: "staffComplete", name: "The Staff of Dreams", kind: "quest", icon: "⚚", description: "First-oak, Day, Night, and ancient silver are bound as one. The Staff reveals potential paths; it does not command them." },
};
