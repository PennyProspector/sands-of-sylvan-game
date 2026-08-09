# Sands of Sylvan — Book I game audit

Audit date: 2026-08-09

Canonical authority: *Staff of Dreams Version 4*. The private manuscript remains excluded from the public build.

## Executive decision

**Release state: private alpha.** Book I is structurally represented from the prologue through **The Next Thread**, but the experience is not yet ready to be marketed as a finished game. It is ready for guided playtesting with readers who understand that the world art, interactions, accessibility, and performance remain in development.

Overall product score: **6.7 / 10**

## Scorecard

| Area | Score | Hardened assessment |
|---|---:|---|
| Version 4 continuity | 9.2 | All 18 chapters, the prologue, and the epilogue are represented in the correct published order. The Vision Quest keeps the next relic unnamed; Nimy reveals *The Loom of Elements* only in the epilogue. |
| Character and lesson fidelity | 8.8 | Remy, Ma Yan, Sef, the Elders, tribes, and Old Ones retain their distinct voices, roles, and nonviolent lessons. The player participates without replacing the three. |
| Story adaptation | 8.0 | The complete Book I arc exists, but several scenes are concise interactive summaries rather than fully dramatized, explorable sequences. |
| High-quality story imagery | 8.5 | Portraits, relic discoveries, and lore art establish a strong cosmic-fantasy identity. |
| Exploration-world graphics | 5.3 | The 3D world communicates locations and paths, but simplified geometry, repeated scenery, and limited character animation do not yet match the quality of the illustrated scenes. |
| Core play and quest variety | 6.1 | Movement, collection, riddles, choices, trading, companion requests, and relic progression work. Too many interactions still resolve as a panel and button rather than an action performed in the world. |
| Companion experience | 6.7 | Ma Yan, Sef, and Remy follow the traveler, identify the current task, and can be opened from the world or companion menu. Their movement and behavioral range still feel mechanical. |
| Progression and replay | 7.8 | Progress is gated forward, earlier unlocked sections can be revisited, inventory and knowledge persist, and the opening chapters now resume correctly. Saves remain limited to the current browser/device. |
| Mobile usability | 6.4 | Responsive layouts, safe-area spacing, and stacked dialogs are present. Dense screens, scroll-heavy panels, touch precision, and device performance require real-phone testing. |
| Accessibility | 4.8 | Some controls have labels and keyboard support, but dialogs lack complete focus management, focus trapping, escape behavior, semantic dialog roles, reduced-motion handling, and a full contrast audit. |
| Performance | 4.6 | The build is approximately 55 MB. Roughly 49 MB is PNG art and JavaScript is roughly 5.6 MB before transfer compression. Initial and modal asset loading must be optimized. |
| Privacy and player trust | 8.0 | Character-story permission is explicit and reversible, and current character records remain on-device. Any future decision analytics needs a separate consent, data-retention policy, and anonymous event design before collection begins. |
| Production readiness | 5.4 | The build and rendered-page smoke test pass. Automated gameplay, progression, accessibility, cross-browser, and mobile-device test coverage is not yet sufficient for a public launch. |

## Version 4 coverage

| Book section | Game treatment | Status |
|---|---|---|
| Prologue | Great Breath opening sequence | Playable presentation |
| Chapters 1–3 | Remy, Ma Yan, and Sef character tests | Playable choices |
| Chapter 4 | Three Elder memory trial | Playable choice |
| Chapter 5 | Staff, Ag, and three-tribe lore trial | Playable choice |
| Chapter 6 | Old Ones gathering and rest | Playable choice |
| Chapters 7–10 | Gathering, journey, Sand Hills, Torren guides, and Great Oak | Explorable quest chain |
| Chapters 11–13 | Razor-Gash setup, three individual failures, and Three-Fold Cord solution | Explorable chain with required attempts |
| Chapters 14–16 | Day and Night, Pondora binding, and Shelter of Three | Explorable quest chain |
| Chapters 17–18 | Vision Quest and the Elders' reflection | Playable finale |
| Epilogue | Nimy discovers the name *The Loom of Elements* | Locked until Book I completion |

## What would prevent a successful public launch

1. **Visual mismatch.** The painted story panels promise a premium fantasy experience that the exploration world does not yet deliver.
2. **Shallow physical interaction.** Too many important moments become reading and clicking instead of observing, combining, guiding, arranging, listening, or solving inside the world.
3. **Heavy assets.** PNG artwork dominates the deployment and may cause slow loads or memory pressure on ordinary phones.
4. **Weak accessibility contract.** A keyboard user or screen-reader user cannot yet rely on every modal and game state.
5. **Insufficient regression testing.** The story has many gates and saved-state combinations; a single progression bug can strand a player.
6. **No cross-device save.** Players who change browsers or devices lose their traveler and journey.

## Ordered production plan

### P0 — protect the journey

- Add automated tests for every chapter gate, relic pickup, companion interaction, replay choice, and old-save migration.
- Test a complete clean playthrough and three partial-save resumes on desktop, Android, and iPhone-sized screens.
- Add modal focus trapping, return focus, Escape handling, dialog semantics, and reduced-motion support.
- Make every required object visibly signal when it can be collected or discussed.

### P1 — make the world earn the artwork

- Convert large PNGs to responsive AVIF/WebP variants and lazy-load scene art.
- Split gallery and 3D code from the opening bundle; preload only the next required scene.
- Establish one modular environment kit for terrain, trees, rivers, villages, ruins, props, lighting, and landmark silhouettes.
- Give companions natural idle, follow, point, inspect, and conversation animations.

### P2 — deepen nonviolent play

- Turn central lessons into world actions: calm through distance, measure an unstable arch, align a path, carry a shared load, read water, and assemble a binding.
- Reduce low-value collectible repetition. Every find should reveal lore, unlock a method, support trade/rest, or combine into a later solution.
- Let companion insight change according to what the player observed and attempted, not merely the current area.

### P3 — prepare a responsible public beta

- Add optional account-based cloud save only after publishing a plain-language privacy policy.
- If anonymous choice analytics is introduced, collect named game events—not free text, real names, or personal descriptions—and provide an independent opt-out.
- Add crash reporting, performance monitoring, a feedback path, and a public known-issues page.

## CEO conclusion

The concept is differentiated: a nonviolent fantasy quest where wisdom, patience, knowledge, and cooperation are the verbs. The book continuity is now a strength. The next investment should not be more chapters or more isolated pictures. It should be **making the existing Book I journey feel as alive to play as it looks in its best illustrations**.
