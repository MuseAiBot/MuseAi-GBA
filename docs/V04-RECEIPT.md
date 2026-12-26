# Pokemon Muse v0.4 Merge Receipt

Date: 2026-12-26 EST. Patch only, no ROM delivered or attached, ever.

## Deliverable

- Patch: `deliver/pokemon-muse-v0.4.ips`, 1,426,713 bytes,
  SHA256 `3b30a3830b6034b90b4d65af3953e4e71aad3f225db2ec8b92cf6d05bc4d474a`
- Clean base gate PASS: FireRed (USA) v1.0, 16,777,216 bytes,
  SHA1 `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`
- Merged internal build SHA1 `437da8aa60b42e11dd7d8ad5b266d89ee6ed8ac8`
  (internal only, never delivered)
- Header complement byte `0x68` PASS (unchanged from clean)
- Flips round-trip: clean + v0.4 IPS reproduces merged build
  byte-identical (`cmp` clean). IPS created with Flips from clean vs merged.
- Total bytes differing from clean base: 1,273,313
- Builder: `work/v04/merge_v04.py`, accounting `work/v04/merge-stats.json`,
  fixups `work/v04/fixup-log.json`, spot checks `work/v04/spotcheck.py`

## Merge order applied (43 patches)

1. `pokemon-firered-all-text-combined-v0.3` (9,732 text entries, renames,
   slot TOKENS/JACKPOT, type pills, old title)
2. UI lanes: `ui-status-icons`, `ui-summary-dex`, `ui-battle`, `ui-menus`,
   `ui-system`
3. `summary-interface-max` (after summary-dex, supersedes its summary
   palettes), `shop-interface-max`, `pc-interface-modern`
4. `pokemon-metaverse-title-purple` (POKE-META VERSION, purple Charizard,
   green sky; applied after ui-system so purple title bars win)
5. `shiny-rate-512` (1/512)
6. Clothing: `battle-sprites-skin` first, `characters-skin-tones` second
   (documented order, main/rival distinct preserved)
7. `weather-lively` (40 maps)
8. Simple A-E: `simple-trainer-teams`, `simple-moves-tm`,
   `simple-evolutions-starters`, `simple-shops-economy`, `simple-catch-exp`
9. `new-species-proof` (DRONIVER, internal slot 252, relocated, see below)
10. `wild-encounters-rearranged` (2,176 slots, DRONIVER Route 1 slots
    carried, supersedes DRONIVER patch encounter edits)
11. `battle-backgrounds-color`
12. `gift-items-sensible`, `remove-signposts` (132 posts),
    `double-prices` (after simple shops)
13. `gym-half-double` (41 to 18 non-leaders, +50% levels),
    `gyms-max-edit` (layouts, leader teams), `cut-filler-npcs-75`
    (226 of 301 filler removed, every item giver preserved)
14. `houses-color`, `buildings-houses-colors` (Pallet approved preserved)
15. Species: `pokemon-sprites-color`, `bulbasaur-dark-ghost`,
    `bulbasaur-line-dark`, `charmander-line-steel-electric`,
    `squirtle-line-rock-dragon`, `party-icons-color`, then
    `sprites-rest-batch1..5` last per species (377 species + Unown 28 forms
    + Castform forms + Deoxys frames, front/back/shiny/icon/type/learnset)
16. `indoors-max` last (about 258 maps, gym decor on gyms-max)
17. `fairy-type` (type slot 9 FAIRY name/pill/effectiveness, see below)

## Relocations (free-space collisions found and fixed at merge)

- DRONIVER free-space block was at `0x71A23C`, colliding with v0.3 text
  repoints (`0x71A23C`, 2,312 bytes) and ui-menus font palette (`0x71B000`).
  Block relocated to `0x7E0000`, all 5 table pointers adjusted
  (front `0x23588C`, back `0x236D2C`, palette `0x237AEC`,
  shiny palette `0x2388AC`, learnset `0x25DBA4`). Verified by pointer search.
- Shop interface palette was at `0x780000`, colliding with sprites-rest
  batch1 (`0x780000-0x78BD5C`). Relocated to `0x7D0000`, pointer at
  `0x9B108` updated, verified `0x087D0000`.
- Status words SICK/NUMB/DOZE/BURN/COLD written at `0x7D2000`, battle
  string table pointers repointed (see fixups).
- Fairy effectiveness table at `0xF00000` (fairy lane, no other patch
  touches that region).

## Merge fixups (43 logged, full-string rewrites)

Lane patches built against clean base contain partial-diff text records;
applied over v0.3 renamed text they garbled. Fixed with full-string
rewrites inside original clean byte budgets, all asserted in builder:

- Gift dialogue 7 strings renamed: SUPER JUICE sample, ten MON BALLS,
  EXP. EGG, 3 GOLD LUMPS, 3 TOTAL FIX-UPs, bag-full, old man follow text.
- PC modern words 19 strings rewritten full (DOWNLOAD ITEM was garbled
  `DOWNLOADT` before fix): DOWNLOAD/UPLOAD/SYNC/MOVE FILES/LOG OUT/
  CLOUD/FOLDER/INBOX set.
- Double-price dialogue: museum ticket 50 to 100 (2 strings), Magikarp
  salesman 500 to 1000 (3 strings) plus victim line, GOLD LUMP sold
  5000 to 10000, Trainer Card printer 50 to 100, vending menu repointed
  prices 200/300/350 to 500/700/900.
- Status abbreviations PSN/PAR/SLP/BRN/FRZ repointed to
  SICK/NUMB/DOZE/BURN/COLD matching status pills.
- Move 0 placeholder name blanked to `-` so empty battle move slots do
  not read VOID SLAP (seen in merged battle proof).

## Fairy type

Included, documented in `deliver/FAIRY-TYPE-RECEIPT.md`. Type slot 9 is
FAIRY (name, pink pill, Gen 6 effectiveness both directions, Mew
Dark/Fairy defensive chart correct, Curse retyped Ghost). Hard limit:
damaging Fairy moves do not work yet (type 9 damage forced near zero by
engine split); no damaging Fairy move exists in the game, Curse was the
only type-9 move. Do not assign one until a code lane lands. Hidden Power
can never be Fairy, matching Gen 6.

## Conflict accounting

Per-patch records/written/changed/conflict-overwrites in
`work/v04/merge-stats.json`. Conflict overwrites are later patches
intentionally superseding earlier bytes. Largest: purple title over v0.3
title (5,873), rest sprites over pokemon-sprites-color pointers
(414/421/159/295/15), shop/pc/summary font and frame palettes over
ui-system/ui-menus (identical-value families, final values are the
ui-menus dark set), double prices over simple shops (208), gift text over
v0.3 (183, then fixup-rewritten), gyms-max over simple trainer (68,
leader species/moves only, levels preserved), indoors gym decor over
gyms-max (30). No unexplained conflict region found; every conflict
cluster maps to a documented supersede in its lane receipt.
Reverts-to-clean are small (max 105 title, 31 shop font, 27 fairy pill
forced records) and all inside documented supersede regions.

## Exclusions (21 IPS in deliver/ not applied, with reason)

- buildings-batch1..5, indoors-batch1..5: inside combined
  buildings-houses-colors / indoors-max.
- clothing-everyone: same content as battle-sprites-skin +
  characters-skin-tones applied in documented order.
- map-pallet-rearrange: empty patch, Pallet map mess reverted, original
  floor kept.
- batch1, combined v0.1, combined v0.2: superseded by v0.3.
- slot-graphics, title-graphics, type-pills: inside v0.3.
- metaverse-title, metaverse-title-dark: superseded by purple title.
- sprites-battle-conversation: empty verification patch, no changes.
- third-move-mix.ips: does not exist as a standalone patch. Third-type
  heritage learnsets are carried inside starter-line patches (species
  1-9) and sprites-rest batches (species 10-386), verified in receipts.

## Spot checks on merged build (byte-verified)

- Types: Bulbasaur Dark/Ghost, Venusaur Dark/Flying, Charmander
  Steel/Electric, Charizard Electric/Flying, Squirtle Rock, Blastoise
  Ground/Dragon, Pikachu Dark/Steel, Articuno Fire/Flying, Mewtwo
  Fighting/Psychic, Mew Dark/Fairy, DRONIVER Electric/Flying.
- Starter catch rate 100 (simple catch lane preserved through starter
  lines), DRONIVER catch 190, stats 55/45/50/85/60/50.
- Prices doubled: MON BALL 300, HEAL JUICE 500.
- Shiny compare bytes `0x7F` at all 5 sites (1/512).
- DRONIVER name slot, relocated pointers, shop palette pointer verified.

## Screenshots

Merged F12 proof in `proof/v04/` with `V04-PROOF.md` and montage.
9 curated real F12 240x160 shots, each visually read and pixel-checked
(69.99 to 100 percent non-black), montage `proof/v04/v04-montage.png`,
detail `proof/v04/V04-PROOF.md`:

- Title POKE-META VERSION purple Charizard green sky, fresh boot.
- Starter summary BULBAZILLA Lv27 TYPE SHADY/SPOOKY dark interface,
  PANIC TOWN memo.
- Wild battle PIDGEPOP Lv4 vs SQUIRTLET Lv6, park/city background,
  dark HP boxes, RUDE TACKLE / TYPE BORING.
- Party menu dark, purple Bulbasaur icon.
- Shop buy list MON BALL 300 / HEAL JUICE 500 / POISON CURE 500 /
  SPRING WATER 500, dark interface, doubled prices.
- PC menu LOOT STORAGE / INBOX / TURN OFF, dark. LIMIT: deeper CLOUD
  box menu (DOWNLOAD/UPLOAD/SYNC) not captured; Center PC terminal
  activation from savestate produced garbled repeating text and did not
  advance. Bedroom PC worked. CLOUD strings are byte-verified full
  rewrites, in-game box-menu capture still owed.
- Town exterior Viridian blue Mart roof, magenta Center roof, no
  signpost in frame, magenta-hat brown-skin player.
- Center interior magenta counter, red checker floor (buildings +
  indoors merged), nurse.
- Route 1 wild PIDGEPOP appears, rain seen in nav frames.

Gym interior NOT captured in merged proof: test-warp savestates land
outside Viridian gym in merged ROM, Brock mid-battle savestate could not
be won through to the interior. Gym layouts/levels are byte-verified and
lane-proven (proof/gyms-max/), merged gym capture still owed. No lane
screenshot was reused as merged proof.
Shots were captured on the pre-Fairy merged build; summary and party
rechecked visually identical on the Fairy build. Fairy pill/name are
byte-verified, Mew summary capture still owed. Stored nicknames in
savestates (BULBASAUR/SQUIRTLE headers) are savestate artifacts; species
name fields show renamed BULBAZILLA/SQUIRTLET.

## Known limits carried into v0.4

- DRONIVER has no Pokedex page (summary No. ???), dex table has no slot.
- Damaging Fairy moves do not work (above). Castform battle types are
  engine-hardcoded. Deoxys Defense/Speed forms absent from ROM.
- Party icons share 3 palettes, accent-family match only.
- Badge names not renamed (34 occurrences mapped, coordinated text lane
  still owed). MEWTWO CAVE name kept from draft.
- Buildings/indoors/cut-NPC lane proof was renders; merged emulator shots
  in proof/v04 cover town/interior/gym samples, not every map.
- Balance is brutal by design: trainer scaling plus gym +50% puts late
  gym aces at level 100. Playthrough verdict is Git-FED's call.
- New game recommended; old saves from other builds may misbehave
  (species types/learnsets/prices changed under existing parties).

## README

`deliver/README.md` updated to Pokemon Muse / PokeMuse / PK-Ai, version #2
the Metaverse, Black dystopian future, v0.4 size and SHA256 filled in.
