"use client";

import { useEffect, useMemo, useState } from "react";
import { ThreeWorld } from "./ThreeWorld";

type Scene = "title" | "creation" | "world";
type Encounter = "lemme" | "roots" | "water" | "fire" | "gate" | null;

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
  const [intro, setIntro] = useState(0);
  const [metLemme, setMetLemme] = useState(false);
  const [found, setFound] = useState<string[]>([]);
  const [encounter, setEncounter] = useState<Encounter>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [sound, setSound] = useState(true);
  const [riddleResult, setRiddleResult] = useState<"idle" | "wrong" | "right">("idle");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("sylvan-save-v1");
    if (raw) {
      try {
        const save = JSON.parse(raw) as { metLemme?: boolean; found?: string[] };
        setMetLemme(Boolean(save.metLemme));
        setFound(save.found ?? []);
      } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("sylvan-save-v1", JSON.stringify({ metLemme, found }));
  }, [loaded, metLemme, found]);

  const complete = found.length === 3;
  const objective = useMemo(() => {
    if (!metLemme) return "Find Elder Lemme beneath the Crystal Tree.";
    if (!complete) return `Gather the farewell teachings · ${found.length}/3`;
    return "Return to the eastern gate and answer Lemme's riddle.";
  }, [complete, found.length, metLemme]);

  const interact = (id: Exclude<Encounter, null>) => {
    if (id === "lemme") setEncounter("lemme");
    else if (id === "gate") setEncounter("gate");
    else if (metLemme && !found.includes(id)) {
      setFound((current) => [...current, id]);
      setEncounter(id);
    }
  };

  const answer = (choice: string) => {
    const right = choice === "memory";
    setRiddleResult(right ? "right" : "wrong");
  };

  return (
    <main className="game-shell">
      <div className="storybook">
        <section className="game-viewport" aria-label="The Great Meeting Place">
          {scene === "world" && (
            <ThreeWorld
              found={found}
              metLemme={metLemme}
              questComplete={complete}
              onInteract={interact}
            />
          )}
          {scene === "world" && (
            <>
              <header className="hud">
                <div className="avatar-seal">R</div>
                <div><span>Book I · Chapter Seven</span><strong>The Great Meeting Place</strong></div>
              </header>
              <nav className="hud-actions" aria-label="Game menu">
                <button onClick={() => setJournalOpen(true)}>Journal <b>{found.length}/3</b></button>
                <button onClick={() => setSound(!sound)} aria-label={sound ? "Mute ambience" : "Enable ambience"}>{sound ? "Sound on" : "Sound off"}</button>
              </nav>
              <aside className="quest-card">
                <span>Current path</span>
                <strong>{objective}</strong>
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
                  <button className="primary" onClick={() => { setEncounter(null); setJournalOpen(true); }}>Open the journey journal</button>
                </>
              )}
            </article>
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
      </div>
    </main>
  );
}
