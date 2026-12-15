"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ThreeWorld } from "./ThreeWorld";
import { AG_GOAL, areaNames, areas, itemCatalog, libraryIssues, type AreaId } from "@/lib/sylvan";
import { createPortraitSeed, officialTravelerPortrait } from "@/lib/sylvan/portraits";

if (libraryIssues.length) {
  throw new Error(`Sylvan Story Library is inconsistent: ${libraryIssues.join(" ")}`);
}

type Scene = "title" | "creator" | "creation" | "prelude" | "world";
type Area = AreaId;
type ConversationMode = "natural" | "quiet" | "story";
type ChatMessage = { speaker: "traveler" | "lemmy"; text: string };
type Encounter = "lemmy" | "companionMaYan" | "companionSef" | "companionRemy" | "satchel" | "trinket" | "trader" | "roots" | "water" | "fire" | "gate" | "stormAnchor" | "riverPattern" | "constellation" | "finderStone" | "bridgeRiddle" | "krak" | "northOutcome" | "southOutcome" | "yar" | "riverBends" | "standingStone" | "oakTablet" | "cosmicWhisper" | "teamFailure" | "threefoldPlan" | "vesperLeader" | "dayTrial" | "nightTrial" | "crystalJoining" | "elara" | "pondoraHarmony" | "agReveal" | "talla" | "lanternSeeds" | "staffAwakening" | "oldOnesVision" | "eldersReflection" | "epilogueLoom" | "agLore" | "agQuestion" | "randomFind" | "relicPiece" | null;

type TravelerProfile = {
  designation: string;
  fantasyName: string;
  presentation: "male" | "female";
  skin: string;
  hair: string;
  outfit: string;
  wings: string;
  physicalDescription: string;
  characterNature: string;
  naturalRole: string;
  mattersMost: string;
  styleNotes: string;
  futureStories: boolean;
  visualFingerprint: string;
  portraitBrief: string;
  codexCreatedAt: string;
};

const blankTraveler: TravelerProfile = {
  designation: "", fantasyName: "", presentation: "female",
  skin: "#d8a982", hair: "#493126", outfit: "#704b83", wings: "#b9e3df",
  physicalDescription: "", characterNature: "", naturalRole: "",
  mattersMost: "", styleNotes: "", futureStories: false,
  visualFingerprint: "", portraitBrief: "", codexCreatedAt: "",
};

function characterFingerprint(profile: TravelerProfile) {
  const source = [
    profile.designation, profile.fantasyName, profile.presentation,
    profile.physicalDescription, profile.characterNature, profile.naturalRole,
    profile.mattersMost, profile.styleNotes, profile.skin, profile.hair,
    profile.outfit, profile.wings,
  ].join("|").toLowerCase();
  let hash = 2166136261;
  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `SYL-${(hash >>> 0).toString(16).toUpperCase().padStart(8, "0")}-${profile.designation.replace(/\D/g, "").slice(-4).padStart(4, "0")}`;
}

function buildPortraitBrief(profile: TravelerProfile) {
  const name = profile.fantasyName.trim() || profile.designation;
  return `${name} is a ${profile.physicalDescription.trim() || "distinctly humanoid fairy traveler"}. ` +
    `Their nature is ${profile.characterNature.trim() || "still being revealed through the journey"}. ` +
    `Their natural place in Sylvan is ${profile.naturalRole.trim() || "an explorer whose role is still unfolding"}. ` +
    `What matters most is ${profile.mattersMost.trim() || "the path ahead and those they meet"}. ` +
    `${profile.styleNotes.trim() ? `Their clothing and personal details: ${profile.styleNotes.trim()}. ` : ""}` +
    `They have a fully humanoid face and anatomy, expressive hands, two legs, and four elegant elongated fairy wings. ` +
    `Palette: skin ${profile.skin}, hair ${profile.hair}, clothing ${profile.outfit}, wings ${profile.wings}. ` +
    `Peaceful premium painterly Sylvan storybook portrait; no weapon, no villain cues, no text.`;
}

/* Library-backed in lib/sylvan/items.ts.
const itemCatalog: Record<string, InventoryItem> = {
  satchel: { id: "satchel", name: "Traveler's Satchel", kind: "quest", icon: "◒", description: "A sturdy side satchel with room for discoveries and provisions." },
  riverBead: { id: "riverBead", name: "Polished River Bead", kind: "keepsake", icon: "●", description: "A blue-green bead shaped smooth by the waters of Sylvan. Useful for friendly trade." },
  journeyBread: { id: "journeyBread", name: "Journey Bread", kind: "provision", icon: "◇", description: "A wrapped portion of festival bread. Restores strength during a long journey." },
  shelterRibbon: { id: "shelterRibbon", name: "Shelter Ribbon", kind: "provision", icon: "⌁", description: "A woven token recognized by friendly village shelters." },
  eastRoadMap: { id: "eastRoadMap", name: "Map to the Sand Hills", kind: "map", icon: "▱", description: "A hand-marked route from the Great Meeting Place toward the first desert path." },
  flint: { id: "flint", name: "Piece of Flint", kind: "keepsake", icon: "◆", rarity: "Common", description: "A hard, sharp-edged stone. Its importance is not immediately clear.", laterUse: "When struck correctly, flint can make a spark, shape a cutting edge, or leave a durable trail mark." },
  plantFiber: { id: "plantFiber", name: "Twist of Plant Fiber", kind: "keepsake", icon: "⌁", rarity: "Common", description: "A small length of strong natural fiber. It seems too simple to matter—yet.", laterUse: "Several fibers can be twisted into cord for repairs, shelter ties, map bundles, and careful bindings." },
  windSeed: { id: "windSeed", name: "Whistling Seed", kind: "keepsake", icon: "❧", rarity: "Uncommon", description: "A hollow seed that sings in moving air. Some guides trade for these." },
  riverGlass: { id: "riverGlass", name: "River Glass", kind: "keepsake", icon: "◇", rarity: "Uncommon", description: "Water-smoothed glass useful for lantern lenses and friendly exchanges." },
  healingMoss: { id: "healingMoss", name: "Comfort Moss", kind: "provision", icon: "♧", rarity: "Rare", description: "Soft living moss used to cushion a resting place." },
  mapThread: { id: "mapThread", name: "Mapmaker's Thread", kind: "keepsake", icon: "▱", rarity: "Rare", description: "A strong colored thread used to mark routes across parchment maps." },
  oakHandle: { id: "oakHandle", name: "Oak Body of the Staff", kind: "quest", icon: "♧", description: "The crooked first-oak body of the Staff of Dreams. Its Day, Night, and binding elements are still missing." },
  dayCrystal: { id: "dayCrystal", name: "Quartz Crystal of Day", kind: "quest", icon: "✧", description: "The clear crystal carries hope, direction, and paths that may yet become." },
  nightCrystal: { id: "nightCrystal", name: "Amethyst Crystal of Night", kind: "quest", icon: "◆", description: "The violet crystal remembers what has passed without deciding what must come next." },
  staffComplete: { id: "staffComplete", name: "The Staff of Dreams", kind: "quest", icon: "⚚", description: "First-oak, Day, Night, and ancient silver are bound as one. The Staff reveals potential paths; it does not command them." },
};

const AG_GOAL = 100;
*/

function inferUnlocked(save: { area?: Area | "eastRoad"; metLemmy?: boolean; metLemme?: boolean; found?: string[]; traded?: boolean; chapterEight?: string[]; routeChoice?: "north" | "south" | null; routeResolved?: boolean }) {
  const unlocked: Area[] = ["meeting"];
  const add = (value: Area) => { if (!unlocked.includes(value)) unlocked.push(value); };
  const progress = save.chapterEight ?? [];
  if ((save.metLemmy ?? save.metLemme) && (save.found?.length ?? 0) >= 3 && save.traded) add("storm");
  if (progress.includes("stormAnchor")) add("shallows");
  if (progress.includes("riverPattern")) add("finder");
  if (progress.includes("finderStone")) add("bridge");
  if (progress.includes("bridgeRiddle")) add("torrenMeadow");
  if (save.routeChoice) add(save.routeChoice === "north" ? "northMeadow" : "southStones");
  if (save.routeResolved) add("yarHut");
  if (progress.includes("yarGuidance")) add("hiddenRiver");
  if (progress.includes("riverBends")) add("highHills");
  if (progress.includes("standingStone")) add("oakPath");
  if (progress.includes("oakTablet")) add("greatOak");
  if (progress.includes("oakHandle")) add("razorBank");
  if (progress.includes("teamFailure")) add("razorCrossing");
  if (progress.includes("threefoldCrossing")) add("vesperGate");
  if (progress.includes("vesperWelcome")) add("horizonDunes");
  if (progress.includes("crystalsJoined")) add("pondoraBend");
  if (progress.includes("staffBound")) add("mosslightShelter");
  if (progress.includes("shelterComplete")) add("greatReturn");
  if (save.area && save.area !== "eastRoad") add(save.area);
  return unlocked;
}

const creation = [
  {
    label: "Before the first light",
    title: "There was only stillness.",
    text: "Before names were spoken and before stars learned to shine, there was only the breath of the cosmos.",
  },
  {
    label: "The Great Breath",
    title: "The cosmos exhaled.",
    text: "Mountains rose like towers. Fire met stone, and the minerals meant to build took root in Sylvan.",
  },
  {
    label: "The living threads",
    title: "Water carried memory.",
    text: "Rivers spread like threads of starlight. Forests awakened, and ancient leaves whispered into the wind.",
  },
  {
    label: "The First Lands",
    title: "A path waited.",
    text: "Beneath it all, drifting sands kept the old ways safe, waiting for the young to discover the paths home.",
  },
];

const firstPaths = [
  {
    chapter: "Chapter 1 · Remy's First Adventure",
    title: "The Mountain Breathes in Three Pulses",
    image: "/characters/remy-dialogue-v1.png",
    voice: "Remy",
    text: "A Fire Stone glows inside the mountain. The heat arrives in three uneven waves, and the cliff answers every movement around it.",
    question: "What should Remy do before taking the stone?",
    choices: [
      { label: "Test the heat, light, and rhythm first", quality: "Curiosity", response: "Copper, sand, and glass reveal that the mountain is breathing around the stone. Curiosity becomes observation before it becomes action." },
      { label: "Pry it free before the glow changes", quality: "Impulse", response: "The ledge breaks and the mountain's heat spreads. Remy escapes, but records the cost: a discovery changes everything around it." },
    ],
    lesson: "Curiosity becomes wisdom when it makes room for care.",
  },
  {
    chapter: "Chapter 2 · The Weight of a Shield",
    title: "The Moon-Stag Does Not Understand Intentions",
    image: "/creatures/moon-stag-v1.png",
    voice: "Ma Yan",
    text: "A wounded Moon-Stag fawn is trapped in blackbriar. Its fear tightens the thorns, and a protector rushing toward it looks like another threat.",
    question: "What does the frightened creature need first?",
    choices: [
      { label: "Distance, stillness, and a chance to feel safe", quality: "Compassion", response: "Ma Yan lowers himself, listens, and learns that protection begins with the needs of the vulnerable—not the urgency of the protector." },
      { label: "Immediate strength to pull it free", quality: "Courage", response: "The fawn's lunar magic throws Ma Yan backward. Good intentions cannot make force feel safe to someone who is terrified." },
    ],
    lesson: "A true protector listens first.",
  },
  {
    chapter: "Chapter 3 · The Scholar's Lesson",
    title: "The Spaces Between the Notes",
    image: "/characters/sef-dialogue-v1.png",
    voice: "Sef Isles",
    text: "Sef hears a broken frequency in the Hall's ancient arch. He can describe every calculation, but the novices need a bridge they can understand.",
    question: "How should knowledge protect the courtyard?",
    choices: [
      { label: "Translate the pattern, then guide a gentle correction", quality: "Wisdom", response: "Sef balances the arch with a careful current of air and explains the lesson plainly: the gentlest breath can hold up a mountain." },
      { label: "Recite every formula until everyone agrees", quality: "Knowledge", response: "The formulas are correct, but no one can cross them. Sef learns that knowledge becomes useful only when it can be shared." },
    ],
    lesson: "Knowledge becomes wisdom when others can cross the bridge it builds.",
  },
  {
    chapter: "Chapter 4 · The Elders",
    title: "Three Ways to Keep Wisdom Alive",
    image: "/elders/eb-need-dialogue-v1.png",
    voice: "Eb Need, Lemmy, and Nimy",
    text: "Eb remembers and hears the earth. Lemmy nurtures life and carries compassion. Nimy translates old knowledge so the future can receive it.",
    question: "Which Elder's gift can preserve Sylvan alone?",
    choices: [
      { label: "None—the three gifts must remain in conversation", quality: "Balance", response: "Memory without nurture hardens. Love without discernment can miss what hides. Knowledge without adaptation becomes a chain. Together, the Elders form a living bridge." },
      { label: "History alone, because the past came first", quality: "Memory", response: "History is the foundation, but a foundation cannot teach, heal, and adapt by itself. Eb welcomes the correction rather than claiming the whole path." },
    ],
    lesson: "History, nurture, and translation keep wisdom alive together.",
  },
  {
    chapter: "Chapter 5 · The Lore Beneath the Sand",
    title: "The Relic Was Hidden as a Question",
    image: "/relics/staff-of-dreams-complete-v1.png",
    voice: "The ancient lore",
    text: "Torren guards the first-oak body, Vesper keeps Day and Night, and Pondora protects the pale stones marked Ag. No single realm holds the whole relic.",
    question: "What is Ag meant to do when the time is right?",
    choices: [
      { label: "Bind memory and possibility to the oak without erasing either", quality: "Connection", response: "The answer is carried forward, not fully named. Only later will Pondora reveal that Ag is the ancient name for silver." },
      { label: "Replace the crystals with a stronger power", quality: "Power", response: "The relic rejects replacement. Its strength comes from distinct truths held together, not one force consuming the others." },
    ],
    lesson: "Power requires memory, possibility, strength, and binding.",
  },
  {
    chapter: "Chapter 6 · The Whisper Calls",
    title: "The Old Ones Choose to Rest",
    image: "/old-ones/three-old-ones-reference-v1.jpg",
    voice: "The Great Breath",
    text: "The Old Ones leave tokens and paths before entering their rest. The Elders must prepare the young without simply handing them every answer.",
    question: "How should ancient knowledge pass to the next generation?",
    choices: [
      { label: "Through guided trials that let the young discover meaning", quality: "Responsibility", response: "The Old Ones sleep. The Elders guide. Somewhere in Sylvan, three young lives begin moving toward one shared purpose." },
      { label: "Give every answer now so no one can fail", quality: "Certainty", response: "An answer received without understanding cannot carry the weight of time. The Breath leaves paths, questions, and room for choice." },
    ],
    lesson: "The young must inherit knowledge rather than merely receive answers.",
  },
] as const;

const lessons = {
  roots: {
    eyebrow: "Ma Yan's farewell",
    title: "The Soil of the First Thicket",
    text: "A protector cannot shield others if he forgets what he is anchoring.",
    journal: "Stand firm, but remember to bend like the young willow.",
  },
  water: {
    eyebrow: "Sef's farewell",
    title: "The Unwritten Text",
    text: "The cosmos is an unwritten text. The past may be a compass, but it must not close our eyes to what is new.",
    journal: "Study each change before choosing a direction.",
  },
  fire: {
    eyebrow: "Remy's farewell",
    title: "The Mountain Spark",
    text: "Never let the vastness make you feel small. Your light is meant to pierce the dark, not hide from it.",
    journal: "Keep your fire close to your heart.",
  },
} as const;

const companionVoices = {
  companionMaYan: {
    name: "Ma Yan", title: "The Protector", portrait: "ma-yan-portrait",
    greeting: "Ma Yan slows his pace and turns toward you. His attention is steady, protective, and fully present.",
    learning: "I once believed protection meant rushing ahead alone. Now I know a true protector listens first and makes room for others to lend their strength.",
    purpose: "The three of us carry the relic's trial, but you carry your own choices beside us. I walk with you so neither journey must be faced alone.",
  },
  companionSef: {
    name: "Sef Isles", title: "The Scholar", portrait: "sef-portrait",
    greeting: "Sef folds his map, studies the path behind your question, and gives you his complete attention.",
    learning: "I am learning that knowledge is more than a correct answer. It becomes wisdom only when it helps someone else cross what seemed impossible.",
    purpose: "The story needs the three of us, yet Sylvan has room for every thoughtful traveler. Your observations may reveal a pattern our familiar eyes overlook.",
  },
  companionRemy: {
    name: "Remy", title: "The Pathfinder", portrait: "remy-portrait",
    greeting: "Remy circles back with a bright grin, clearly pleased that the path has given both of you something to wonder about.",
    learning: "Curiosity lights the path, but I am learning that discovery has a cost. Sometimes courage means pausing long enough to understand what I found.",
    purpose: "Because every path changes when a new traveler walks it! The three of us have our task, and you help us notice all the possibilities around it.",
  },
} as const;

function taskGuideFor(objectiveId: string): "companionMaYan" | "companionSef" | "companionRemy" {
  const sefTasks = ["riverPattern", "constellation", "finderStone", "bridgeRiddle", "oakTablet", "cosmicWhisper", "nightTrial", "pondoraHarmony", "epilogueLoom"];
  const maYanTasks = ["stormAnchor", "teamFailure", "threefoldPlan", "crystalJoining", "agReveal", "staffAwakening"];
  if (sefTasks.includes(objectiveId)) return "companionSef";
  if (maYanTasks.includes(objectiveId)) return "companionMaYan";
  return "companionRemy";
}

export default function Home() {
  const [scene, setScene] = useState<Scene>("title");
  const [area, setArea] = useState<Area>("meeting");
  const [areaTransition, setAreaTransition] = useState(false);
  const [pendingArea, setPendingArea] = useState<Area | null>(null);
  const [intro, setIntro] = useState(0);
  const [firstPathIndex, setFirstPathIndex] = useState(0);
  const [firstPathChoice, setFirstPathChoice] = useState<number | null>(null);
  const [firstPathsCompleted, setFirstPathsCompleted] = useState<string[]>([]);
  const [metLemmy, setMetLemmy] = useState(false);
  const [found, setFound] = useState<string[]>([]);
  const [inventory, setInventory] = useState<string[]>([]);
  const [traded, setTraded] = useState(false);
  const [encounter, setEncounter] = useState<Encounter>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [satchelOpen, setSatchelOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [levelPickerOpen, setLevelPickerOpen] = useState(false);
  const [companionPickerOpen, setCompanionPickerOpen] = useState(false);
  const [conversationOpen, setConversationOpen] = useState(false);
  const [conversationMode, setConversationMode] = useState<ConversationMode>("natural");
  const [companionReply, setCompanionReply] = useState("");
  const [companionHasTask, setCompanionHasTask] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [sound, setSound] = useState(true);
  const [riddleResult, setRiddleResult] = useState<"idle" | "wrong" | "right">("idle");
  const [eastFound, setEastFound] = useState<string[]>([]);
  const [chapterEight, setChapterEight] = useState<string[]>([]);
  const [routeChoice, setRouteChoice] = useState<"north" | "south" | null>(null);
  const [routeOutcome, setRouteOutcome] = useState<"discovery" | "detour" | "steady" | null>(null);
  const [routeResolved, setRouteResolved] = useState(false);
  const [agCount, setAgCount] = useState(0);
  const [collectedFinds, setCollectedFinds] = useState<string[]>([]);
  const [findCounts, setFindCounts] = useState<Record<string, number>>({});
  const [relicPieces, setRelicPieces] = useState<string[]>([]);
  const [lastFind, setLastFind] = useState<string>("windSeed");
  const [unlockedAreas, setUnlockedAreas] = useState<Area[]>(["meeting"]);
  const [traveler, setTraveler] = useState<TravelerProfile | null>(null);
  const [travelerDraft, setTravelerDraft] = useState<TravelerProfile>(blankTraveler);
  const [qualityScores, setQualityScores] = useState<Record<string, number>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("sylvan-save-v1");
    if (raw) {
      try {
        const save = JSON.parse(raw) as { storyVersion?: number; metLemmy?: boolean; metLemme?: boolean; found?: string[]; inventory?: string[]; traded?: boolean; area?: Area | "eastRoad"; eastFound?: string[]; chapterEight?: string[]; routeChoice?: "north" | "south" | null; routeOutcome?: "discovery" | "detour" | "steady" | null; routeResolved?: boolean; agCount?: number; collectedFinds?: string[]; findCounts?: Record<string, number>; relicPieces?: string[]; unlockedAreas?: Area[]; traveler?: TravelerProfile; qualityScores?: Record<string, number>; firstPathIndex?: number; firstPathsCompleted?: string[] };
        setMetLemmy(Boolean(save.metLemmy ?? save.metLemme));
        setFound(save.found ?? []);
        setInventory(save.inventory ?? []);
        setTraded(Boolean(save.traded));
        setArea((save.storyVersion ?? 0) >= 2 ? (save.area as Area ?? "meeting") : save.area === "meeting" || !save.area ? "meeting" : "storm");
        setEastFound(save.eastFound ?? []);
        setChapterEight((save.storyVersion ?? 0) >= 2 ? (save.chapterEight ?? []) : []);
        setRouteChoice((save.storyVersion ?? 0) >= 2 ? (save.routeChoice ?? null) : null);
        setRouteOutcome((save.storyVersion ?? 0) >= 2 ? (save.routeOutcome ?? null) : null);
        setRouteResolved((save.storyVersion ?? 0) >= 2 && Boolean(save.routeResolved));
        setAgCount(save.agCount ?? 0);
        setCollectedFinds(save.collectedFinds ?? []);
        setFindCounts(save.findCounts ?? {});
        setRelicPieces(save.relicPieces ?? []);
        setUnlockedAreas(save.unlockedAreas?.length ? save.unlockedAreas : inferUnlocked(save));
        const restoredTraveler = save.traveler ? { ...blankTraveler, ...save.traveler } : null;
        setTraveler(restoredTraveler);
        if (restoredTraveler) setTravelerDraft(restoredTraveler);
        setQualityScores(save.qualityScores ?? {});
        const savedFirstPaths = save.firstPathsCompleted ?? [];
        setFirstPathsCompleted(savedFirstPaths);
        setFirstPathIndex(Math.min(save.firstPathIndex ?? savedFirstPaths.length, firstPaths.length - 1));
      } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    const savedMode = localStorage.getItem("sylvan-conversation-mode");
    if (savedMode === "natural" || savedMode === "quiet" || savedMode === "story") setConversationMode(savedMode);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("sylvan-save-v1", JSON.stringify({ storyVersion: 3, metLemmy, metLemme: metLemmy, found, inventory, traded, area, eastFound, chapterEight, routeChoice, routeOutcome, routeResolved, agCount, collectedFinds, findCounts, relicPieces, unlockedAreas, traveler, qualityScores, firstPathIndex, firstPathsCompleted }));
  }, [agCount, area, chapterEight, collectedFinds, eastFound, findCounts, firstPathIndex, firstPathsCompleted, loaded, metLemmy, found, inventory, qualityScores, relicPieces, traded, routeChoice, routeOutcome, routeResolved, traveler, unlockedAreas]);

  const complete = found.length === 3;
  const objective = useMemo(() => {
    if (area === "northMeadow") return routeResolved ? "The northern route is recorded. Continue toward Torren." : "Follow the singing grass and discover where the uncertain path leads.";
    if (area === "southStones") return routeResolved ? "The southern route is recorded. Continue toward Torren." : "Follow the standing stones across the dependable ridge.";
    if (area === "yarHut") return "Speak with Yar and earn the direction to the Great Elder Oak.";
    if (area === "hiddenRiver") return "Follow Yar's route: three bends right, then two bends left.";
    if (area === "highHills") return "Cross the high hills and pass around the ancient standing stone.";
    if (area === "oakPath") return "Copy the cosmic pathway before stepping onto the shifting stone path.";
    if (area === "greatOak") return inventory.includes("oakHandle") ? "The first relic component is safe. Follow the newly revealed path." : "Help Sef speak the whispers of the cosmos to the Great Elder Oak.";
    if (area === "razorBank") return "Study why three separate attempts cannot move the Grave-Stone.";
    if (area === "razorCrossing") return "Combine strength, knowledge, and craft to bridge the Razor-Gash River.";
    if (area === "vesperGate") return "Meet the Vesper sky-weaver and learn why Day and Night must both be carried.";
    if (area === "horizonDunes") {
      if (!chapterEight.includes("dayCrystal") && !chapterEight.includes("nightCrystal")) return "Choose either horizon: Remy's Crystal of Day or Sef's Crystal of Night. Both paths must eventually be understood.";
      if (!chapterEight.includes("dayCrystal")) return "Help Remy face the revealing light of the Crystal of Day.";
      if (!chapterEight.includes("nightCrystal")) return "Help Sef listen within the silence of the Crystal of Night.";
      return "Bring Day and Night to Ma Yan at the anchor between the dunes.";
    }
    if (area === "pondoraBend") {
      if (!chapterEight.includes("metElara")) return "Meet Elara where river and stone become one.";
      if (!chapterEight.includes("pondoraHarmony")) return "Choose how all three travelers can balance the river together.";
      return "Learn the ancient identity of Ag and bind the Staff of Dreams.";
    }
    if (area === "mosslightShelter") return chapterEight.includes("metTalla") ? "Recover the three lantern seeds by following true chords, shared shadows, and a guiding rope." : "Listen when a small village asks the bearers of a great relic to pause and help.";
    if (area === "greatReturn") {
      if (!chapterEight.includes("staffAwakened")) return "Return the completed Staff to the Great Circle and offer the breath of three.";
      if (!chapterEight.includes("oldOnesVision")) return "Look through the Staff at the potential path revealed by the Old Ones.";
      if (!chapterEight.includes("eldersReflected")) return "Hear what Eb Need, Lemmy, and Nimy saw in each traveler’s growth.";
      return chapterEight.includes("bookOneComplete") ? "Book I is complete. Revisit any unlocked path while the next thread waits." : "Let Nimy study the unnamed three-thread sign.";
    }
    if (area === "storm") return "Find shelter in the broken storm and anchor the three without fighting the sky.";
    if (area === "shallows") return "Listen for the safe rhythm hidden inside the Churning Shallows.";
    if (area === "finder") return chapterEight.includes("constellation") ? "Search the edge of the dunes for the Finder's Stone." : "Read the constellation marks on the travelers' parchment.";
    if (area === "bridge") return "Complete the obsidian bridge by answering the Old Ones' riddle.";
    if (area === "torrenMeadow") return "A regional traveler waits beyond the completed bridge.";
    if (!metLemmy) return "Find Elder Lemmy beneath the Crystal Tree.";
    if (!inventory.includes("satchel")) return "Follow the golden guide to the travel satchel.";
    if (!inventory.includes("riverBead")) return "Find a small trinket suitable for friendly trade.";
    if (!traded) return "Bring the river bead to the festival supply table.";
    if (!complete) return `Gather the farewell teachings · ${found.length}/3`;
    return "Return to the eastern gate and answer Lemmy's riddle.";
  }, [area, chapterEight, complete, eastFound, found.length, inventory, metLemmy, routeResolved, traded]);

  const objectiveId = useMemo(() => {
    if (area === "northMeadow") return "northOutcome";
    if (area === "southStones") return "southOutcome";
    if (area === "yarHut") return "yar";
    if (area === "hiddenRiver") return "riverBends";
    if (area === "highHills") return "standingStone";
    if (area === "oakPath") return "oakTablet";
    if (area === "greatOak") return "cosmicWhisper";
    if (area === "razorBank") return "teamFailure";
    if (area === "razorCrossing") return "threefoldPlan";
    if (area === "vesperGate") return "vesperLeader";
    if (area === "horizonDunes") return !chapterEight.includes("dayCrystal") ? "dayTrial" : !chapterEight.includes("nightCrystal") ? "nightTrial" : "crystalJoining";
    if (area === "pondoraBend") return !chapterEight.includes("metElara") ? "elara" : !chapterEight.includes("pondoraHarmony") ? "pondoraHarmony" : "agReveal";
    if (area === "mosslightShelter") return !chapterEight.includes("metTalla") ? "talla" : "lanternSeeds";
    if (area === "greatReturn") return !chapterEight.includes("staffAwakened") ? "staffAwakening" : !chapterEight.includes("oldOnesVision") ? "oldOnesVision" : !chapterEight.includes("eldersReflected") ? "eldersReflection" : "epilogueLoom";
    if (area === "storm") return "stormAnchor";
    if (area === "shallows") return "riverPattern";
    if (area === "finder") return chapterEight.includes("constellation") ? "finderStone" : "constellation";
    if (area === "bridge") return "bridgeRiddle";
    if (area === "torrenMeadow") return "krak";
    if (!metLemmy) return "lemmy";
    if (!inventory.includes("satchel")) return "satchel";
    if (!inventory.includes("riverBead")) return "trinket";
    if (!traded) return "trader";
    if (!complete) return (["roots", "water", "fire"] as const).find((id) => !found.includes(id)) ?? "gate";
    return "gate";
  }, [area, chapterEight, complete, found, inventory, metLemmy, traded]);

  const interact = (id: string) => {
    if (id === "companion-maYan" || id === "companion-sef" || id === "companion-remy") {
      setCompanionReply("");
      const selected = id === "companion-maYan" ? "companionMaYan" : id === "companion-sef" ? "companionSef" : "companionRemy";
      setCompanionHasTask(selected === taskGuideFor(objectiveId));
      setEncounter(selected);
      return;
    }
    if (id.startsWith("ag-") && !collectedFinds.includes(id)) {
      const next = agCount + 1;
      setCollectedFinds((current) => [...current, id]);
      setAgCount(next);
      if (agCount === 0) setEncounter("agLore");
      else if (next === 12) setEncounter("agQuestion");
      return;
    }
    if (id.startsWith("find-") && !collectedFinds.includes(id)) {
      const types = ["flint", "plantFiber", "flint", "plantFiber", "windSeed", "riverGlass", "healingMoss", "mapThread"];
      const index = Number(id.split("-").at(-1) ?? 0);
      const type = types[index % types.length];
      const nextCount = (findCounts[type] ?? 0) + 1;
      const rarity = itemCatalog[type].rarity ?? "Common";
      setCollectedFinds((current) => [...current, id]);
      setFindCounts((current) => ({ ...current, [type]: nextCount }));
      setLastFind(type);
      const shouldExplain = nextCount === 1
        || (rarity === "Common" && [3, 8, 15].includes(nextCount))
        || (rarity === "Uncommon" && [2, 5].includes(nextCount))
        || rarity === "Rare";
      if (shouldExplain) setEncounter("randomFind");
      return;
    }
    if (id.startsWith("relic-") && !collectedFinds.includes(id)) {
      const region = id.replace("relic-", "");
      setCollectedFinds((current) => [...current, id]);
      setRelicPieces((current) => current.includes(region) ? current : [...current, region]);
      setEncounter("relicPiece");
      return;
    }
    if (id === "lemmy") {
      if (conversationMode === "quiet") return;
      if (conversationMode === "story" && metLemmy) return;
      setConversationOpen(false);
      setEncounter("lemmy");
    }
    else if (id === "gate") setEncounter("gate");
    else if (id === "stormAnchor" && area === "storm") setEncounter("stormAnchor");
    else if (id === "riverPattern" && area === "shallows") setEncounter("riverPattern");
    else if (id === "constellation" && area === "finder" && !chapterEight.includes(id)) setEncounter("constellation");
    else if (id === "finderStone" && area === "finder" && chapterEight.includes("constellation")) setEncounter("finderStone");
    else if (id === "bridgeRiddle" && area === "bridge") setEncounter("bridgeRiddle");
    else if (id === "krak" && area === "torrenMeadow") {
      setEncounter("krak");
    } else if ((id === "northOutcome" || id === "southOutcome") && !routeResolved) {
      if (routeOutcome === "detour") setInventory((current) => current.filter((item) => item !== "journeyBread"));
      setRouteResolved(true);
      setEncounter(id);
    }
    else if ((id === "northOutcome" || id === "southOutcome") && routeResolved) setEncounter(id);
    else if (id === "yar" && area === "yarHut") setEncounter("yar");
    else if (id === "riverBends" && area === "hiddenRiver") setEncounter("riverBends");
    else if (id === "standingStone" && area === "highHills") setEncounter("standingStone");
    else if (id === "oakTablet" && area === "oakPath") setEncounter("oakTablet");
    else if (id === "cosmicWhisper" && area === "greatOak") setEncounter("cosmicWhisper");
    else if (id === "teamFailure" && area === "razorBank") setEncounter("teamFailure");
    else if (id === "threefoldPlan" && area === "razorCrossing") setEncounter("threefoldPlan");
    else if (id === "vesperLeader" && area === "vesperGate") setEncounter("vesperLeader");
    else if (id === "dayTrial" && area === "horizonDunes") setEncounter("dayTrial");
    else if (id === "nightTrial" && area === "horizonDunes") setEncounter("nightTrial");
    else if (id === "crystalJoining" && area === "horizonDunes") setEncounter("crystalJoining");
    else if (id === "elara" && area === "pondoraBend") setEncounter("elara");
    else if (id === "pondoraHarmony" && area === "pondoraBend") setEncounter("pondoraHarmony");
    else if (id === "agReveal" && area === "pondoraBend") setEncounter("agReveal");
    else if (id === "talla" && area === "mosslightShelter") setEncounter("talla");
    else if (id === "lanternSeeds" && area === "mosslightShelter") setEncounter("lanternSeeds");
    else if (id === "staffAwakening" && area === "greatReturn") setEncounter("staffAwakening");
    else if (id === "oldOnesVision" && area === "greatReturn") setEncounter("oldOnesVision");
    else if (id === "eldersReflection" && area === "greatReturn") setEncounter("eldersReflection");
    else if (id === "epilogueLoom" && area === "greatReturn") setEncounter("epilogueLoom");
    else if (id === "satchel" && metLemmy && !inventory.includes("satchel")) {
      setInventory((current) => [...current, "satchel"]);
      setEncounter("satchel");
    } else if (id === "trinket" && inventory.includes("satchel") && !inventory.includes("riverBead")) {
      setInventory((current) => [...current, "riverBead"]);
      setEncounter("trinket");
    } else if (id === "trader" && inventory.includes("riverBead") && !traded) {
      setEncounter("trader");
    } else if ((id === "roots" || id === "water" || id === "fire") && traded && !found.includes(id)) {
      setFound((current) => [...current, id]);
      setEncounter(id);
    }
  };

  const beginLemmyConversation = () => {
    setConversationOpen(true);
    setChatMessages([{
      speaker: "lemmy",
      text: metLemmy
        ? "Welcome back, dear traveler. What has the path caused you to wonder?"
        : "Welcome, dear traveler. The path must also teach you. What would you like to understand before you continue?",
    }]);
  };

  const lemmyResponse = (question: string) => {
    const normalized = question.toLowerCase();
    if (normalized.includes("ag") || normalized.includes("silver")) {
      if (chapterEight.includes("agRevealed") || chapterEight.includes("staffBound")) return "You have reached the truth of it: Ag is the ancient name for silver. It binds the crystals of Day and Night to the oak without asking any part to surrender what it is.";
      if (agCount >= 12) return "The stones are beginning to answer one another. The old markings call them Ag, and they seem meant to bind separate things. Carry them until Pondora reveals what the rivers remember.";
      if (agCount > 0) return "You have found something the old writings call Ag. Do not hurry to name its purpose. Keep it safely in your satchel and notice when it grows warm.";
      return "Ag is an ancient word whose full meaning does not belong to this moment yet. When a pale mineral finds you, keep it. A good question may arrive before its answer.";
    }
    if (normalized.includes("staff")) return "The Staff of Dreams does not command the future. It remembers what has been and reveals paths that might become. First, the three travelers must learn to carry more than power.";
    if (normalized.includes("remy")) return "Remy carries a bright mountain spark. Curiosity is her gift, and learning when to pause will make that gift kinder.";
    if (normalized.includes("ma yan") || normalized.includes("protector")) return "Ma Yan believes protection means standing first before danger. His deeper lesson is that safety begins by listening.";
    if (normalized.includes("sef") || normalized.includes("scholar")) return "Sef hears patterns others miss. Knowledge becomes wisdom when he turns those patterns into a bridge others can cross.";
    if (normalized.includes("old one") || normalized.includes("creator")) return "The Old Ones prepared paths, tokens, and questions before entering their rest. We honor them best by learning—not by demanding every answer at once.";
    if (normalized.includes("what should") || normalized.includes("next") || normalized.includes("journey")) return metLemmy
      ? "Follow what your current path asks of you. Roots, water, and fire each remember differently, and your journal will help you hear them."
      : "Begin by gathering the three farewell teachings placed around the Great Circle. Listen for roots, water, and fire.";
    return "That is a worthy question. I cannot name every answer for you, but I can offer this: notice what changes when you carry the question forward. Some truths in Sylvan are revealed by living beside them.";
  };

  const askLemmy = (question: string) => {
    const clean = question.trim().slice(0, 240);
    if (!clean) return;
    setChatMessages((current) => [...current, { speaker: "traveler", text: clean }, { speaker: "lemmy", text: lemmyResponse(clean) }]);
    setChatInput("");
  };

  const setConversationPreference = (mode: ConversationMode) => {
    setConversationMode(mode);
    localStorage.setItem("sylvan-conversation-mode", mode);
  };

  const trade = () => {
    setInventory((current) => current.filter((id) => id !== "riverBead").concat(["journeyBread", "shelterRibbon", "eastRoadMap"]));
    setTraded(true);
  };

  const answer = (choice: string) => {
    const right = choice === "memory";
    recordQuality(right ? "Wisdom" : "Persistence");
    setRiddleResult(right ? "right" : "wrong");
  };

  const travelEast = () => {
    setEncounter(null);
    setPendingArea("storm");
    setAreaTransition(true);
  };

  const openArea = (next: Area, completed?: string) => {
    if (completed) setChapterEight((current) => current.includes(completed) ? current : [...current, completed]);
    setEncounter(null);
    setPendingArea(next);
    setAreaTransition(true);
  };

  const enterPendingArea = () => {
    if (pendingArea) {
      setArea(pendingArea);
      setUnlockedAreas((current) => current.includes(pendingArea) ? current : [...current, pendingArea]);
    }
    setAreaTransition(false);
    setPendingArea(null);
  };

  const chooseRoute = (choice: "north" | "south") => {
    recordQuality(choice === "north" ? "Curiosity" : "Caution");
    setRouteChoice(choice);
    setRouteOutcome(choice === "north" ? (Math.random() < .55 ? "discovery" : "detour") : "steady");
    setEncounter(null);
    setPendingArea(choice === "north" ? "northMeadow" : "southStones");
    setAreaTransition(true);
  };

  const revisitBeginning = () => {
    setArea("meeting"); setPendingArea(null); setAreaTransition(false); setIntro(0);
    setFirstPathIndex(0); setFirstPathChoice(null);
    setEncounter(null); setRiddleResult("idle"); setScene("creation");
  };

  /* Library-backed in lib/sylvan/areas.ts.
  const areaNames: Record<Area, string> = {
    meeting: "The Great Meeting Place", storm: "The Broken Sky", shallows: "The Churning Shallows",
    finder: "The Edge of the Great Dunes", bridge: "The Obsidian Crossing",
    torrenMeadow: "The Meadow Beyond", northMeadow: "The Singing Grass Route", southStones: "The Standing Stone Route",
    yarHut: "Yar's Root-and-Stone Hut",
    hiddenRiver: "The Hidden River Bends", highHills: "The High Hills", oakPath: "The Path of the Old Ones",
    greatOak: "The Great Elder Oak", razorBank: "The Razor-Gash River", razorCrossing: "The Three-Fold Crossing",
    vesperGate: "The Vesper Sky Gate", horizonDunes: "The Horizon Dunes",
    pondoraBend: "Pondora · The River's Bend", mosslightShelter: "The Mosslight Shelter", greatReturn: "The Great Circle Return",
  };
  */

  const hasWorldProgress = metLemmy || found.length > 0 || area !== "meeting";
  const hasProgress = firstPathsCompleted.length > 0 || hasWorldProgress;

  const openTravelerCreator = () => {
    setTravelerDraft(traveler ?? { ...blankTraveler, designation: `Cosmic Traveler ${String(Math.floor(100000 + Math.random() * 900000)).padStart(6, "0")}` });
    setScene("creator");
  };

  const finishTraveler = () => {
    const safeName = travelerDraft.fantasyName.trim().slice(0, 22);
    const prepared = { ...travelerDraft, fantasyName: safeName };
    const completed: TravelerProfile = {
      ...prepared,
      visualFingerprint: characterFingerprint(prepared),
      portraitBrief: buildPortraitBrief(prepared),
      codexCreatedAt: prepared.codexCreatedAt || new Date().toISOString(),
    };
    setTraveler(completed);
    let codex: TravelerProfile[] = [];
    try {
      const rawCodex = localStorage.getItem("sylvan-character-codex-v1");
      codex = rawCodex ? JSON.parse(rawCodex) as TravelerProfile[] : [];
    } catch {}
    localStorage.setItem("sylvan-character-codex-v1", JSON.stringify([
      ...codex.filter((entry) => entry.designation !== completed.designation),
      completed,
    ]));
    const portraitSeed = createPortraitSeed(completed);
    if (portraitSeed) localStorage.setItem("sylvan-portrait-seed-v1", JSON.stringify(portraitSeed));
    else localStorage.removeItem("sylvan-portrait-seed-v1");
    setScene(hasWorldProgress ? "world" : firstPathsCompleted.length ? "prelude" : "creation");
  };

  const beginOrContinue = () => traveler ? setScene(hasWorldProgress ? "world" : firstPathsCompleted.length ? "prelude" : "creation") : openTravelerCreator();

  const recordQuality = (quality: string) => setQualityScores((current) => ({ ...current, [quality]: (current[quality] ?? 0) + 1 }));

  const chooseFirstPath = (choiceIndex: number) => {
    if (firstPathChoice !== null) return;
    const chapter = firstPaths[firstPathIndex];
    const choice = chapter.choices[choiceIndex];
    setFirstPathChoice(choiceIndex);
    recordQuality(choice.quality);
    setFirstPathsCompleted((current) => current.includes(chapter.chapter) ? current : [...current, chapter.chapter]);
  };

  const continueFirstPaths = () => {
    if (firstPathIndex < firstPaths.length - 1) {
      setFirstPathIndex((current) => current + 1);
      setFirstPathChoice(null);
      return;
    }
    setFirstPathChoice(null);
    setArea("meeting");
    setUnlockedAreas((current) => current.includes("meeting") ? current : ["meeting", ...current]);
    setScene("world");
  };

  const openFirstPaths = (index = 0) => {
    setFirstPathIndex(Math.max(0, Math.min(firstPaths.length - 1, index)));
    setFirstPathChoice(null);
    setLevelPickerOpen(false);
    setScene("prelude");
  };

  const setStoryParticipation = (futureStories: boolean) => {
    if (!traveler) return;
    const updated = { ...traveler, futureStories };
    setTraveler(updated);
    setTravelerDraft(updated);
    try {
      const rawCodex = localStorage.getItem("sylvan-character-codex-v1");
      const codex = rawCodex ? JSON.parse(rawCodex) as TravelerProfile[] : [];
      localStorage.setItem("sylvan-character-codex-v1", JSON.stringify([
        ...codex.filter((entry) => entry.designation !== updated.designation),
        updated,
      ]));
      const portraitSeed = createPortraitSeed(updated);
      if (portraitSeed) localStorage.setItem("sylvan-portrait-seed-v1", JSON.stringify(portraitSeed));
      else localStorage.removeItem("sylvan-portrait-seed-v1");
    } catch {}
  };

  const startAtUnlockedArea = (selected: Area) => {
    if (!unlockedAreas.includes(selected)) return;
    setArea(selected);
    setLevelPickerOpen(false);
    setScene("world");
  };

  const travelerIdentity = traveler && <div className="traveler-side">
    <span style={{background:traveler.outfit}}>{traveler.fantasyName?.[0]?.toUpperCase() ?? "✧"}</span>
    <div><small>{traveler.designation}</small><b>{traveler.fantasyName || "Unnamed Traveler"}</b></div>
  </div>;

  const activeCompanion = encounter === "companionMaYan" || encounter === "companionSef" || encounter === "companionRemy"
    ? companionVoices[encounter]
    : null;
  const travelerGameName = traveler?.fantasyName || traveler?.designation || "Cosmic Traveler";

  return (
    <main className="game-shell">
      <div className="storybook">
        <section className="game-viewport" aria-label="The Great Meeting Place">
          {scene === "world" && (
            <ThreeWorld
              found={found}
              area={area}
              eastFound={eastFound}
              chapterEight={chapterEight}
              collectedFinds={collectedFinds}
              metLemmy={metLemmy}
              hasSatchel={inventory.includes("satchel")}
              hasTrinket={inventory.includes("riverBead")}
              traded={traded}
              questComplete={complete}
              traveler={traveler ?? blankTraveler}
              objectiveId={objectiveId}
              onInteract={interact}
            />
          )}
          {scene === "world" && (
            <>
              <header className="hud">
                <div className="avatar-seal" style={{background: traveler?.outfit ?? "#563f68"}}>{traveler?.fantasyName?.[0]?.toUpperCase() ?? "✧"}</div>
                <div><span>Book I · {areas[area].chapterLabel}</span><strong>{areaNames[area]}</strong></div>
              </header>
              <nav className="hud-actions" aria-label="Game menu">
                <button onClick={() => setSatchelOpen(true)} disabled={!inventory.includes("satchel")}>Satchel <b>Ag {agCount}</b></button>
                <button onClick={() => setJournalOpen(true)}>Journal <b>{found.length}/3</b></button>
                <button onClick={() => setProfileOpen(true)}>Traveler</button>
                <button onClick={() => {
                  setConversationOpen(false);
                  setCompanionReply("");
                  if (area === "meeting") setEncounter("lemmy");
                  else setCompanionPickerOpen(true);
                }}>Talk</button>
                <button onClick={() => setSound(!sound)} aria-label={sound ? "Mute ambience" : "Enable ambience"}>{sound ? "Sound on" : "Sound off"}</button>
              </nav>
              <aside className="quest-card">
                <span>Current path</span>
                <strong><i className="guide-star">✦</i>{objective}</strong>
              </aside>
              <div className="control-hint"><kbd>WASD</kbd><kbd>↑ ↓ ← →</kbd><span>or click the path to travel</span></div>
            </>
          )}
        </section>

        {scene === "title" && (
          <section className="title-screen">
            <div className="opening-art" />
            <div className="cosmic-veil" />
            <div className="cover-copy">
              <p className="kicker">A storybook exploration</p>
              <h1>Sands Sylvan</h1>
              <p className="subtitle">The Staff of Dreams</p>
              <p className="prologue">Before the first path could be walked, the cosmos had to breathe a world into being.</p>
              {hasProgress && <button className="primary" onClick={beginOrContinue}>Continue from {hasWorldProgress ? areaNames[area] : "The First Paths"} <span>→</span></button>}
              {hasProgress && <button className="continue" onClick={() => setLevelPickerOpen(true)}>Choose an unlocked starting point</button>}
              <button className={hasProgress ? "continue" : "primary"} onClick={hasProgress ? revisitBeginning : beginOrContinue}>{hasProgress ? "Revisit from the beginning" : "Create Your Cosmic Traveler"} {!hasProgress && <span>→</span>}</button>
              <a className="continue gallery-link" href="/gallery">View the artwork of Sylvan</a>
              <a className="continue gallery-link" href="https://www.sandsofsylvan.store/shop/">Start with Book One — visit the shop</a>
              {hasProgress && <p className="save-note">Revisiting resets only your location in the story. Your satchel, Ag stones, useful finds, relic pieces, Staff component, and learned knowledge remain yours. You must still travel forward in order.</p>}
              <p className="gentle-note">Explore · Learn · Listen · Remember</p>
            </div>
          </section>
        )}

        {levelPickerOpen && (
          <div className="modal-layer">
            <article className="journal level-picker">
              <button className="close" onClick={() => setLevelPickerOpen(false)} aria-label="Close level chooser">×</button>
              <p className="kicker">Previously reached locations</p>
              <h2>Where would you like to begin?</h2>
              <p>Only places reached through normal play are available. Choosing an earlier location never removes inventory or knowledge.</p>
              <div className="level-grid">
                <button onClick={() => openFirstPaths(0)}>
                  <span>Opening chapters</span>
                  <strong>The First Paths</strong>
                  <small>Prologue through Chapter 6</small>
                </button>
                {unlockedAreas.map((unlocked, index) => (
                  <button key={unlocked} onClick={() => startAtUnlockedArea(unlocked)}>
                    <span>Level {index + 1}</span>
                    <strong>{areaNames[unlocked]}</strong>
                    <small>{unlocked === area ? "Current saved location" : "Unlocked"}</small>
                  </button>
                ))}
              </div>
            </article>
          </div>
        )}

        {companionPickerOpen && (
          <div className="modal-layer">
            <article className="journal companion-picker">
              <button className="close" onClick={() => setCompanionPickerOpen(false)} aria-label="Close companion chooser">×</button>
              <p className="kicker">Traveling companions</p>
              <h2>Who would you like to speak with?</h2>
              <p>Each companion sees the path differently. The character carrying the current request is marked below.</p>
              <div className="companion-picker-grid">
                {(["companionMaYan", "companionSef", "companionRemy"] as const).map((companionId) => {
                  const companion = companionVoices[companionId];
                  const hasCurrentTask = companionId === taskGuideFor(objectiveId);
                  return <button key={companionId} onClick={() => {
                    setCompanionReply("");
                    setCompanionHasTask(hasCurrentTask);
                    setEncounter(companionId);
                    setCompanionPickerOpen(false);
                  }}>
                    <span className={`companion-picker-portrait ${companion.portrait}`} />
                    <strong>{companion.name}</strong>
                    <small>{hasCurrentTask ? "Has the current request" : companion.title}</small>
                  </button>;
                })}
              </div>
            </article>
          </div>
        )}

        {scene === "creator" && (
          <section className="title-screen creator-screen">
            <div className="opening-art" /><div className="cosmic-veil" />
            <article className="creator-panel">
              <div className="fairy-preview" style={{"--skin":travelerDraft.skin,"--hair":travelerDraft.hair,"--outfit":travelerDraft.outfit,"--wings":travelerDraft.wings} as CSSProperties}>
                <i className="preview-wing left" /><i className="preview-wing right" /><i className="preview-body" /><i className="preview-head" /><i className="preview-arm left" /><i className="preview-arm right" /><i className="preview-leg left" /><i className="preview-leg right" />
              </div>
              <div className="creator-fields">
                <p className="kicker">Welcome to the land of Sylvan</p>
                <h2>{travelerDraft.designation}</h2>
                <p>Create a fictional fairy traveler through words alone. Do not enter a legal name or personal information.</p>
                <label>Presentation <span className="choice-row"><button className={travelerDraft.presentation==="female"?"selected":""} onClick={()=>setTravelerDraft({...travelerDraft,presentation:"female"})}>Female</button><button className={travelerDraft.presentation==="male"?"selected":""} onClick={()=>setTravelerDraft({...travelerDraft,presentation:"male"})}>Male</button></span></label>
                <label>Fictional Sylvan name <input maxLength={22} placeholder="Optional fantasy name" value={travelerDraft.fantasyName} onChange={(event)=>setTravelerDraft({...travelerDraft,fantasyName:event.target.value.replace(/[0-9@]/g,"")})} /></label>
                <div className="character-seed">
                  <p className="kicker">Your Character Seed</p>
                  <label>What do you look like?
                    <textarea maxLength={240} placeholder="Example: Tall, husky, curly dark hair, warm eyes…" value={travelerDraft.physicalDescription} onChange={event=>setTravelerDraft({...travelerDraft,physicalDescription:event.target.value})} />
                  </label>
                  <label>What kind of character would you be?
                    <textarea maxLength={280} placeholder="Example: Kind, gentle, protector, joker, family-oriented, old soul…" value={travelerDraft.characterNature} onChange={event=>setTravelerDraft({...travelerDraft,characterNature:event.target.value})} />
                  </label>
                  <div className="seed-pair">
                    <label>Your natural role in Sylvan
                      <input maxLength={100} placeholder="Protector, teacher, pathfinder…" value={travelerDraft.naturalRole} onChange={event=>setTravelerDraft({...travelerDraft,naturalRole:event.target.value})} />
                    </label>
                    <label>What matters most to you?
                      <input maxLength={120} placeholder="Family, knowledge, belonging…" value={travelerDraft.mattersMost} onChange={event=>setTravelerDraft({...travelerDraft,mattersMost:event.target.value})} />
                    </label>
                  </div>
                  <label>Clothing, keepsakes, and personal style
                    <textarea maxLength={220} placeholder="A weathered vest, family token, berry-purple scarf…" value={travelerDraft.styleNotes} onChange={event=>setTravelerDraft({...travelerDraft,styleNotes:event.target.value})} />
                  </label>
                  <label className="story-consent"><input type="checkbox" checked={travelerDraft.futureStories} onChange={event=>setTravelerDraft({...travelerDraft,futureStories:event.target.checked})} /><span><b>Let this fictional character be considered for future Sylvan stories</b><small>You may opt in or out at any time. Only the fictional character portrait and character description may be recorded—never your real identity or personal information. Until the story-submission system opens, this choice remains saved only on this device.</small></span></label>
                </div>
                <div className="color-fields">
                  <label>Skin <input type="color" value={travelerDraft.skin} onChange={e=>setTravelerDraft({...travelerDraft,skin:e.target.value})} /></label>
                  <label>Hair <input type="color" value={travelerDraft.hair} onChange={e=>setTravelerDraft({...travelerDraft,hair:e.target.value})} /></label>
                  <label>Clothing <input type="color" value={travelerDraft.outfit} onChange={e=>setTravelerDraft({...travelerDraft,outfit:e.target.value})} /></label>
                  <label>Wings <input type="color" value={travelerDraft.wings} onChange={e=>setTravelerDraft({...travelerDraft,wings:e.target.value})} /></label>
                </div>
                <button className="primary" onClick={finishTraveler}>Seal Character in the Codex <span>→</span></button>
              </div>
            </article>
          </section>
        )}

        {scene === "creation" && (
          <section className="title-screen creation-screen">
            <div className="opening-art" /><div className="cosmic-veil" />
            <article className="creation-copy" key={intro}>
              <p className="kicker">{creation[intro].label}</p>
              <h2>{creation[intro].title}</h2>
              <p>{creation[intro].text}</p>
              <div className="progress">{creation.map((_, index) => <i key={index} className={index <= intro ? "active" : ""} />)}</div>
              {intro < creation.length - 1
                ? <button className="primary" onClick={() => setIntro((value) => value + 1)}>Follow the Breath <span>→</span></button>
                : <button className="primary" onClick={() => openFirstPaths(0)}>Witness the First Paths <span>→</span></button>}
            </article>
            <button className="skip" onClick={() => openFirstPaths(0)}>Skip the creation prologue</button>
          </section>
        )}

        {scene === "prelude" && (() => {
          const chapter = firstPaths[firstPathIndex];
          const selected = firstPathChoice === null ? null : chapter.choices[firstPathChoice];
          return <section className="title-screen first-path-screen">
            <div className="first-path-backdrop" style={{backgroundImage:`linear-gradient(90deg,rgba(3,8,12,.18),rgba(3,8,12,.78)),url(${chapter.image})`}} />
            <article className="first-path-panel">
              <div className="first-path-art" style={{backgroundImage:`url(${chapter.image})`}} role="img" aria-label={`${chapter.voice} story portrait`} />
              <div className="first-path-copy">
                <div className="first-path-heading">
                  <p className="kicker">{chapter.chapter}</p>
                  <span>{firstPathIndex + 1} / {firstPaths.length}</span>
                </div>
                <h2>{chapter.title}</h2>
                <p>{chapter.text}</p>
                <blockquote>{chapter.question}</blockquote>
                <div className="first-path-choices">
                  {chapter.choices.map((choice, index) => <button key={choice.label} className={firstPathChoice === index ? "selected" : ""} disabled={firstPathChoice !== null} onClick={() => chooseFirstPath(index)}>{choice.label}</button>)}
                </div>
                {selected && <div className="first-path-result">
                  <p>{selected.response}</p>
                  <strong>{chapter.lesson}</strong>
                  <button className="primary" onClick={continueFirstPaths}>{firstPathIndex === firstPaths.length - 1 ? "Gather at the Great Meeting Place" : "Continue the remembered path"} <span>→</span></button>
                </div>}
                <div className="progress">{firstPaths.map((_, index) => <i key={index} className={index <= firstPathIndex ? "active" : ""} />)}</div>
              </div>
            </article>
            {hasWorldProgress && <button className="skip" onClick={() => setScene("world")}>Return to current journey</button>}
          </section>;
        })()}

        {encounter === "lemmy" && (
          <div className="modal-layer">
            {!conversationOpen ? (
              <article className="conversation-invite">
                <div className="invite-portrait lemmy-portrait" />
                <div>
                  <p className="kicker">A natural encounter</p>
                  <h2>Lemmy notices you near the Great Tree.</h2>
                  <p>She smiles as if she has heard a question forming before you have spoken it.</p>
                  <div className="invite-actions">
                    <button className="primary" onClick={beginLemmyConversation}>Talk with Lemmy <span>→</span></button>
                    <button className="text-button" onClick={() => setEncounter(null)}>Not right now</button>
                  </div>
                  <label className="conversation-preference">Conversation invitations
                    <select value={conversationMode} onChange={(event) => setConversationPreference(event.target.value as ConversationMode)}>
                      <option value="natural">Natural encounters</option>
                      <option value="quiet">Quiet journey</option>
                      <option value="story">Story conversations only</option>
                    </select>
                  </label>
                </div>
              </article>
            ) : (
              <article className="living-conversation">
                <header>
                  <div className="speaker-card lemmy-card"><div className="lemmy-portrait" /><span>Lemmy<small>The Great Mother</small></span></div>
                  <div className="conversation-mark">✧</div>
                  <div className="speaker-card traveler-card"><div style={{background:traveler?.outfit ?? "#704b83"}}>{traveler?.fantasyName?.[0]?.toUpperCase() ?? "✧"}</div><span>{traveler?.fantasyName || "Cosmic Traveler"}<small>{traveler?.designation}</small></span></div>
                </header>
                <section className="chat-history" aria-live="polite">
                  {chatMessages.map((message, index) => <p key={index} className={message.speaker}><b>{message.speaker === "lemmy" ? "Lemmy" : traveler?.fantasyName || "Traveler"}</b>{message.text}</p>)}
                </section>
                <div className="suggested-questions">
                  <span>Suggested questions</span>
                  {["What is Ag?", "What is the Staff of Dreams?", "What should I do next?"].map((question) => <button key={question} onClick={() => askLemmy(question)}>{question}</button>)}
                </div>
                <form className="chat-entry" onSubmit={(event) => { event.preventDefault(); askLemmy(chatInput); }}>
                  <input aria-label="Ask Lemmy a question" maxLength={240} value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Ask Lemmy something…" />
                  <button type="submit">Ask</button>
                </form>
                <footer>
                  {!metLemmy && <button className="primary" onClick={() => { setMetLemmy(true); setEncounter(null); setConversationOpen(false); }}>Accept Lemmy’s guidance</button>}
                  <button className="text-button" onClick={() => { setEncounter(null); setConversationOpen(false); }}>Continue traveling</button>
                  <small>Conversation text stays on this device and is not collected.</small>
                </footer>
              </article>
            )}
          </div>
        )}

        {activeCompanion && (
          <div className="modal-layer">
            <article className="character-dialog companion-dialog">
              <div className={`portrait story-portrait ${activeCompanion.portrait}`}><span>{activeCompanion.name}</span></div>
              <div className="dialogue-copy">
                <p className="kicker">A conversation along the path</p>
                {travelerIdentity}
                <h2>{companionHasTask ? `${travelerGameName}, will you help me?` : `${travelerGameName}, shall we talk?`}</h2>
                <p>{activeCompanion.greeting}</p>
                {companionHasTask && <p className="companion-request"><b>{activeCompanion.name}'s request</b>{objective}</p>}
                <div className="answers companion-questions" aria-label={`Questions for ${activeCompanion.name}`}>
                  <button onClick={() => setCompanionReply(companionHasTask
                    ? `${travelerGameName}, right now our path asks us to ${objective.charAt(0).toLowerCase()}${objective.slice(1)} I would begin there, but keep your eyes open for what the path does not announce.`
                    : `${travelerGameName}, notice how this place changes what each of us sees. The same path can teach three different lessons when we take time to compare them.`)}>What should we notice here?</button>
                  <button onClick={() => setCompanionReply(`${travelerGameName}, ${activeCompanion.learning.charAt(0).toLowerCase()}${activeCompanion.learning.slice(1)}`)}>What are you learning?</button>
                  <button onClick={() => setCompanionReply(`${travelerGameName}, ${activeCompanion.purpose.charAt(0).toLowerCase()}${activeCompanion.purpose.slice(1)}`)}>Why are you walking with me?</button>
                </div>
                {companionReply && <p className="companion-reply"><b>{activeCompanion.name}</b>{companionReply}</p>}
                <button className="primary" onClick={() => { setEncounter(null); setCompanionReply(""); }}>Continue together</button>
              </div>
            </article>
          </div>
        )}

        {(encounter === "roots" || encounter === "water" || encounter === "fire") && (
          <div className="modal-layer">
            <article className="discovery-dialog">
              <div className={`lesson-emblem ${encounter}`}>{encounter === "roots" ? "♧" : encounter === "water" ? "≈" : "✦"}</div>
              <p className="kicker">{lessons[encounter].eyebrow}</p>
              <h2>{lessons[encounter].title}</h2>
              <p>{lessons[encounter].text}</p>
              <blockquote>{lessons[encounter].journal}</blockquote>
              <button className="primary" onClick={() => setEncounter(null)}>Carry the teaching</button>
            </article>
          </div>
        )}

        {(encounter === "satchel" || encounter === "trinket") && (
          <div className="modal-layer">
            <article className="discovery-dialog item-found">
              <div className="satchel-emblem">{encounter === "satchel" ? "◒" : "●"}</div>
              <p className="kicker">Travel item found</p>
              <h2>{encounter === "satchel" ? itemCatalog.satchel.name : itemCatalog.riverBead.name}</h2>
              <p>{encounter === "satchel" ? itemCatalog.satchel.description : itemCatalog.riverBead.description}</p>
              {encounter === "satchel" && <p className="system-note">Your satchel is now available in the top menu. Everything carried within it is saved for later use.</p>}
              <button className="primary" onClick={() => { setEncounter(null); setSatchelOpen(true); }}>Open the satchel</button>
            </article>
          </div>
        )}

        {encounter === "trader" && (
          <div className="modal-layer">
            <article className="trade-dialog">
              <div className="trade-scene"><span>●</span><i>⇄</i><span>◇</span><span>⌁</span><span>▱</span></div>
              <p className="kicker">The festival supply table</p>
              <h2>A fair and friendly exchange</h2>
              {!traded ? (
                <>
                  <p>The path steward admires the polished river bead. “This would make a fine clasp for our water jars. In return, choose what will help your journey.”</p>
                  <div className="trade-offer">
                    <div><b>Give</b><span>● Polished River Bead</span></div>
                    <div><b>Receive</b><span>◇ Journey Bread</span><span>⌁ Shelter Ribbon</span><span>▱ Map to the Sand Hills</span></div>
                  </div>
                  <button className="primary" onClick={trade}>Make the trade</button>
                </>
              ) : (
                <>
                  <p>The provisions and map are tucked safely into the satchel. Food can restore strength, shelter ribbons may be offered when rest is needed, and maps reveal the next known route.</p>
                  <button className="primary" onClick={() => { setEncounter(null); setSatchelOpen(true); }}>Inspect the supplies</button>
                </>
              )}
            </article>
          </div>
        )}

        {encounter === "gate" && (
          <div className="modal-layer">
            <article className="riddle-dialog">
              <p className="kicker">The eastern standing stones</p>
              {!complete ? (
                <>
                  <h2>The gate remains quiet.</h2>
                  <p>Three teachings must be carried together before the path will speak.</p>
                  <button className="primary" onClick={() => setEncounter(null)}>Keep exploring</button>
                </>
              ) : riddleResult !== "right" ? (
                <>
                  <h2>One final question</h2>
                  <p className="riddle">“I can guide every step without choosing your road. I hold what has been, yet leave tomorrow free. What am I?”</p>
                  <div className="answers">
                    <button onClick={() => answer("strength")}>Strength</button>
                    <button onClick={() => answer("memory")}>Memory</button>
                    <button onClick={() => answer("certainty")}>Certainty</button>
                  </div>
                  {riddleResult === "wrong" && <p className="try-again">The stones hum gently: “Listen again. A wrong answer is another way to learn.”</p>}
                  <button className="text-button" onClick={() => setEncounter(null)}>Return to the circle</button>
                </>
              ) : (
                <>
                  <p className="gate-rune">✧</p>
                  <h2>The first path awakens.</h2>
                  <p>Memory may guide the travelers, but it cannot choose for them. Beyond the gate, the Sand Hills await.</p>
                  <p className="chapter-complete">First playable chapter complete</p>
                  <button className="primary" onClick={travelEast}>Open the eastern path <span>→</span></button>
                </>
              )}
            </article>
          </div>
        )}

        {encounter === "stormAnchor" && (
          <div className="modal-layer">
            <article className="character-dialog">
              <div className="portrait story-portrait ma-yan-portrait"><span>Ma Yan</span></div>
              <div className="dialogue-copy">
                <p className="kicker">Ma Yan · Protector of the Great Woodlands</p>
                {travelerIdentity}
                <h2>Protection is not the same as force.</h2>
                <p>“Stay behind me—but do not fight the sky. We bend, we anchor, and we move together.”</p>
                <p>As Ma Yan plants his walking staff in the clay, he remembers Lemmy’s gentle teaching: safety begins by listening to what the vulnerable need.</p>
                <button className="primary" onClick={() => openArea("shallows", "stormAnchor")}>Hold together and cross the storm <span>→</span></button>
              </div>
            </article>
          </div>
        )}

        {encounter === "riverPattern" && (
          <div className="modal-layer">
            <article className="character-dialog">
              <div className="portrait story-portrait sef-portrait"><span>Sef Isles</span></div>
              <div className="dialogue-copy">
                <p className="kicker">Sef Isles · Scholar of the Lake of Light</p>
                {travelerIdentity}
                <h2>Which rhythm makes a safe crossing?</h2>
                <p className="riddle">“The currents fight one another, but every third wave turns toward the center boulder. When should we move?”</p>
                <div className="answers">
                  <button onClick={() => setRiddleResult("wrong")}>Rush between waves</button>
                  <button onClick={() => setRiddleResult("right")}>Move with every third wave</button>
                  <button onClick={() => setRiddleResult("wrong")}>Fly above the spray</button>
                </div>
                {riddleResult === "wrong" && <p className="try-again">Nimy’s lesson returns to Sef: the future cannot stand if it forgets where the ground was laid. He watches the pattern again.</p>}
                {riddleResult === "right" && <button className="primary" onClick={() => { setRiddleResult("idle"); openArea("finder", "riverPattern"); }}>Cross together <span>→</span></button>}
              </div>
            </article>
          </div>
        )}

        {(encounter === "constellation" || encounter === "finderStone") && (
          <div className="modal-layer">
            <article className="character-dialog">
              <div className="portrait story-portrait remy-portrait"><span>Remy</span></div>
              <div className="dialogue-copy">
                <p className="kicker">Remy · Pathfinder of the Great Mountains</p>
                {travelerIdentity}
                <h2>{encounter === "constellation" ? "A Map Written Above" : "The Finder's Stone"}</h2>
                <p>{encounter === "constellation"
                  ? "Sef recognizes constellations in the old parchment. Remy raises her mountain lantern until the river reflects a hidden route toward Torren."
                  : "“What is it? What was it made to find? Let's carry it and see what it answers later.” The satchel records Remy’s questions, but the stone keeps its purpose secret for now."}</p>
                <button className="primary" onClick={() => encounter === "constellation"
                  ? (setChapterEight((current) => current.includes("constellation") ? current : [...current, "constellation"]), setEncounter(null))
                  : openArea("bridge", "finderStone")}>
                  {encounter === "constellation" ? "Follow the reflected stars" : "Carry the unanswered question"} <span>→</span>
                </button>
              </div>
            </article>
          </div>
        )}

        {encounter === "bridgeRiddle" && (
          <div className="modal-layer">
            <article className="riddle-dialog">
              <p className="kicker">The Obsidian Crossing</p>
              <h2>The bridge asks for a remembered thing.</h2>
              <p className="riddle">The stones tremble with an echo of Elder Eb: “I have a spine, but no bones to break. I have leaves, but no roots in the lake. I speak of the dawn, yet never breathe. What am I?”</p>
              <div className="answers">
                <button onClick={() => setRiddleResult("wrong")}>A whispering tree</button>
                <button onClick={() => setRiddleResult("right")}>A book</button>
                <button onClick={() => setRiddleResult("wrong")}>A mountain path</button>
              </div>
              {riddleResult === "wrong" && <p className="try-again">The blue ring waits patiently. A mistaken answer closes no door forever.</p>}
              {riddleResult === "right" && <button className="primary" onClick={() => { setRiddleResult("idle"); openArea("torrenMeadow", "bridgeRiddle"); }}>Complete the bridge <span>→</span></button>}
            </article>
          </div>
        )}

        {encounter === "krak" && (
          <div className="modal-layer">
            <article className="character-dialog krak-dialog">
              <div className="portrait krak-portrait" />
              <div className="dialogue-copy">
                <p className="kicker">Krak · Desert Nomad of Torren</p>
                {travelerIdentity}
                <h2>Carry your questions farther than your answers.</h2>
                <p>“Two paths cross beyond this ridge. I will name them, but I will not steal the choice from you.”</p>
                <p>“One road bends north through singing grass. The other turns south among standing stones. What waits upon either road must remain unknown until your feet have chosen it.”</p>
                <div className="blind-paths">
                  <button onClick={() => chooseRoute("north")}><span>Path One</span><strong>The Singing Grass</strong><small>Turn north</small></button>
                  <button onClick={() => chooseRoute("south")}><span>Path Two</span><strong>The Standing Stones</strong><small>Turn south</small></button>
                </div>
                <p className="choice-note">Neither path reveals its outcome beforehand. Your choice becomes part of this saved journey.</p>
              </div>
            </article>
          </div>
        )}

        {(encounter === "northOutcome" || encounter === "southOutcome") && (
          <div className="modal-layer">
            <article className="discovery-dialog route-outcome">
              <div className="lesson-emblem">{routeOutcome === "discovery" ? "✧" : routeOutcome === "detour" ? "≈" : "⌖"}</div>
              <p className="kicker">The chosen path answers</p>
              <h2>{routeOutcome === "discovery" ? "A Hidden Memory" : routeOutcome === "detour" ? "The Wind Changes Its Mind" : "A Certain Crossing"}</h2>
              <p>{routeOutcome === "discovery"
                ? "The uncertain northern trail reveals an old tablet beneath the grass. Its markings add a forgotten clue to the journal."
                : routeOutcome === "detour"
                  ? "The uncertain northern trail curls back upon itself. The travelers share their journey bread, rest, and learn to read the grass before finding the forward way."
                  : "The southern stones hold their line exactly as Krak promised. The route reaches the Torren boundary without delay or hidden discovery."}</p>
              <p className="chapter-complete">{routeOutcome === "detour" ? "A provision was used · a lesson was gained" : routeOutcome === "discovery" ? "New lore discovered" : "Dependable route completed"}</p>
              <button className="primary" onClick={() => setEncounter(null)}>Carry this outcome</button>
              {routeResolved && <button className="primary" onClick={() => openArea("yarHut")}>Continue toward the lighted hut <span>→</span></button>}
            </article>
          </div>
        )}

        {encounter === "yar" && (
          <div className="modal-layer">
            <article className="character-dialog">
              <div className="portrait story-portrait yar-portrait"><span>Yar</span></div>
              <div className="dialogue-copy">
                <p className="kicker">Yar · Keeper of the Hidden River Path</p>
                {travelerIdentity}
                <h2>Warm food, shelter, and one old question</h2>
                {riddleResult !== "right" ? <>
                  <p>“Eb sent you, did he? Eat first. A tired mind mistakes a warning for a wall. Then answer this, and I will show you the path to the Great Elder Oak.”</p>
                  <p className="riddle">“I am crowned with a gift the size of a thumb. From my wood, great ships and fairy doors come. My roots run deep and old. What am I?”</p>
                  <div className="answers">
                    <button onClick={() => setRiddleResult("wrong")}>A river reed</button>
                    <button onClick={() => setRiddleResult("right")}>An oak tree</button>
                    <button onClick={() => setRiddleResult("wrong")}>A desert thorn</button>
                  </div>
                  {riddleResult === "wrong" && <p className="try-again">Yar gestures toward the acorn marks carved into his table. “Look before you answer again.”</p>}
                </> : <>
                  <p>“The oak and its acorn. Correct. At first light, follow the hidden river: three bends right, two bends left, over the high hills and around the standing stone.”</p>
                  <p className="chapter-complete">Yar's guidance recorded · No later region opens until this direction is earned</p>
                  <button className="primary" onClick={() => { setRiddleResult("idle"); openArea("hiddenRiver", "yarGuidance"); }}>Leave at first light <span>→</span></button>
                </>}
              </div>
            </article>
          </div>
        )}

        {encounter === "riverBends" && (
          <div className="modal-layer">
            <article className="riddle-dialog">
              <p className="kicker">Chapter Nine · Yar's hidden river</p>
              <h2>Remember the route exactly.</h2>
              <p className="riddle">The path forks beside five river bends. Which sequence did Yar give?</p>
              <div className="answers">
                <button onClick={() => setRiddleResult("wrong")}>Two right, three left</button>
                <button onClick={() => setRiddleResult("right")}>Three right, two left</button>
                <button onClick={() => setRiddleResult("wrong")}>Follow every left bend</button>
              </div>
              {riddleResult === "wrong" && <p className="try-again">The map thread loosens. Sef returns to the words as they were spoken, not as he expected them to be.</p>}
              {riddleResult === "right" && <button className="primary" onClick={() => { setRiddleResult("idle"); openArea("highHills", "riverBends"); }}>Mark the five bends <span>→</span></button>}
            </article>
          </div>
        )}

        {encounter === "standingStone" && (
          <div className="modal-layer">
            <article className="character-dialog">
              <div className="portrait story-portrait ma-yan-portrait"><span>Ma Yan</span></div>
              <div className="dialogue-copy">
                <p className="kicker">The High Hills · The standing stone</p>
                <h2>The landmark is a guide, not a destination.</h2>
                <p>Ma Yan studies the wind-worn side of the stone. “Yar said around it—not through it, over it, or beneath it. Sometimes strength means refusing the shortest route.”</p>
                <p>Beyond the safe curve, statues of the Old Ones emerge beneath the branches of an immeasurable oak.</p>
                <button className="primary" onClick={() => openArea("oakPath", "standingStone")}>Take the patient path <span>→</span></button>
              </div>
            </article>
          </div>
        )}

        {encounter === "oakTablet" && (
          <div className="modal-layer">
            <article className="discovery-dialog">
              <div className="lesson-emblem">▱</div>
              <p className="kicker">The pathway of the Old Ones</p>
              <h2>Copy before you step.</h2>
              <p>The tablet warns that one careless step will turn the travelers into part of the past. Sef copies every cosmic marking; Remy checks the spacing; Ma Yan waits instead of rushing ahead.</p>
              <p className="riddle">Only when the final mark is recorded do the correct stones glow in a changing, dance-like sequence.</p>
              <button className="primary" onClick={() => openArea("greatOak", "oakTablet")}>Follow the copied pattern <span>→</span></button>
            </article>
          </div>
        )}

        {encounter === "cosmicWhisper" && (
          <div className="modal-layer">
            <article className="character-dialog">
              <div className="portrait story-portrait sef-portrait"><span>Sef Isles</span></div>
              <div className="dialogue-copy">
                <p className="kicker">The Great Elder Oak · Sef's trial</p>
                {!inventory.includes("oakHandle") ? <>
                  <h2>Only one who speaks the whisper may receive it.</h2>
                  <p>Sef lets structure become rhythm. His feet tremble in the language of the earth while his hands trace the breath above. The Oak answers each motion with silver-and-purple light.</p>
                  <p>“True words,” the Great Oak rumbles. “But this is only one of three. Day, Night, and Ag must yet be understood.”</p>
                  <button className="primary" onClick={() => { setInventory((current) => current.includes("oakHandle") ? current : [...current, "oakHandle"]); setChapterEight((current) => [...current, "oakHandle"]); }}>Receive the oak body of the Staff</button>
                </> : <>
                  <h2>The first physical component is carried.</h2>
                  <p>The crooked oak body hums in the satchel, incomplete but awake enough to reveal a new route beyond the trees.</p>
                  <button className="primary" onClick={() => openArea("razorBank", "oakHandle")}>Follow the revealed path <span>→</span></button>
                </>}
              </div>
            </article>
          </div>
        )}

        {encounter === "teamFailure" && (
          <div className="modal-layer">
            <article className="discovery-dialog convergence-trial">
              <div className="lesson-emblem">△</div>
              <p className="kicker">Chapter 11 · The Convergence of Three</p>
              <h2>The river allows three attempts.</h2>
              <p>The last Grave-Stone cannot be risked until the three understand what their separate strengths fail to notice. Explore each attempt in the order you choose.</p>
              <div className="convergence-attempts">
                <button className={chapterEight.includes("maYanAttempt") ? "complete" : ""} onClick={() => setChapterEight((current) => current.includes("maYanAttempt") ? current : [...current,"maYanAttempt"])}><strong>Ma Yan · Direct force</strong><span>{chapterEight.includes("maYanAttempt") ? "The wet ground steals his footing. Strength without attention cannot hold." : "Test the weight"}</span></button>
                <button className={chapterEight.includes("remyAttempt") ? "complete" : ""} onClick={() => setChapterEight((current) => current.includes("remyAttempt") ? current : [...current,"remyAttempt"])}><strong>Remy · Focused craft</strong><span>{chapterEight.includes("remyAttempt") ? "Her charge moves the stone but breaks the root holding the entire bank." : "Study the fault line"}</span></button>
                <button className={chapterEight.includes("sefAttempt") ? "complete" : ""} onClick={() => setChapterEight((current) => current.includes("sefAttempt") ? current : [...current,"sefAttempt"])}><strong>Sef · Atmospheric lift</strong><span>{chapterEight.includes("sefAttempt") ? "River mist changes the air density and breaks his isolated current." : "Listen to the pressure"}</span></button>
              </div>
              {["maYanAttempt","remyAttempt","sefAttempt"].every((attempt) => chapterEight.includes(attempt)) && <>
                <blockquote>“We measured the stone,” Remy realizes, “but not everything the stone belongs to.”</blockquote>
                <p className="chapter-complete">Chapter 11 complete · The failures have become information. Chapter 12 begins with reflection.</p>
                <button className="primary" onClick={() => openArea("razorCrossing", "teamFailure")}>Carry every lesson to the final stone <span>→</span></button>
              </>}
            </article>
          </div>
        )}

        {encounter === "threefoldPlan" && (
          <div className="modal-layer">
            <article className="riddle-dialog">
              <p className="kicker">The Three-Fold Cord</p>
              <h2>How should the final Grave-Stone move?</h2>
              <p className="riddle">One attempt remains. Match each traveler to the part only they can provide.</p>
              <div className="answers">
                <button onClick={() => setRiddleResult("wrong")}>Ma Yan lifts · Remy pushes · Sef watches</button>
                <button onClick={() => setRiddleResult("right")}>Sef cushions · Ma Yan guides · Remy controls</button>
                <button onClick={() => setRiddleResult("wrong")}>Remy blasts · Sef lifts · Ma Yan jumps</button>
              </div>
              {riddleResult === "wrong" && <p className="try-again">The stone shifts dangerously. No traveler can become unnecessary in a three-fold plan.</p>}
              {riddleResult === "right" && <>
                <p className="chapter-complete">The Grave-Stone settles across the river. Chapter Ten complete · The trio has learned convergence.</p>
                <button className="primary" onClick={() => { setRiddleResult("idle"); openArea("vesperGate", "threefoldCrossing"); }}>Cross together toward Vesper <span>→</span></button>
              </>}
            </article>
          </div>
        )}

        {encounter === "vesperLeader" && (
          <div className="modal-layer"><article className="discovery-dialog">
            <p className="kicker">Chapter Eleven · The Woven Sky</p>
            <h2>The Vesper Sky-Weaver</h2>
            <p>A fierce, graceful Vesper descends from a vortex of moving stars. Her amethyst wings refract the night into a thousand quiet paths.</p>
            <blockquote>“To hold Day, endure the truth it reveals. To hold Night, remember without becoming trapped in what has been. Neither path is whole alone.”</blockquote>
            <button className="primary" onClick={() => openArea("horizonDunes", "vesperWelcome")}>Enter the Horizon Dunes <span>→</span></button>
          </article></div>
        )}

        {encounter === "dayTrial" && (
          <div className="modal-layer"><article className="riddle-dialog">
            <p className="kicker">Remy · The Crystal of Day</p><h2>What lets a pathfinder face a blinding possibility?</h2>
            <p>The white quartz shows every doubt Remy has hidden behind her eagerness.</p>
            <div className="answers">
              <button onClick={() => setRiddleResult("wrong")}>Pretend no doubt exists</button>
              <button onClick={() => setRiddleResult("right")}>Name the doubt, then choose the next careful step</button>
            </div>
            {riddleResult === "wrong" && <p className="try-again">Courage cannot learn from a feeling it refuses to see.</p>}
            {riddleResult === "right" && <button className="primary" onClick={() => { setInventory(c=>c.includes("dayCrystal")?c:[...c,"dayCrystal"]); setChapterEight(c=>c.includes("dayCrystal")?c:[...c,"dayCrystal"]); setRiddleResult("idle"); setEncounter(null); }}>Receive the Quartz of Day</button>}
          </article></div>
        )}

        {encounter === "nightTrial" && (
          <div className="modal-layer"><article className="riddle-dialog">
            <p className="kicker">Sef · The Crystal of Night</p><h2>How can memory guide without deciding the future?</h2>
            <p>All sound disappears. In the silence, Sef hears every old lesson at once.</p>
            <div className="answers">
              <button onClick={() => setRiddleResult("right")}>Study what happened, then leave room for a new choice</button>
              <button onClick={() => setRiddleResult("wrong")}>Repeat the past exactly because it is known</button>
            </div>
            {riddleResult === "wrong" && <p className="try-again">A record is a lantern, not a chain.</p>}
            {riddleResult === "right" && <button className="primary" onClick={() => { setInventory(c=>c.includes("nightCrystal")?c:[...c,"nightCrystal"]); setChapterEight(c=>c.includes("nightCrystal")?c:[...c,"nightCrystal"]); setRiddleResult("idle"); setEncounter(null); }}>Receive the Amethyst of Night</button>}
          </article></div>
        )}

        {encounter === "crystalJoining" && chapterEight.includes("dayCrystal") && chapterEight.includes("nightCrystal") && (
          <div className="modal-layer"><article className="discovery-dialog">
            <p className="kicker">Two truths · One unfinished relic</p><h2>Ma Yan anchors Day beside Night</h2>
            <p>The crystals settle into the first-oak crown, but remain pale. Light and memory have found their places; they still need the element that binds without erasing either one.</p>
            <button className="primary" onClick={() => openArea("pondoraBend", "crystalsJoined")}>Follow the waters to Pondora <span>→</span></button>
          </article></div>
        )}

        {encounter === "elara" && (
          <div className="modal-layer"><article className="discovery-dialog">
            <p className="kicker">Chapter Twelve · The River’s Bend</p><h2>Elara of Pondora</h2>
            <p>Elara rises with the river itself, her jade-and-jasper wings reflecting every living green along the bank.</p>
            <blockquote>“The river does not surrender its treasure to one gift alone. Knowledge must calm it, light must reveal it, and protection must carry the weight.”</blockquote>
            <button className="primary" onClick={() => { setChapterEight(c=>c.includes("metElara")?c:[...c,"metElara"]); setEncounter(null); }}>Accept Pondora’s trial</button>
          </article></div>
        )}

        {encounter === "pondoraHarmony" && (
          <div className="modal-layer"><article className="riddle-dialog">
            <p className="kicker">The balance of the river</p><h2>Place each gift where the river needs it.</h2>
            <div className="answers">
              <button onClick={() => setRiddleResult("wrong")}>Remy calms · Ma Yan illuminates · Sef reaches</button>
              <button onClick={() => setRiddleResult("right")}>Sef calms · Remy illuminates · Ma Yan lowers the Staff</button>
            </div>
            {riddleResult === "wrong" && <p className="try-again">The river churns. Strengths matter most when they are understood clearly.</p>}
            {riddleResult === "right" && <button className="primary" onClick={() => { setChapterEight(c=>c.includes("pondoraHarmony")?c:[...c,"pondoraHarmony"]); setRiddleResult("idle"); setEncounter(null); }}>Reveal the stones beneath the current</button>}
          </article></div>
        )}

        {encounter === "agReveal" && (
          <div className="modal-layer"><article className="discovery-dialog ag-discovery">
            <img src="/relics/ag-stone-discovery-v1.png" alt="The luminous stone marked Ag" className="ag-stone-art" />
            <div className="ag-stone">Ag</div><p className="kicker">A question becomes knowledge</p><h2>Ag is the ancient name for silver.</h2>
            <p>Every pale stone carried since the beginning was part of this lesson. Silver does not overpower Day or Night—it binds both crystals to the living oak while allowing each to remain itself.</p>
            <p className="system-note">The river’s deep vein completes the needed measure: {Math.max(0, AG_GOAL-agCount)} stones join those already found.</p>
            <button className="primary" onClick={() => { setAgCount(AG_GOAL); setInventory(c=>c.includes("staffComplete")?c:[...c.filter(x=>!["oakHandle","dayCrystal","nightCrystal"].includes(x)),"staffComplete"]); setRelicPieces(c=>c.includes("staff-of-dreams")?c:[...c,"staff-of-dreams"]); openArea("mosslightShelter","staffBound"); }}>Carry the completed Staff home <span>→</span></button>
          </article></div>
        )}

        {encounter === "talla" && (
          <div className="modal-layer"><article className="discovery-dialog">
            <p className="kicker">Chapter 16 · The Shelter of Three</p><h2>Talla of the Mosslight families</h2>
            <p>The Staff’s great purpose could make a small request seem like a delay. Talla asks the three to recover lantern seeds lost among false lights and echoing bells.</p>
            <blockquote>“A great task should never make a traveler too important to hear the hope of one small village.”</blockquote>
            <button className="primary" onClick={() => { setChapterEight(c=>c.includes("metTalla")?c:[...c,"metTalla"]); setEncounter(null); }}>Make room for the village’s need</button>
          </article></div>
        )}

        {encounter === "lanternSeeds" && (
          <div className="modal-layer"><article className="riddle-dialog">
            <p className="kicker">Three lights hidden among echoes</p><h2>How will the travelers identify the true lantern seeds?</h2>
            <div className="answers">
              <button onClick={() => setRiddleResult("wrong")}>Follow the brightest reflection and separate to search faster</button>
              <button onClick={() => setRiddleResult("right")}>Dim the Day Stone, listen for three-note chords, and connect their waists with one guiding rope</button>
              <button onClick={() => setRiddleResult("wrong")}>Tie themselves to the trees and wait for daylight</button>
            </div>
            {riddleResult === "wrong" && <p className="try-again">The false lights copy brightness and single notes. The answer must preserve their shared shadows and connection.</p>}
            {riddleResult === "right" && <>
              <p className="chapter-complete">The wing-lamps glow again. The three no longer feel like companions assigned to one task; they have learned to choose one another as family.</p>
              <button className="primary" onClick={() => { setRiddleResult("idle"); openArea("greatReturn","shelterComplete"); }}>Continue toward the central mountains <span>→</span></button>
            </>}
          </article></div>
        )}

        {encounter === "staffAwakening" && (
          <div className="modal-layer"><article className="discovery-dialog">
            <img src="/relics/staff-of-dreams-complete-v1.png" alt="The completed Staff of Dreams" className="character-portrait" />
            <p className="kicker">The return to the Great Circle</p><h2>The three offer one intentional breath.</h2>
            <p>The Staff awakens beneath the dim Crystal Tree. It does not declare one fixed destiny. Instead, it reveals luminous paths that could be walked, shaped by wisdom and choice.</p>
            <button className="primary" onClick={() => { setChapterEight(c=>c.includes("staffAwakened")?c:[...c,"staffAwakened"]); setEncounter(null); }}>Look through the awakened Staff</button>
          </article></div>
        )}

        {encounter === "oldOnesVision" && (
          <div className="modal-layer"><article className="discovery-dialog">
            <p className="kicker">Chapter 17 · The Vision Quest</p><h2>The Staff reveals possibility, not command.</h2>
            <p>The Night Stone shows mistakes without accusation. The Day Stone then reveals two futures: quick light kept inside a sealed chamber, or slower light shared openly across every realm.</p>
            <blockquote>“We choose the path that teaches all—even if it takes longer.”</blockquote>
            <p>Beyond that choice, the Old Ones show only unnamed fragments: three luminous strands, a turning circle, heat entering water, and a seed opening inside stone. They instruct the travelers not to name what they do not yet understand.</p>
            <button className="primary" onClick={() => { setChapterEight(c=>c.includes("oldOnesVision")?c:[...c,"oldOnesVision"]); setEncounter(null); }}>Let the vision turn</button>
          </article></div>
        )}

        {encounter === "eldersReflection" && (
          <div className="modal-layer"><article className="discovery-dialog">
            <p className="kicker">Chapter 18 · What the Elders Saw</p><h2>Three beginnings became three forms of wisdom.</h2>
            <p><strong>Eb Need to Ma Yan:</strong> strength no longer asks whether it can stand alone, but how everyone can remain standing.</p>
            <p><strong>Lemmy to Remy:</strong> curiosity did not shrink when it learned to pause; it became kind enough to bring others along.</p>
            <p><strong>Nimy to Sef:</strong> knowledge stopped being a wall around what he knew and became a bridge others could cross.</p>
            <blockquote>“You returned as three who know how to become one without surrendering who they are.”</blockquote>
            <button className="primary" onClick={() => { setChapterEight(c=>c.includes("eldersReflected")?c:[...c,"eldersReflected"]); setEncounter(null); }}>Place the Staff where all may learn</button>
          </article></div>
        )}

        {encounter === "epilogueLoom" && (
          <div className="modal-layer"><article className="discovery-dialog">
            <p className="kicker">Book I Epilogue · The Next Thread</p><h2>Nimy finds the name only after the quest is complete.</h2>
            <p>The Staff is placed openly within the Great Circle. Guides, craftspeople, children, and keepers may add what they know. Later, Nimy finds the three-thread symbol inside an ancient binding. Only then do the Elders read its name aloud:</p>
            <blockquote>“The Loom of Elements.”</blockquote>
            <p className="system-note">Book II remains sealed until The Loom of Elements is finished and added to the living story.</p>
            {!chapterEight.includes("bookOneComplete") && <button className="primary" onClick={() => { setChapterEight(c=>[...c,"bookOneComplete"]); setEncounter(null); }}>Complete Book I</button>}
            {chapterEight.includes("bookOneComplete") && <button className="primary" onClick={() => setEncounter(null)}>Return to Sylvan</button>}
          </article></div>
        )}

        {(encounter === "agLore" || encounter === "agQuestion") && (
          <div className="modal-layer">
            <article className="discovery-dialog ag-discovery">
              <img src="/relics/ag-stone-discovery-v1.png" alt="A mysterious luminous stone marked Ag" className="ag-stone-art" />
              <div className="ag-stone">Ag</div>
              <p className="kicker">{encounter === "agLore" ? "An ancient mineral mark" : "The question deepens"}</p>
              <h2>{encounter === "agLore" ? "The First Stone of Ag" : "Why Do the Stones Answer One Another?"}</h2>
              <p>{encounter === "agLore"
                ? "The mark Ag appears in the earliest lore beside rivers, mountain veins, and roots of old trees. What is it? What was it placed here to do? For now, the stone offers only its name."
                : "Twelve stones now share the same pale gleam and quiet resonance. Why do they appear beside water, mountain veins, and ancient roots? The pattern matters, but its meaning is not yet ready to reveal itself."}</p>
              <div className="ag-progress"><span style={{width:`${Math.min(100,(agCount/AG_GOAL)*100)}%`}} /><b>{agCount} / {AG_GOAL} Ag stones</b></div>
              <button className="primary" onClick={() => setEncounter(null)}>Place it in the satchel</button>
            </article>
          </div>
        )}

        {encounter === "randomFind" && (
          <div className="modal-layer">
            <article className="discovery-dialog">
              <div className="lesson-emblem">{itemCatalog[lastFind].icon}</div>
              <p className={`kicker rarity-${(itemCatalog[lastFind].rarity ?? "common").toLowerCase()}`}>{itemCatalog[lastFind].rarity ?? "Common"} wandering find</p>
              <h2>{itemCatalog[lastFind].name}</h2>
              <p>{(findCounts[lastFind] ?? 0) >= 3 && itemCatalog[lastFind].laterUse ? itemCatalog[lastFind].laterUse : itemCatalog[lastFind].description}</p>
              {(lastFind === "flint" || lastFind === "plantFiber") && (findCounts[lastFind] ?? 0) < 3 && <p className="system-note">Question recorded: What is this, and what might it become useful for?</p>}
              {(lastFind === "flint" || lastFind === "plantFiber") && (findCounts[lastFind] ?? 0) >= 3 && <p className="system-note">Repeated discoveries have turned an unanswered question into practical knowledge.</p>}
              <button className="primary" onClick={() => setEncounter(null)}>Keep it for the journey</button>
            </article>
          </div>
        )}

        {encounter === "relicPiece" && (
          <div className="modal-layer">
            <article className="discovery-dialog relic-memory">
              <div className="lesson-emblem">✧</div>
              <p className="kicker">One relic memory in every region</p>
              <h2>A Fragment of the Staff's Story</h2>
              <p>This memory does not assemble the Staff by itself. It preserves one part of the knowledge needed to recognize, recover, and reunite the relic when the three are ready.</p>
              <p className="chapter-complete">{relicPieces.length} regional relic memories recovered</p>
              <button className="primary" onClick={() => setEncounter(null)}>Record the fragment</button>
            </article>
          </div>
        )}

        {areaTransition && (
          <div className="area-transition">
            <div>
              <p className="kicker">A new region opens</p>
              <h2>{pendingArea ? areaNames[pendingArea] : "The Path Ahead"}</h2>
              <p>{pendingArea === "storm" ? "At first light, an unnatural gale breaks across the lowlands. The three must learn to travel as one."
                : pendingArea === "shallows" ? "Beyond the wind, black water churns in conflicting currents. A safe rhythm is hidden inside the noise."
                : pendingArea === "finder" ? "The river is behind them. Constellations and moonlit reflections now point toward the Great Dunes."
                : pendingArea === "bridge" ? "The Finder's Stone leads to a canyon, an unfinished obsidian bridge, and a ring of blue fire."
                : pendingArea === "torrenMeadow" ? "The bridge locks into place. Beyond it, the sand gathers into the shape of a waiting traveler."
                : pendingArea === "yarHut" ? "The chosen paths meet again beside a hidden river. Smoke and warm lamplight rise from Yar's root-and-stone hut."
                : pendingArea === "hiddenRiver" ? "Yar's directions become the only safe route. The river folds through five nearly identical bends."
                : pendingArea === "highHills" ? "Beyond the fifth bend, the land rises. One ancient standing stone marks the patient way forward."
                : pendingArea === "oakPath" ? "Statues of the Old Ones guard a pathway whose stones remember every careless step."
                : pendingArea === "greatOak" ? "Silver-and-purple leaves fill the sky. The Great Elder Oak has heard the three approaching."
                : pendingArea === "razorBank" ? "The oak component reveals a route to a river of raw kinetic force and three immovable Grave-Stones."
                : pendingArea === "razorCrossing" ? "Separate effort has failed. The final attempt must weave protector, scholar, and pathfinder into one system."
                : "The choice is made. The landscape turns, and the journey remembers the direction chosen."}</p>
              <p className="region-scale">A region twelve times larger than the first clearing</p>
              <button className="primary" onClick={enterPendingArea}>Step onto the new path <span>→</span></button>
            </div>
          </div>
        )}

        {journalOpen && (
          <div className="modal-layer">
            <article className="journal">
              <button className="close" onClick={() => setJournalOpen(false)} aria-label="Close journal">×</button>
              <p className="kicker">Remy's Journey Journal</p>
              <h2>Teachings of the Great Meeting Place</h2>
              {(["roots", "water", "fire"] as const).map((id) => (
                <section key={id} className={found.includes(id) ? "" : "locked"}>
                  <span>{id === "roots" ? "I" : id === "water" ? "II" : "III"}</span>
                  <div><strong>{found.includes(id) ? lessons[id].title : "An unheard teaching"}</strong><p>{found.includes(id) ? lessons[id].journal : "Explore the circle to reveal this memory."}</p></div>
                </section>
              ))}
              <div className="visual-archive">
                <p className="kicker">The Visual Archive</p>
                <h3>Faces and wonders recorded in lore</h3>
                <div className="archive-grid">
                  <article style={{backgroundImage:'url("/elders/eb-need-dialogue-v1.png")'}}><span>Elder</span><strong>Eb Need</strong></article>
                  <article style={{backgroundImage:'url("/elders/nimy-dialogue-v1.png")'}}><span>Elder</span><strong>Nimy</strong></article>
                  <article className={found.includes("roots") ? "" : "unrevealed"} style={found.includes("roots") ? {backgroundImage:'url("/creatures/moon-stag-v1.png")'} : undefined}><span>{found.includes("roots") ? "Creature of Lore" : "Unheard Path"}</span><strong>{found.includes("roots") ? "The Moon Stag" : "A presence in the forest"}</strong></article>
                  <article className="unrevealed"><span>First Relic</span><strong>{inventory.includes("oakHandle") ? "The Staff awaits its crystals" : "Its complete form is still hidden"}</strong></article>
                </div>
                <p className="archive-note">The completed Staff of Dreams remains concealed until the journey earns every piece.</p>
              </div>
              <footer>Progress is saved automatically on this device.</footer>
            </article>
          </div>
        )}

        {profileOpen && traveler && (
          <div className="modal-layer">
            <article className="journal traveler-profile">
              <button className="close" onClick={() => setProfileOpen(false)} aria-label="Close traveler profile">×</button>
              <p className="kicker">{traveler.designation}</p>
              <h2>{traveler.fantasyName || "Unnamed Cosmic Traveler"}</h2>
              <p>Your Character Seed keeps this traveler visually and emotionally consistent across the game and future Sylvan artwork.</p>
              <div className="codex-seal"><span>Visual fingerprint</span><strong>{traveler.visualFingerprint || characterFingerprint(traveler)}</strong><small>A reserved combination of identity, silhouette, wings, palette, values, and story details.</small></div>
              <div className="codex-record">
                <section><span>Appearance</span><p>{traveler.physicalDescription || "Not yet described."}</p></section>
                <section><span>Character nature</span><p>{traveler.characterNature || "Still emerging through the journey."}</p></section>
                <section><span>Natural role</span><p>{traveler.naturalRole || "Not yet known."}</p></section>
                <section><span>What matters most</span><p>{traveler.mattersMost || "Not yet recorded."}</p></section>
                <section className="story-record"><span>Story consideration</span><p>{traveler.futureStories ? "This fictional character may be considered for future Sylvan stories." : "Private to this saved journey."}</p></section>
              </div>
              <div className={`portrait-forge ${officialTravelerPortrait(traveler.fantasyName) ? "portrait-ready" : ""}`}>
                {officialTravelerPortrait(traveler.fantasyName) && <img src={officialTravelerPortrait(traveler.fantasyName)} alt={`${traveler.fantasyName} official Sylvan portrait`} />}
                <div>
                  <p className="kicker">Automatic Portrait Forge</p>
                  <h3>{officialTravelerPortrait(traveler.fantasyName) ? "Official portrait preserved" : traveler.futureStories ? "Portrait seed ready" : "Portrait creation paused"}</h3>
                  <p>{officialTravelerPortrait(traveler.fantasyName)
                    ? `${traveler.fantasyName}'s portrait is linked to this unique visual fingerprint and will remain consistent in future scenes.`
                    : traveler.futureStories
                      ? "A privacy-safe portrait request has been prepared from this fictional description and visual fingerprint. No real name, messages, or personal identity are included."
                      : "Opt in whenever you want the game to prepare this fictional character for a future official portrait."}</p>
                </div>
              </div>
              <div className={`story-permission ${traveler.futureStories ? "opted-in" : "opted-out"}`}>
                <p className="kicker">Future Book Permission</p>
                <h3>{traveler.futureStories ? "Your character is opted in" : "Your character is opted out"}</h3>
                <p>Only your fictional character portrait and the description in this Character Codex may be recorded and considered for a future Sands of Sylvan chapter or book. Your real name, personal identity, messages, and private information are not included.</p>
                <p className="permission-note">You can change this choice at any time. Opting in does not guarantee that the character will appear in a book. Until anonymous story submission is activated, this setting remains only on this device.</p>
                <div className="permission-actions">
                  <button className={traveler.futureStories ? "selected" : ""} onClick={() => setStoryParticipation(true)}>Opt in</button>
                  <button className={!traveler.futureStories ? "selected" : ""} onClick={() => setStoryParticipation(false)}>Opt out</button>
                </div>
              </div>
              <details className="portrait-brief"><summary>Portrait continuity brief</summary><p>{traveler.portraitBrief || buildPortraitBrief(traveler)}</p></details>
              <div className="quality-grid">{Object.entries(qualityScores).length ? Object.entries(qualityScores).sort((a,b)=>b[1]-a[1]).map(([quality,score])=><span key={quality}><b>{quality}</b><small>{score} decisions</small></span>) : <p>Qualities will emerge through your decisions.</p>}</div>
              <button className="primary" onClick={() => { setProfileOpen(false); openTravelerCreator(); }}>Edit Character Seed</button>
            </article>
          </div>
        )}

        {satchelOpen && (
          <div className="modal-layer">
            <article className="satchel-panel">
              <button className="close" onClick={() => setSatchelOpen(false)} aria-label="Close satchel">×</button>
              <div className="satchel-heading"><span>◒</span><div><p className="kicker">Traveler's inventory</p><h2>Remy's Side Satchel</h2></div></div>
              <div className="inventory-grid">
                <section className="inventory-item ag-stack"><i>Ag</i><div><span>Unidentified ancient stones · stacked</span><strong>Stones of Ag × {agCount}</strong><p>The stones share a pale gleam and a quiet resonance. Their later name and true purpose remain unknown.</p></div></section>
                <section className="inventory-item relic-stack"><i>✧</i><div><span>Relic memories</span><strong>Staff fragments × {relicPieces.length}</strong><p>Each explored region holds one piece of the knowledge surrounding the Staff of Dreams.</p></div></section>
                {Object.entries(findCounts).map(([id,count]) => {
                  const item = itemCatalog[id];
                  return <section key={id} className={`inventory-item ${item.kind}`}><i>{item.icon}</i><div><span>{item.rarity ?? "Common"} find · stacked</span><strong>{item.name} × {count}</strong><p>{count >= 3 && item.laterUse ? item.laterUse : item.description}</p></div></section>;
                })}
                {inventory.filter((id) => id !== "satchel").length ? inventory.filter((id) => id !== "satchel").map((id) => {
                  const item = itemCatalog[id];
                  return <section key={id} className={`inventory-item ${item.kind}`}><i>{item.icon}</i><div><span>{item.kind}</span><strong>{item.name}</strong><p>{item.description}</p></div></section>;
                }) : agCount === 0 && !Object.keys(findCounts).length ? <div className="empty-satchel"><span>✧</span><p>The satchel is ready for the first discovery.</p></div> : null}
              </div>
              <footer>Quest keepsakes remain with you. Trade items are exchanged only when you choose.</footer>
            </article>
          </div>
        )}
      </div>
    </main>
  );
}
