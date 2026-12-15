import "./gallery.css";
import { characters } from "@/lib/sylvan/characters";

type GalleryItem = {
  title: string;
  label: string;
  src: string;
  note: string;
  wide?: boolean;
};

type GalleryCollection = {
  id: string;
  title: string;
  description: string;
  items: GalleryItem[];
};

const portrait = (id: keyof typeof characters, label: string): GalleryItem => {
  const character = characters[id];
  return {
    title: character.name,
    label,
    src: character.portrait!,
    note: `${character.role} · ${character.lesson}`,
  };
};

const collections: GalleryCollection[] = [
  {
    id: "cosmic-travelers",
    title: "Cosmic Travelers",
    description: "Original travelers created by players as they enter Sylvan. These portraits remain separate from the established cast of the books.",
    items: [
      portrait("huskberry", "Cosmic Traveler portrait"),
      portrait("pineLilly", "Cosmic Traveler portrait"),
      portrait("snowOrchid", "Cosmic Traveler portrait"),
    ],
  },
  {
    id: "story-characters",
    title: "Author-Derived Story Characters",
    description: "Characters established by the author and adapted from the Sands of Sylvan books.",
    items: [
      portrait("remy", "Pathfinder portrait"),
      portrait("maYan", "Protector portrait"),
      portrait("sef", "Scholar portrait"),
      portrait("krak", "Regional guide portrait"),
    ],
  },
  {
    id: "elders",
    title: "The Elders of Sylvan",
    description: "Keepers of history, nurture, and knowledge who prepare the young for the paths ahead.",
    items: [
      portrait("ebNeed", "Elder portrait"),
      portrait("lemmy", "Elder portrait"),
      portrait("nimy", "Elder portrait"),
    ],
  },
  {
    id: "old-ones",
    title: "The Three Old Ones",
    description: "The first creators of Sylvan, preserved together for reference and separately for individual encounters.",
    items: [
      { title: "The Three Old Ones", label: "Creator reference", src: "/old-ones/three-old-ones-reference-v1.jpg", note: "The Elder of Stone, Elder of Life, and Elder of Stars—the first creators of Sylvan.", wide: true },
      { title: "The Elder of Stone", label: "Old One portrait", src: "/old-ones/elder-of-stone-dialogue-v1.png", note: "Creator of mountains and earth. His wisdom is endurance." },
      { title: "The Elder of Life", label: "Old One portrait", src: "/old-ones/elder-of-life-dialogue-v1.png", note: "Creator of forests and living things. Her wisdom is compassion." },
      { title: "The Elder of Stars", label: "Old One portrait", src: "/old-ones/elder-of-stars-dialogue-v1.png", note: "Creator of skies and cosmic paths. His wisdom is foresight." },
    ],
  },
  {
    id: "creatures",
    title: "Creatures and Guides",
    description: "Living beings whose presence teaches patience, compassion, and the quieter languages of Sylvan.",
    items: [
      portrait("moonStag", "Creature portrait"),
    ],
  },
  {
    id: "relics",
    title: "Relics and Discoveries",
    description: "Quest objects and discoveries whose meanings unfold as the traveler gains knowledge.",
    items: [
      { title: "The Staff of Dreams", label: "First relic", src: "/relics/staff-of-dreams-complete-v1.png", note: "The completed first relic—hidden in play until it is earned." },
      { title: "The Ag Stone", label: "Discovery artwork", src: "/relics/ag-stone-discovery-v1.png", note: "A mystery carried from early discovery to Pondora’s revelation that Ag is the ancient name for silver." },
    ],
  },
  {
    id: "lore",
    title: "World and Lore",
    description: "Foundational images that establish the birth, atmosphere, and visual identity of Sylvan.",
    items: [
      { title: "The Birth of Sylvan", label: "Opening lore scene", src: "/sylvan-great-breath-opening.png", note: "The Great Breath gives form, life, memory, and choice to Sylvan.", wide: true },
      { title: "Sands of Sylvan", label: "Sharing artwork", src: "/og.png", note: "The image shown when the game link is shared.", wide: true },
    ],
  },
];

const imageCount = collections.reduce((total, collection) => total + collection.items.length, 0);

export default function GalleryPage() {
  return (
    <main className="gallery-page">
      <header className="gallery-header">
        <a className="back-link" href="/">← Return to the game</a>
        <p className="eyebrow">The visual library</p>
        <h1>Artwork of Sylvan</h1>
        <p className="intro">Every image is preserved in its proper place so Cosmic Travelers, book characters, lore, creatures, and relics remain distinct as Sylvan grows.</p>
        <div className="gallery-count"><strong>{imageCount}</strong> preserved game images in <strong>{collections.length}</strong> collections</div>
      </header>

      <nav className="collection-nav" aria-label="Gallery collections">
        {collections.map((collection) => <a key={collection.id} href={`#${collection.id}`}>{collection.title}</a>)}
      </nav>

      {collections.map((collection) => (
        <section className="gallery-collection" id={collection.id} key={collection.id}>
          <header className="collection-heading">
            <div>
              <p className="eyebrow">Collection {String(collections.indexOf(collection) + 1).padStart(2, "0")}</p>
              <h2>{collection.title}</h2>
            </div>
            <p>{collection.description}</p>
            <span>{collection.items.length} {collection.items.length === 1 ? "image" : "images"}</span>
          </header>

          <div className="gallery-grid" aria-label={`${collection.title} artwork`}>
            {collection.items.map((item, index) => (
              <article id={`${collection.id}-${index + 1}`} className={`art-card${item.wide ? " art-card-wide" : ""}`} key={item.src}>
                <a className="image-frame" href={item.src} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} full size`}>
                  <img src={item.src} alt={item.title} loading={collection.id === "cosmic-travelers" ? "eager" : "lazy"} />
                </a>
                <div className="art-copy">
                  <span>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                  <div className="art-actions">
                    <a href={item.src} target="_blank" rel="noreferrer">Open full size ↗</a>
                    <strong>{index + 1} / {collection.items.length}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <footer>
        <p>This library is generated from the official character and artwork records. New approved Cosmic Traveler portraits can now be placed into their own collection without mixing them into the book’s established cast.</p>
        <a className="return-button" href="/">Enter Sands of Sylvan</a>
        <a className="return-button" href="https://www.sandsofsylvan.store/shop/">Start with Book One — visit the shop</a>
      </footer>
    </main>
  );
}
