import "./gallery.css";
import { characters } from "@/lib/sylvan/characters";

const libraryPortraits = Object.values(characters)
  .filter((character) => character.portrait)
  .map((character) => ({
    title: character.name,
    group: character.origin === "An Unwritten Path of Sylvan"
      ? "Cosmic Traveler portrait"
      : character.id === "moonStag"
        ? "Creature portrait"
        : character.role.includes("Elder")
          ? "Elder portrait"
          : "Character portrait",
    src: character.portrait!,
    note: `${character.role} · ${character.lesson}`,
  }));

const artwork = [
  { title: "The Birth of Sylvan", group: "Opening scene", src: "/sylvan-great-breath-opening.png", note: "The Great Breath gives life to Sylvan.", wide: true },
  ...libraryPortraits,
  { title: "The Three Old Ones", group: "Creator reference", src: "/old-ones/three-old-ones-reference-v1.jpg", note: "The Elder of Stone, Elder of Life, and Elder of Stars—the first creators of Sylvan.", wide: true },
  { title: "The Elder of Stone", group: "Old One dialogue portrait", src: "/old-ones/elder-of-stone-dialogue-v1.png", note: "Creator of mountains and earth. His wisdom is endurance." },
  { title: "The Elder of Life", group: "Old One dialogue portrait", src: "/old-ones/elder-of-life-dialogue-v1.png", note: "Creator of forests and living things. Her wisdom is compassion." },
  { title: "The Elder of Stars", group: "Old One dialogue portrait", src: "/old-ones/elder-of-stars-dialogue-v1.png", note: "Creator of skies and cosmic paths. His wisdom is foresight." },
  { title: "The Staff of Dreams", group: "Relic portrait", src: "/relics/staff-of-dreams-complete-v1.png", note: "The completed first relic—hidden in play until it is earned." },
  { title: "The Ag Stone", group: "Discovery artwork", src: "/relics/ag-stone-discovery-v1.png", note: "A mystery carried from early discovery to Pondora's revelation." },
  { title: "Sands of Sylvan", group: "Sharing artwork", src: "/og.png", note: "The image shown when the game link is shared.", wide: true },
];

export default function GalleryPage() {
  return (
    <main className="gallery-page">
      <header className="gallery-header">
        <a className="back-link" href="/">← Return to the game</a>
        <p className="eyebrow">The visual library</p>
        <h1>Artwork of Sylvan</h1>
        <p className="intro">These are the images currently prepared for the game. Select any image to open its full-size version.</p>
        <div className="gallery-count"><strong>{artwork.length}</strong> preserved game images</div>
      </header>

      <section className="gallery-grid" aria-label="Sands of Sylvan artwork">
        {artwork.map((item, index) => (
          <article id={`art-${index + 1}`} className={`art-card${item.wide ? " art-card-wide" : ""}`} key={item.src}>
            <a className="image-frame" href={item.src} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} full size`}>
              <img src={item.src} alt={item.title} loading={index < 2 ? "eager" : "lazy"} />
            </a>
            <div className="art-copy">
              <span>{item.group}</span>
              <h2>{item.title}</h2>
              <p>{item.note}</p>
              <div className="art-actions">
                <a href={item.src} target="_blank" rel="noreferrer">Open full size ↗</a>
                <nav aria-label={`Navigate from ${item.title}`}>
                  {index > 0 && <a className="arrow-button" href={`#art-${index}`} aria-label="Previous image">←</a>}
                  <strong>{index + 1} / {artwork.length}</strong>
                  {index < artwork.length - 1 && <a className="arrow-button" href={`#art-${index + 2}`} aria-label="Next image">→</a>}
                </nav>
              </div>
            </div>
          </article>
        ))}
      </section>

      <footer>
        <p>This gallery is the permanent visual reference for the game build. More portraits, places, discoveries, and relic artwork will be added here as Sylvan grows.</p>
        <a className="return-button" href="/">Enter Sands of Sylvan</a>
      </footer>
    </main>
  );
}
