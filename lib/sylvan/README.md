# Sylvan Story Library

This directory is the game-facing source of truth. It contains concise,
adapted records derived from the private Version 4 manuscript without
publishing the complete book.

## Change one thing in one place

- `source.ts` - source authority and non-negotiable continuity rules
- `chapters.ts` - official chapter order, lesson, game coverage, and status
- `characters.ts` - names, roles, origins, voices, lessons, and portrait paths
- `realms.ts` - realm identity, palette, inhabitants, and landmarks
- `items.ts` - inventory names, descriptions, rarity, and later uses
- `areas.ts` - playable location names, chapter labels, and realm mapping
- `selectors.ts` - reusable lookup functions for screens and game systems
- `validation.ts` - automatic relationship and completeness checks
- `types.ts` - stable IDs and shared record shapes

## Editing rules

1. Check `reference/README.md` and the private Version 4 source before changing
   official lore.
2. Keep stable IDs unchanged. Player saves use IDs such as `meeting`,
   `dayCrystal`, and `staffComplete`.
3. Change display names and descriptions in this library instead of editing
   every game screen.
4. Add new book content as new records; do not replace Book I records.
5. Mark unfinished chapters `planned` or `partial` rather than inventing canon.
6. Run the production build after every library change. Validation failures are
   intentional safeguards against missing links.

## Save compatibility

Display text, portraits, lessons, and realm presentation may change freely.
Changing an existing area ID, inventory ID, or progress marker requires an
explicit save migration.
