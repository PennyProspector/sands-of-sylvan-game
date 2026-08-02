"use client";

import { useCallback, useEffect, useState } from "react";

type Point = { x: number; y: number };
const WORLD = { width: 1200, height: 760 };
const START = { x: 590, y: 610 };
const STEP = 18;
const discoveries = [
  { id: "staff", x: 590, y: 335, icon: "✦", title: "The Dreaming Dais", text: "A silver-rooted hollow waits in the stone. Something ancient remembers the Staff of Dreams." },
  { id: "loom", x: 890, y: 210, icon: "◈", title: "Threads on the Wind", text: "Six colors cross for a heartbeat—fire, water, earth, air, light, and the quiet between stars." },
  { id: "stag", x: 265, y: 245, icon: "☾", title: "The Moon-Stag’s Passing", text: "Silver hoofprints end at the pool. The reeds lean toward a path only dreams can see." },
];
const blocked = [
  { x: 70, y: 80, w: 200, h: 160 }, { x: 940, y: 70, w: 190, h: 185 },
  { x: 70, y: 520, w: 250, h: 150 }, { x: 900, y: 530, w: 230, h: 150 },
  { x: 430, y: 110, w: 150, h: 85 },
];
const birthOfSylvan = [
  { label: "Before the first light", title: "There was only stillness.", text: "Before names were spoken and before stars learned to shine, there was only the breath of the cosmos." },
  { label: "The Great Breath", title: "The cosmos exhaled.", text: "From that breath, mountains rose like towers, fire met stone, and the minerals meant to build took root." },
  { label: "The living threads", title: "Water carried memory.", text: "Rivers and lakes spread like threads of starlight. Forests awakened, and their ancient leaves whispered into the wind." },
  { label: "The First Lands", title: "Sylvan remembered.", text: "Beneath it all, the drifting sands kept the old ways safe, waiting for the young to discover the paths home." },
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [introStep, setIntroStep] = useState(-1);
  const [position, setPosition] = useState<Point>(START);
  const [found, setFound] = useState<string[]>([]);
  const [message, setMessage] = useState<(typeof discoveries)[number] | null>(null);
  const [sound, setSound] = useState(true);

  const move = useCallback((dx: number, dy: number) => {
    if (!started || message) return;
    setPosition((current) => {
      const next = {
        x: Math.max(35, Math.min(WORLD.width - 35, current.x + dx)),
        y: Math.max(35, Math.min(WORLD.height - 35, current.y + dy)),
      };
      const hit = blocked.some((b) => next.x > b.x - 18 && next.x < b.x + b.w + 18 && next.y > b.y - 18 && next.y < b.y + b.h + 18);
      return hit ? current : next;
    });
  }, [message, started]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const controls: Record<string, Point> = {
        ArrowUp: { x: 0, y: -STEP }, w: { x: 0, y: -STEP },
        ArrowDown: { x: 0, y: STEP }, s: { x: 0, y: STEP },
        ArrowLeft: { x: -STEP, y: 0 }, a: { x: -STEP, y: 0 },
        ArrowRight: { x: STEP, y: 0 }, d: { x: STEP, y: 0 },
      };
      const direction = controls[event.key];
      if (direction) { event.preventDefault(); move(direction.x, direction.y); }
      if (event.key === "Escape") setMessage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  useEffect(() => {
    if (!started || message) return;
    const nearby = discoveries.find((item) => Math.hypot(position.x - item.x, position.y - item.y) < 48 && !found.includes(item.id));
    if (nearby) { setFound((current) => [...current, nearby.id]); setMessage(nearby); }
  }, [found, message, position, started]);

  return (
    <main className="game-shell">
      <div className="story-frame">
        <div className="game-viewport" aria-label="Whisperwood Glade exploration area">
          <div className="world" style={{ transform: `translate(calc(50% - ${position.x}px), calc(50% - ${position.y}px))` }}>
            <div className="path path-one" /><div className="path path-two" />
            <div className="water"><span>·</span><span>⌁</span><span>·</span></div>
            {blocked.map((area, index) => (
              <div className={`grove grove-${index}`} key={index} style={{ left: area.x, top: area.y, width: area.w, height: area.h }}>
                <i>♠</i><i>♣</i><i>♠</i><i>♣</i>
              </div>
            ))}
            <div className="crystal-tree" aria-label="Crystal Tree">♢</div>
            {discoveries.map((item) => (
              <div key={item.id} className={`discovery ${found.includes(item.id) ? "found" : ""}`} style={{ left: item.x, top: item.y }} title={item.title}>
                <span>{item.icon}</span>
              </div>
            ))}
            <div className="hero" style={{ left: position.x, top: position.y }}>
              <span className="wings">〈 〉</span><span className="hero-body" /><span className="hero-shadow" />
            </div>
          </div>
          {started && <>
            <header className="hud">
              <div><span className="eyebrow">Chapter I</span><strong>Whisperwood Glade</strong></div>
              <div className="dream-counter" aria-label={`${found.length} of 3 whispers found`}>
                {discoveries.map((item) => <span key={item.id} className={found.includes(item.id) ? "lit" : ""}>✦</span>)}
              </div>
            </header>
            <button className="sound" onClick={() => setSound(!sound)} aria-label={sound ? "Mute ambience" : "Enable ambience"}>{sound ? "♫" : "♪"}</button>
            <div className="quest"><span>Current whisper</span><strong>{found.length === 3 ? "The glade remembers you." : "Follow the drifting lights."}</strong></div>
            <div className="controls" aria-label="Movement controls">
              <button onClick={() => move(0, -STEP)} aria-label="Move up">↑</button>
              <button onClick={() => move(-STEP, 0)} aria-label="Move left">←</button>
              <button onClick={() => move(0, STEP)} aria-label="Move down">↓</button>
              <button onClick={() => move(STEP, 0)} aria-label="Move right">→</button>
            </div>
          </>}
        </div>
        {!started && <section className={`title-screen ${introStep >= 0 ? "creation-mode" : ""}`}>
          <div className="opening-art" /><div className="cosmic-veil" />
          <div className="breath-stream breath-one" /><div className="breath-stream breath-two" />
          {introStep < 0 ? <div className="cover-copy">
            <p className="kicker">Book I · A storybook quest</p>
            <h1>Sands <small>of</small> Sylvan</h1>
            <p className="subtitle">The Staff of Dreams</p>
            <p className="prologue">Before the first path could be walked, the cosmos had to breathe a world into being.</p>
            <button className="begin" onClick={() => setIntroStep(0)}>Witness the First Breath <span>→</span></button>
            <p className="hint">An exploration of knowledge, character, and wonder</p>
          </div> : <div className="creation-copy" key={introStep}>
            <p className="kicker">{birthOfSylvan[introStep].label}</p>
            <h2>{birthOfSylvan[introStep].title}</h2>
            <p>{birthOfSylvan[introStep].text}</p>
            <div className="creation-progress" aria-label={`Creation scene ${introStep + 1} of ${birthOfSylvan.length}`}>
              {birthOfSylvan.map((_, index) => <span key={index} className={index <= introStep ? "active" : ""} />)}
            </div>
            {introStep < birthOfSylvan.length - 1
              ? <button className="begin" onClick={() => setIntroStep((step) => step + 1)}>Follow the Breath <span>→</span></button>
              : <button className="begin enter-world" onClick={() => setStarted(true)}>Enter Sylvan <span>→</span></button>}
          </div>}
          {introStep >= 0 && <button className="skip-intro" onClick={() => setStarted(true)}>Skip introduction</button>}
        </section>}
        {message && <div className="dialog-backdrop"><article className="dialog">
          <span className="rune">{message.icon}</span><p className="eyebrow">A whisper found</p>
          <h2>{message.title}</h2><p>{message.text}</p>
          <button onClick={() => setMessage(null)}>Carry the memory</button>
        </article></div>}
      </div>
      <p className="footer-note">A first glimpse of Sylvan · Explore, listen, remember</p>
    </main>
  );
}
