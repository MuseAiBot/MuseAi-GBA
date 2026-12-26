<p align="center">
  <img src="images/title-crazyred.png" alt="Pokemon CrazyRed title screen, CRAZYRED VERSION lettering in game" width="720">
</p>

<h1 align="center">Pokemon FireRed: CrazyRed All-Text Rewrite v0.3</h1>

<p align="center">
  <strong>Every line rewritten. Every name renamed. Same game underneath.</strong><br>
  A full text and lettering overhaul of Pokemon FireRed (USA), delivered as an IPS patch.
</p>

<p align="center">
  <a href="patch/pokemon-firered-all-text-combined-v0.3.ips"><strong>Download the v0.3 patch (.ips, 431,364 bytes)</strong></a>
</p>

|  |  |
| --- | --- |
| ![Dr. Chaos intro, v0.3 screenshot](images/v03-01-oak-intro.png) | ![Renamed summary screen with type pills, v0.3 screenshot](images/v03-02-summary-info.png) |
| **DR. CHAOS** opens the game. PROF. OAK is gone. | Renamed species, renamed types, redrawn type pills. |

## The numbers

- **12,389** strings in the master inventory. **8,514 rewritten (68.72%)**,
  1,592 kept identical after review, 2,283 excluded false positives with
  proof, **0 decision-pending, 0 truly untouched**.
- **13,683** known string offsets including categories the scanner never
  captured.
- **2,026 name slots renamed**: 386 species, 354 moves, 307 items,
  643 trainer names, 107 trainer classes, 109 locations, 78 abilities,
  25 natures, 17 types, plus synced duplicate copies.
- v0.3 build: **9,732 merged entries**, 9,422 applied in place, 152
  repointed to free space with 164 pointer updates, **cannot-apply 0**,
  410,109 bytes changed against the clean base.
- Every build passed a Flips round trip on a fresh clean copy,
  byte-identical to the internal build.

Gameplay, maps, stats, and mechanics are untouched. This is a text and
lettering overhaul only.

**Patch only. No ROM is included or delivered.** You supply your own clean
copy of the game and apply the patch to it.

## Screenshots

Real in-game captures, 240x160 native GBA frames. Nothing mocked up.

|  |  |
| --- | --- |
| ![Panic Town sign, v0.2 screenshot](images/v02-03-panic-town-sign.png) | ![Starter choice in the lab, v0.2 screenshot](images/v02-04-starter-choice.png) |
| PALLET TOWN is now **PANIC TOWN**. | Starter choice, renamed species in the lab. |
| ![Battle screen, v0.2 screenshot](images/v02-07-battle.png) | ![Battle move menu, v0.2 screenshot](images/v02-07b-battle-move-menu.png) |
| Battle text rewritten, 515 rows. | Renamed moves on the fight menu. |
| ![Bag screen, v0.2 screenshot](images/v02-06-bag.png) | ![Pokedex entry, v0.2 screenshot](images/v02-08-pokedex-entry.png) |
| Renamed items in the bag. | 386 Pokedex entries, new category and description each. |
| ![Lab Mon Balls, v0.3 screenshot](images/v03-05-lab-mon-balls.png) | ![Summary moves with renamed types, v0.3 screenshot](images/v03-03-summary-moves.png) |
| v0.3 residual fix: **MON BALLS** in the lab. | Renamed moves and type pills together. |

<p align="center">
  <img src="images/type-sheet-renamed.png" alt="All 18 redrawn type icon pills with renamed types" width="512"><br>
  <em>All 18 type icon pills redrawn: BORING, BLAZE, SPLASH, LEAFY, ZAPPY, STONE, EARTH, FROSTY, WINGED, BRAWL, SPOOKY, CREEPY, TOXIC, PSYCHO, METAL, SHADY, DRAKE, GLITCH.</em>
</p>

More captures live in [`images/`](images/): the full v0.2 set
(`v02-01` through `v02-08`), the v0.3 proof set (`v03-00` through
`v03-05`), and 3x hero frames in [`images/hero/`](images/hero/).

## What you need

- A clean, unedited Pokemon FireRed (USA) ROM image, 16,777,216 bytes,
  SHA1 `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`. If your copy does not
  match this SHA1 exactly, the patch was not built for it. Do not apply it.
- The patch file
  [`patch/pokemon-firered-all-text-combined-v0.3.ips`](patch/pokemon-firered-all-text-combined-v0.3.ips)
  (431,364 bytes, SHA256
  `add20604440505885d73e8d2f67236ba7e8a2de11a919301f2c690eb61e1ce17`).
- Floating IPS (Flips) or any IPS patcher.

## How to apply

1. Verify your ROM SHA1 matches the value above.
2. Open Flips, choose Apply Patch, select
   `pokemon-firered-all-text-combined-v0.3.ips`, then select your clean
   ROM. Save the result as a new file. Never patch over your only clean
   copy.
3. **Start a new game.** Do not load a save made on the unpatched game or
   on an older version of this patch. Renamed species, items, and
   locations are stored in save data by name in places, and an old save
   can show mixed or broken text.
4. The title screen should read CRAZYRED VERSION. That is your first proof
   the patch applied.

## What is inside, by category

- **Dialogue, all regions:** Pallet through the Elite Four and the Sevii
  Islands, plus script-bank strings the region batches missed. Batch
  sizes run from 159 (Pallet/Viridian) to 667 (Sevii/postgame).
- **Battle text:** 515 rows, battle messages, menus, prompts, and labels.
- **System and menus:** 1,198 rows. Title menu reads NEW RUN, JUMP IN,
  MYSTERY LOOT.
- **Help, Fame Checker, Teachy TV, shared clerk text:** 648 rows.
- **Pokedex:** 386 entries, new category and 3-line description each.
  Distinct final sentences polished from 47 to 214, worst repeat cut from
  47 entries to 5.
- **Descriptions:** 307 items, 354 moves, 78 abilities, 58 TM/HM
  descriptions shared with moves and written once. Ending polish in
  v0.3: distinct final sentences 120 to 617, worst repeat 105 down to 5,
  497 rows changed.
- **Names, all renamed:** 2,026 name slots applied. Trainer classes 107,
  trainer names 643, locations 109, natures 25, types 17, species 386,
  items 307, moves 354, abilities 78. Plus 25 Easy Chat vocabulary copies
  and 227 duplicate name copies synced to the new names.
- **Hard-coded mentions swept:** dialogue, signs, and descriptions that
  spoke old names now speak new ones. Location/type/class 736 rows,
  species/item/move/ability 854 rows, trainers 357 rows, NPCs/regions/
  presets 121 rows, merged per offset so no string is written twice.
- **Unused and leftover text:** 271 strings including 13 Japanese
  leftovers, placeholder and blank slots, and the Trading Board header.
  Decoration entries renamed 121 of 121.
- **Polish:** exact-duplicate dialogue capped at 3 copies on the five
  worst surfaces. Batch 6 distinct strings 356 to 453 of 579, Batch 8
  distinct 424 to 619 of 665 with worst sentence fragment cut to x3.

### Renamed examples

| Was | Now |
| --- | --- |
| BULBASAUR | BULBAZILLA |
| PIKACHU | PIKABOOM |
| SNORLAX | SNORLAZY |
| CHARMANDER | CHARMABOOM |
| SQUIRTLE | SQUIRTLET |
| ABRA | ABRAPOP |
| MASTER BALL | BOSS BALL |
| POKE BALL | MON BALL |
| POTION | HEAL JUICE |
| RARE CANDY | LEVEL CANDY |
| POUND / TACKLE / GROWL | RUDE POUND / RUDE TACKLE / SCARY GROWL |
| STENCH / PRESSURE / PICKUP | STINK BOMB / PP TAX / LOOT GOBLIN |
| NORMAL / FIRE / WATER / GRASS | BORING / BLAZE / SPLASH / LEAFY |
| ELECTRIC / PSYCHIC / BUG / GHOST | ZAPPY / PSYCHO / CREEPY / SPOOKY |
| PALLET TOWN | PANIC TOWN |
| VIRIDIAN CITY | VINE CITY |
| CERULEAN CITY | SPLASH CITY |
| SAFFRON CITY | PSYCHO CITY |
| TEAM ROCKET | ROCKET GANG |
| PROF. OAK | DR. CHAOS |
| BILL / MR. FUJI / CELIO / MOM | BYTE / MR. MOJI / WIFIO / MAMA |
| KANTO / HOENN | KRAZO / SURFO |
| GRUNT (trainer class) | GOONLET |
| RED / LEAF (preset names) | ACE / FERN |

TM numbers are preserved as CRAZY TM28 style. OVERGROW's description now
reads "Leafy surges at low HP."

### Graphics lettering

![Summary skills screen with renamed ability, v0.3 screenshot](images/v03-04-summary-skills.png)

- **Title screen:** FIRERED VERSION redrawn as CRAZYRED VERSION in the
  original footprint and style. Logo, TM, Charizard, PRESS START, and the
  copyright line are untouched. Screenshot-proven in game.
- **Type icon pills:** all 18 redrawn to the renamed types, BORING,
  BLAZE, SPLASH, LEAFY, ZAPPY, STONE, EARTH, FROSTY, WINGED, BRAWL,
  SPOOKY, CREEPY, TOXIC, PSYCHO, METAL, SHADY, DRAKE, GLITCH.
  Screenshot-proven in game on the summary screen.
- **Slot machine:** CREDIT redrawn as TOKENS, PAYOUT as JACKPOT, digit
  windows untouched. Proof is layer reconstruction, not an in-game
  screenshot, because the Game Corner is not reachable by the blind
  navigation used for capture.

## Proof state

Screenshot-proven in game: title screen, Oak intro, Batch 1 playthrough
(Oak grass stop, Pallet sign, Viridian Center, Viridian Forest sign, 172
entries applied, round trip byte-identical), and a 15-shot combined v0.2
set covering starter choice, summary, bag, battle, and Pokedex with no
text overflow or clipping. The 4 residuals that v0.2 proof found (Oak
intro name, type pills, one ability description type word, lab ball
name) are fixed in v0.3. Every build version passed a Flips round trip
on a fresh clean copy, byte-identical to the internal build.

Full build and audit records are in [`docs/`](docs/):
[COMBINED-V0.3-REPORT.md](docs/COMBINED-V0.3-REPORT.md),
[SWEEP-AUDIT-4.md](docs/SWEEP-AUDIT-4.md),
[V03-PROOF.md](docs/V03-PROOF.md), and
[GAME-PLAN.md](docs/GAME-PLAN.md).

## Known gaps, honest list

- **Status icon pills (PSN, PAR, BRN, SLP) are unverified.** No offset was
  proven and none was invented. Proving them needs a screenshot of a
  statused Pokemon to tile-match, which the capture save does not have.
  If they are baked graphics, they still read the original abbreviations.
- **MEWTWO CAVE kept its name.** The location rename draft itself kept
  it, consistently across slot, sign, and label, so the game is
  internally consistent, but that one location was not renamed.
- **Per-batch screenshot proof is partial.** Title, intro, Batch 1, and
  the combined early-game set are proven. Later regions, Sevii,
  Help/Fame/Teachy screens, and rename surfaces deep in the game are
  encoder, budget, and round-trip proven, not screenshot-proven.
  Pixel-width checks beyond the 34-character line guard are still open.
- **Unused-surface reachability is unverified.** Japanese leftovers,
  decoration text, placeholder slots, and Mystery Gift messages are
  applied and round-trip proven, but some may have no normal-play
  trigger. Byte proof is their gate until a trigger path exists.
- **Some graphics lettering was located but not edited:** boot copyright,
  Game Freak logo, button lettering, big display lettering whose owning
  screens are unverified, font glyph sheets, and per-town tileset
  lettering. Copyright attribution, credits personal names, the Mystery
  Gift survey password, and physical button names stay exact by design.
- **Fragment repeats remain outside the polished surfaces.** Exact
  duplicates are capped on the worst batches and description and Pokedex
  endings are polished, but repeated sentence fragments inside longer
  distinct strings were not capped everywhere. Quality item, not
  coverage.
- **Version-identifier list left functional.** One RED/GREEN/EGG style
  list reads as version identifiers, not player names, and was left
  unchanged. The Easy Chat PSYCHIC word reads PSYCHO; the duplicate
  move-name copy cannot also win the same word.

## Version history

- **v0.1** (375,942 bytes, SHA256
  `20c5c060d33092c78666c4535e923b2a719a3b0c7e28efab4f9c990c96f1ab9a`):
  first playable all-text build. 6,560 strings applied, names still
  original pending the renaming decision, 15 collision strings skipped.
- **v0.2** (426,696 bytes, SHA256
  `8afb0af69cb3397cccd929723764a1096aa128449eb9a9c5013526bacb481fad`):
  everything approved and merged. Polish, all 2,026 name slots, all
  mention sweeps, unused leftovers, decoration names, CRAZYRED VERSION
  title graphics. 9,732 entries, 9,421 in place, 153 repointed,
  cannot-apply 0, all 15 v0.1 collisions resolved.
- **v0.3** (431,364 bytes, SHA256
  `add20604440505885d73e8d2f67236ba7e8a2de11a919301f2c690eb61e1ce17`):
  description ending polish at 497 offsets, slot machine TOKENS/JACKPOT
  graphics, renamed type pills, and 21 residual fixes from v0.2
  screenshot proof including DR. CHAOS in the intro and MON BALLS in the
  lab. 9,422 in place, 152 repointed, cannot-apply 0, 410,109 bytes
  changed.

<p align="center">
  <img src="images/v02-02b-dr-chaos-mom.png" alt="Dr. Chaos and Mama, v0.2 screenshot" width="480">
  <img src="images/v02-07a-battle-intro.png" alt="Battle intro, v0.2 screenshot" width="480">
</p>

## Number sources

Every number above traces to a record in this repo:

- Master partition 12,389, rewritten 8,514, kept 1,592, excluded 2,283,
  pending 0, untouched 0, known offsets 13,683, name slots 2,026, sweep
  row counts, decoration 121 of 121, polish distinct counts:
  [`docs/SWEEP-AUDIT-4.md`](docs/SWEEP-AUDIT-4.md).
- v0.3 patch size, SHA256, entries 9,732, applied 9,422, repointed 152,
  pointer updates 164, identical 158, cannot-apply 0, bytes changed
  410,109, per-batch row counts, description polish 497 offsets and
  finals 120 to 617, residual fixes 21:
  [`docs/COMBINED-V0.3-REPORT.md`](docs/COMBINED-V0.3-REPORT.md).
- Clean base size and SHA1: header of
  [`docs/COMBINED-V0.3-REPORT.md`](docs/COMBINED-V0.3-REPORT.md).
- Screenshot proof: [`docs/V03-PROOF.md`](docs/V03-PROOF.md) and the
  captures in [`images/`](images/).
