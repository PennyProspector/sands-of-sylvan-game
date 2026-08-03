"use client";

import { useState } from "react";
import { ThreeWorld } from "./ThreeWorld";
const discoveries = [
  { id: "staff", x: 590, y: 335, icon: "✦", title: "The Dreaming Dais", text: "A silver-rooted hollow waits in the stone. Something ancient remembers the Staff of Dreams." },
  { id: "loom", x: 890, y: 210, icon: "◈", title: "Threads on the Wind", text: "Six colors cross for a heartbeat—fire, water, earth, air, light, and the quiet between stars." },
  { id: "stag", x: 265, y: 245, icon: "☾", title: "The Moon-Stag’s Passing", text: "Silver hoofprints end at the pool. The reeds lean toward a path only dreams can see." },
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
  const [found, setFound] = useState<string[]>([]);
  const [message, setMessage] = useState<(typeof discoveries)[number] | null>(null);
  const [sound, setSound] = useState(true);
  const discover = (id: string) => {
    const item = discoveries.find((entry) => entry.id === id);
    if (!item || found.includes(id) || message) return;
    setFound((current) => [...current, id]);
    setMessage(item);
  };

  return (
    <main className="game-shell">
      <div className="story-frame">
        <div className="game-viewport" aria-label="Whisperwood Glade exploration area">
          {started && <ThreeWorld found={found} onDiscover={discover} />}
          {started && <>
            <header className="hud">
              <div><span className="eyebrow">Chapter I</span><strong>Whisperwood Glade</strong></div>
              <div className="dream-counter" aria-label={`${found.length} of 3 whispers found`}>
                {discoveries.map((item) => <span key={item.id} className={found.includes(item.id) ? "lit" : ""}>✦</span>)}
              </div>
            </header>
            <button className="sound" onClick={() => setSound(!sound)} aria-label={sound ? "Mute ambience" : "Enable ambience"}>{sound ? "♫" : "♪"}</button>
            <div className="quest"><span>Current whisper</span><strong>{found.length === 3 ? "The glade remembers you." : "Follow the drifting lights."}</strong></div>
            <div className="move-hint"><span>Move</span><strong>Click the ground · Arrow keys · WASD</strong></div>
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
