import "./gallery.css";

const artwork = [
  { title: "The Birth of Sylvan", group: "Opening scene", src: "/sylvan-great-breath-opening.png", note: "The Great Breath gives life to Sylvan.", wide: true },
  { title: "Remy", group: "Character portrait", src: "/characters/remy-dialogue-v1.png", note: "The curious pathfinder and mountain spark." },
  { title: "Ma Yan", group: "Character portrait", src: "/characters/ma-yan-dialogue-v1.png", note: "The protector who learns to listen first." },
  { title: "Sef Isles", group: "Character portrait", src: "/characters/sef-dialogue-v1.png", note: "The scholar who listens for patterns." },
  { title: "Huskberry", group: "Cosmic Traveler portrait", src: "/characters/huskberry-dialogue-v1.png", note: "Tall, kind, protective, playful, family-oriented, and an old soul." },
  { title: "Pine Lilly", group: "Cosmic Traveler portrait", src: "/characters/pine-lilly-dialogue-v1.png", note: "A playful, brilliant teacher whose family is at the center of her path." },
  { title: "Elder Lemme", group: "Character portrait", src: "/elder-lemme-dialogue.png", note: "The Great Mother of nurture and life." },
  { title: "Elder Eb Need", group: "Character portrait", src: "/elders/eb-need-dialogue-v1.png", note: "Keeper of history, earth, and ancient ways." },
  { title: "Elder Nimy", group: "Character portrait", src: "/elders/nimy-dialogue-v1.png", note: "Keeper of lore and the bridge between ages." },
  { title: "The Three Old Ones", group: "Creator reference", src: "/old-ones/three-old-ones-reference-v1.jpg", note: "The Elder of Stone, Elder of Life, and Elder of Stars—the first creators of Sylvan.", wide: true },
  { title: "The Elder of Stone", group: "Old One dialogue portrait", src: "/old-ones/elder-of-stone-dialogue-v1.png", note: "Creator of mountains and earth. His wisdom is endurance." },
  { title: "The Elder of Life", group: "Old One dialogue portrait", src: "/old-ones/elder-of-life-dialogue-v1.png", note: "Creator of forests and living things. Her wisdom is compassion." },
  { title: "The Elder of Stars", group: "Old One dialogue portrait", src: "/old-ones/elder-of-stars-dialogue-v1.png", note: "Creator of skies and cosmic paths. His wisdom is foresight." },
  { title: "Krak", group: "Regional guide", src: "/krak-dialogue.png", note: "A guide encountered along the desert path." },
  { title: "The Moon-Stag", group: "Creature portrait", src: "/creatures/moon-stag-v1.png", note: "A guide of silent paths and patient understanding." },
  { title: "The Staff of Dreams", group: "Relic portrait", src: "/relics/staff-of-dreams-complete-v1.png", note: "The completed first relic—hidden in play until it is earned." },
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
