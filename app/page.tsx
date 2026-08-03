"use client";

import { useEffect, useMemo, useState } from "react";
import { ThreeWorld } from "./ThreeWorld";

type Scene = "title" | "creation" | "world";
type Area = "meeting" | "eastRoad" | "northMeadow" | "southStones";
type Encounter = "lemme" | "satchel" | "trinket" | "trader" | "roots" | "water" | "fire" | "gate" | "waystone" | "restGrove" | "duneOutlook" | "krak" | "northOutcome" | "southOutcome" | "agLore" | "silverLore" | "randomFind" | "relicPiece" | null;

type InventoryItem = {
  id: string;
  name: string;
  kind: "keepsake" | "provision" | "map" | "quest";
  icon: string;
  description: string;
};

const itemCatalog: Record<string, InventoryItem> = {
  satchel: { id: "satchel", name: "Traveler's Satchel", kind: "quest", icon: "◒", description: "A sturdy side satchel with room for discoveries and provisions." },
  riverBead: { id: "riverBead", name: "Polished River Bead", kind: "keepsake", icon: "●", description: "A blue-green bead shaped smooth by the waters of Sylvan. Useful for friendly trade." },
  journeyBread: { id: "journeyBread", name: "Journey Bread", kind: "provision", icon: "◇", description: "A wrapped portion of festival bread. Restores strength during a long journey." },
  shelterRibbon: { id: "shelterRibbon", name: "Shelter Ribbon", kind: "provision", icon: "⌁", description: "A woven token recognized by friendly village shelters." },
  eastRoadMap: { id: "eastRoadMap", name: "Map to the Sand Hills", kind: "map", icon: "▱", description: "A hand-marked route from the Great Meeting Place toward the first desert path." },
  windSeed: { id: "windSeed", name: "Whistling Seed", kind: "keepsake", icon: "❧", description: "A hollow seed that sings in moving air. Some guides trade for these." },
  riverGlass: { id: "riverGlass", name: "River Glass", kind: "keepsake", icon: "◆", description: "Water-smoothed glass useful for lantern lenses and friendly exchanges." },
  healingMoss: { id: "healingMoss", name: "Comfort Moss", kind: "provision", icon: "♧", description: "Soft living moss used to cushion a resting place." },
  mapThread: { id: "mapThread", name: "Mapmaker's Thread", kind: "keepsake", icon: "⌁", description: "A strong colored thread used to mark routes across parchment maps." },
};

const AG_GOAL = 100;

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

export default function Home() {
  const [scene, setScene] = useState<Scene>("title");
  const [area, setArea] = useState<Area>("meeting");
  const [areaTransition, setAreaTransition] = useState(false);
  const [intro, setIntro] = useState(0);
  const [metLemme, setMetLemme] = useState(false);
  const [found, setFound] = useState<string[]>([]);
  const [inventory, setInventory] = useState<string[]>([]);
  const [traded, setTraded] = useState(false);
  const [encounter, setEncounter] = useState<Encounter>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [satchelOpen, setSatchelOpen] = useState(false);
  const [sound, setSound] = useState(true);
  const [riddleResult, setRiddleResult] = useState<"idle" | "wrong" | "right">("idle");
  const [eastFound, setEastFound] = useState<string[]>([]);
  const [routeChoice, setRouteChoice] = useState<"north" | "south" | null>(null);
  const [routeOutcome, setRouteOutcome] = useState<"discovery" | "detour" | "steady" | null>(null);
  const [routeResolved, setRouteResolved] = useState(false);
  const [agCount, setAgCount] = useState(0);
  const [collectedFinds, setCollectedFinds] = useState<string[]>([]);
  const [findCounts, setFindCounts] = useState<Record<string, number>>({});
  const [relicPieces, setRelicPieces] = useState<string[]>([]);
  const [lastFind, setLastFind] = useState<string>("windSeed");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("sylvan-save-v1");
    if (raw) {
      try {
        const save = JSON.parse(raw) as { metLemme?: boolean; found?: string[]; inventory?: string[]; traded?: boolean; area?: Area; eastFound?: string[]; routeChoice?: "north" | "south" | null; routeOutcome?: "discovery" | "detour" | "steady" | null; routeResolved?: boolean; agCount?: number; collectedFinds?: string[]; findCounts?: Record<string, number>; relicPieces?: string[] };
        setMetLemme(Boolean(save.metLemme));
        setFound(save.found ?? []);
        setInventory(save.inventory ?? []);
        setTraded(Boolean(save.traded));
        setArea(save.area ?? "meeting");
        setEastFound(save.eastFound ?? []);
        setRouteChoice(save.routeChoice ?? null);
        setRouteOutcome(save.routeOutcome ?? null);
        setRouteResolved(Boolean(save.routeResolved));
        setAgCount(save.agCount ?? 0);
        setCollectedFinds(save.collectedFinds ?? []);
        setFindCounts(save.findCounts ?? {});
        setRelicPieces(save.relicPieces ?? []);
      } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("sylvan-save-v1", JSON.stringify({ metLemme, found, inventory, traded, area, eastFound, routeChoice, routeOutcome, routeResolved, agCount, collectedFinds, findCounts, relicPieces }));
  }, [agCount, area, collectedFinds, eastFound, findCounts, loaded, metLemme, found, inventory, relicPieces, traded, routeChoice, routeOutcome, routeResolved]);

  const complete = found.length === 3;
  const objective = useMemo(() => {
    if (area === "northMeadow") return routeResolved ? "The northern route is recorded. Continue toward Torren." : "Follow the singing grass and discover where the uncertain path leads.";
    if (area === "southStones") return routeResolved ? "The southern route is recorded. Continue toward Torren." : "Follow the standing stones across the dependable ridge.";
    if (area === "eastRoad") {
      if (!eastFound.includes("waystone")) return "Use the map to find the first ancient waystone.";
      if (!eastFound.includes("restGrove")) return "Follow the river bend to the sheltered grove.";
      if (!eastFound.includes("duneOutlook")) return "Climb to the overlook where the Sand Hills begin.";
      return "A desert traveler waits at the overlook.";
    }
    if (!metLemme) return "Find Elder Lemme beneath the Crystal Tree.";
    if (!inventory.includes("satchel")) return "Follow the golden guide to the travel satchel.";
    if (!inventory.includes("riverBead")) return "Find a small trinket suitable for friendly trade.";
    if (!traded) return "Bring the river bead to the festival supply table.";
    if (!complete) return `Gather the farewell teachings · ${found.length}/3`;
    return "Return to the eastern gate and answer Lemme's riddle.";
  }, [area, complete, eastFound, found.length, inventory, metLemme, routeResolved, traded]);

  const objectiveId = useMemo(() => {
    if (area === "northMeadow") return "northOutcome";
    if (area === "southStones") return "southOutcome";
    if (area === "eastRoad") {
      if (!eastFound.includes("waystone")) return "waystone";
      if (!eastFound.includes("restGrove")) return "restGrove";
      if (!eastFound.includes("duneOutlook")) return "duneOutlook";
      return "krak";
    }
    if (!metLemme) return "lemme";
    if (!inventory.includes("satchel")) return "satchel";
    if (!inventory.includes("riverBead")) return "trinket";
    if (!traded) return "trader";
    if (!complete) return (["roots", "water", "fire"] as const).find((id) => !found.includes(id)) ?? "gate";
    return "gate";
  }, [area, complete, eastFound, found, inventory, metLemme, traded]);

  const interact = (id: string) => {
    if (id.startsWith("ag-") && !collectedFinds.includes(id)) {
      const next = agCount + 1;
      setCollectedFinds((current) => [...current, id]);
      setAgCount(next);
      if (agCount === 0) setEncounter("agLore");
      else if (next === 12) setEncounter("silverLore");
      return;
    }
    if (id.startsWith("find-") && !collectedFinds.includes(id)) {
      const types = ["windSeed", "riverGlass", "healingMoss", "mapThread"];
      const index = Number(id.split("-").at(-1) ?? 0);
      const type = types[index % types.length];
      setCollectedFinds((current) => [...current, id]);
      setFindCounts((current) => ({ ...current, [type]: (current[type] ?? 0) + 1 }));
      setLastFind(type);
      setEncounter("randomFind");
      return;
    }
    if (id.startsWith("relic-") && !collectedFinds.includes(id)) {
      const region = id.replace("relic-", "");
      setCollectedFinds((current) => [...current, id]);
      setRelicPieces((current) => current.includes(region) ? current : [...current, region]);
      setEncounter("relicPiece");
      return;
    }
    if (id === "lemme") setEncounter("lemme");
    else if (id === "gate") setEncounter("gate");
    else if ((id === "waystone" || id === "restGrove" || id === "duneOutlook") && area === "eastRoad" && !eastFound.includes(id)) {
      setEastFound((current) => [...current, id]);
      setEncounter(id);
    } else if (id === "krak" && area === "eastRoad" && eastFound.includes("duneOutlook")) {
      setEncounter("krak");
    } else if ((id === "northOutcome" || id === "southOutcome") && !routeResolved) {
      if (routeOutcome === "detour") setInventory((current) => current.filter((item) => item !== "journeyBread"));
      setRouteResolved(true);
      setEncounter(id);
    }
    else if (id === "satchel" && metLemme && !inventory.includes("satchel")) {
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

  const trade = () => {
    setInventory((current) => current.filter((id) => id !== "riverBead").concat(["journeyBread", "shelterRibbon", "eastRoadMap"]));
    setTraded(true);
  };

  const answer = (choice: string) => {
    const right = choice === "memory";
    setRiddleResult(right ? "right" : "wrong");
  };

  const travelEast = () => {
    setEncounter(null);
    setAreaTransition(true);
  };

  const enterEastRoad = () => {
    setArea("eastRoad");
    setAreaTransition(false);
  };

  const chooseRoute = (choice: "north" | "south") => {
    setRouteChoice(choice);
    setRouteOutcome(choice === "north" ? (Math.random() < .55 ? "discovery" : "detour") : "steady");
    setEncounter(null);
    setAreaTransition(true);
  };

  const enterChosenRoute = () => {
    setArea(routeChoice === "north" ? "northMeadow" : "southStones");
    setAreaTransition(false);
  };

  return (
    <main className="game-shell">
      <div className="storybook">
        <section className="game-viewport" aria-label="The Great Meeting Place">
          {scene === "world" && (
            <ThreeWorld
              found={found}
              area={area}
              eastFound={eastFound}
              collectedFinds={collectedFinds}
              metLemme={metLemme}
              hasSatchel={inventory.includes("satchel")}
              hasTrinket={inventory.includes("riverBead")}
              traded={traded}
              questComplete={complete}
              objectiveId={objectiveId}
              onInteract={interact}
            />
          )}
          {scene === "world" && (
            <>
              <header className="hud">
                <div className="avatar-seal">R</div>
                <div><span>Book I · {area === "meeting" ? "Chapter Seven" : "The Desert Paths"}</span><strong>{area === "meeting" ? "The Great Meeting Place" : area === "eastRoad" ? "The Whispering East Road" : area === "northMeadow" ? "The Singing Grass Route" : "The Standing Stone Route"}</strong></div>
              </header>
              <nav className="hud-actions" aria-label="Game menu">
                <button onClick={() => setSatchelOpen(true)} disabled={!inventory.includes("satchel")}>Satchel <b>Ag {agCount}</b></button>
                <button onClick={() => setJournalOpen(true)}>Journal <b>{found.length}/3</b></button>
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
              <h1>Sands <small>of</small> Sylvan</h1>
              <p className="subtitle">The Staff of Dreams</p>
              <p className="prologue">Before the first path could be walked, the cosmos had to breathe a world into being.</p>
              <button className="primary" onClick={() => { setIntro(0); setScene("creation"); }}>Begin the Journey <span>→</span></button>
              {(metLemme || found.length > 0) && <button className="continue" onClick={() => setScene("world")}>Continue saved journey</button>}
              <p className="gentle-note">No combat · Explore, learn, listen, remember</p>
            </div>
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
                : <button className="primary" onClick={() => setScene("world")}>Enter Sylvan <span>→</span></button>}
            </article>
            <button className="skip" onClick={() => setScene("world")}>Skip introduction</button>
          </section>
        )}

        {encounter === "lemme" && (
          <div className="modal-layer">
            <article className="character-dialog">
              <div className="portrait lemme-portrait" />
              <div className="dialogue-copy">
                <p className="kicker">Elder Lemme · The Great Mother</p>
                <h2>The path must also teach you.</h2>
                {!metLemme ? (
                  <>
                    <p>“The Staff of Dreams is still a mystery, dear one. Before the three depart, gather the teachings their families have placed around this circle.”</p>
                    <p>“Do not search for power. Listen for what each traveler must learn to carry.”</p>
                    <button className="primary" onClick={() => { setMetLemme(true); setEncounter(null); }}>I will listen <span>→</span></button>
                  </>
                ) : (
                  <>
                    <p>“Roots, water, and fire each remember differently. When all three are understood, the eastern path will hear you.”</p>
                    <button className="primary" onClick={() => setEncounter(null)}>Return to the circle</button>
                  </>
                )}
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

        {(encounter === "waystone" || encounter === "restGrove" || encounter === "duneOutlook") && (
          <div className="modal-layer">
            <article className="discovery-dialog region-discovery">
              <div className="lesson-emblem">{encounter === "waystone" ? "⌖" : encounter === "restGrove" ? "♧" : "△"}</div>
              <p className="kicker">The Whispering East Road</p>
              <h2>{encounter === "waystone" ? "The First Waystone" : encounter === "restGrove" ? "A Place to Rest" : "The Sand Hills Revealed"}</h2>
              <p>{encounter === "waystone"
                ? "The marks on the stone match the map in the satchel. The old road bends toward the singing river."
                : encounter === "restGrove"
                  ? "A shelter ribbon hangs from a low branch. Friendly travelers may rest here without spending their provisions."
                  : "Beyond the ridge, the land changes into a vast amber sea. The first desert paths wait beneath the moving sand."}</p>
              <button className="primary" onClick={() => setEncounter(null)}>Continue exploring</button>
            </article>
          </div>
        )}

        {encounter === "krak" && (
          <div className="modal-layer">
            <article className="character-dialog krak-dialog">
              <div className="portrait krak-portrait" />
              <div className="dialogue-copy">
                <p className="kicker">Krak · Desert Nomad of Torren</p>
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
            </article>
          </div>
        )}

        {(encounter === "agLore" || encounter === "silverLore") && (
          <div className="modal-layer">
            <article className="discovery-dialog ag-discovery">
              <div className="ag-stone">Ag</div>
              <p className="kicker">{encounter === "agLore" ? "An ancient mineral mark" : "The younger name revealed"}</p>
              <h2>{encounter === "agLore" ? "The First Stone of Ag" : "Ag Is Silver"}</h2>
              <p>{encounter === "agLore"
                ? "The mark Ag appears in the earliest lore beside rivers, mountain veins, and roots of old trees. The keepers taught only that what joins two truths must be strong without silencing either one."
                : "Sef recognizes the pale gleam from later records: younger generations call Ag silver. Its strength does not rule Day or Night—it binds both safely to the oak."}</p>
              <div className="ag-progress"><span style={{width:`${Math.min(100,(agCount/AG_GOAL)*100)}%`}} /><b>{agCount} / {AG_GOAL} Ag stones</b></div>
              <button className="primary" onClick={() => setEncounter(null)}>Place it in the satchel</button>
            </article>
          </div>
        )}

        {encounter === "randomFind" && (
          <div className="modal-layer">
            <article className="discovery-dialog">
              <div className="lesson-emblem">{itemCatalog[lastFind].icon}</div>
              <p className="kicker">A useful wandering find</p>
              <h2>{itemCatalog[lastFind].name}</h2>
              <p>{itemCatalog[lastFind].description}</p>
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
              <h2>{routeChoice ? routeChoice === "north" ? "The Singing Grass Route" : "The Standing Stone Route" : "The Whispering East Road"}</h2>
              <p>{routeChoice ? "The choice is made. The landscape turns, and the journey now remembers the direction chosen." : "The eastern stones separate, revealing a road through deep woodland, river bends, resting groves, and the first distant view of the Sand Hills."}</p>
              <p className="region-scale">A region twelve times larger than the first clearing</p>
              <button className="primary" onClick={routeChoice ? enterChosenRoute : enterEastRoad}>Step onto the new path <span>→</span></button>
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
              <footer>Progress is saved automatically on this device.</footer>
            </article>
          </div>
        )}

        {satchelOpen && (
          <div className="modal-layer">
            <article className="satchel-panel">
              <button className="close" onClick={() => setSatchelOpen(false)} aria-label="Close satchel">×</button>
              <div className="satchel-heading"><span>◒</span><div><p className="kicker">Traveler's inventory</p><h2>Remy's Side Satchel</h2></div></div>
              <div className="inventory-grid">
                <section className="inventory-item ag-stack"><i>Ag</i><div><span>Relic binding · stacked</span><strong>Stones of Ag × {agCount}</strong><p>{agCount < 12 ? "An ancient mineral whose younger name remains unknown." : "Silver—the binding power that will join the Staff's truths without silencing either."}</p></div></section>
                <section className="inventory-item relic-stack"><i>✧</i><div><span>Relic memories</span><strong>Staff fragments × {relicPieces.length}</strong><p>Each explored region holds one piece of the knowledge surrounding the Staff of Dreams.</p></div></section>
                {Object.entries(findCounts).map(([id,count]) => {
                  const item = itemCatalog[id];
                  return <section key={id} className={`inventory-item ${item.kind}`}><i>{item.icon}</i><div><span>useful find · stacked</span><strong>{item.name} × {count}</strong><p>{item.description}</p></div></section>;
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
