# Changelog

All notable changes to MuseAi-GBA (Pokemon Muse / PokeMuse / PK-Ai,
formerly CrazyRed) are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Every release is patch only: no ROM is included or delivered. The clean base
for all versions below is Pokemon FireRed (USA), 16,777,216 bytes, SHA1
`41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`. Start a new game after applying a
new version; do not reuse saves from the unpatched game or an older version.

## [Unreleased]

## [0.5.3.9] - 2026-12-27

Patch: `pokemon-muse-v0.5.3.9.ips`, 2,990,430 bytes, SHA256
`c11ab802a41ced12ecfd8ea556fed4889103ecd40d3dcf15e9ca6e8197689c1f`.
Standalone clean-to-v0.5.3.9 patch; do not stack on v0.5.3.8,
v0.5.3.7, or any lane patch. Start a new game. Dystopia plus
survival, current version. Survival: 4 campfires (Route 25, 10,
12, 18; rest heal plus save prompt), 3 police checkpoints (first
a free first-night lesson, then badge ID, 500 fine, inspection
battle), Rocket night ambushes on Route 3, 12, and 20 that
progress (first weak lesson Lv10, later Lv50 to 52), safe house
with rent (Celadon landlord, 5000 deposit, 1000 rent every 5
rests, overdue locks heal only, no softlock), and an optional
same-save hardcore toggle at the Pallet Difficulty Desk
(whiteout tax), a desk toggle, not a selling point. No phone,
gear, or food and hunger systems. No clock in FireRed: night
progression is flag, badge, and counter based and dialogue says
so. 27,923 bytes changed vs v0.5.3.7 across the v0.5.3.8 and
v0.5.3.9 steps, 0 merge conflicts, Flips round trip
byte-identical. Merged build not re-driven in the emulator end
to end; lane frames are from lane builds on v0.5.3.7. Full
detail `docs/V0538-V0539-MERGE-RECEIPT.md`, montage
`images/v0539-combined-montage.png`, index
`docs/V0539-PROOF.md`. Patch only, no ROM.

## [0.5.3.8] - 2026-12-27

Patch: `pokemon-muse-v0.5.3.8.ips`, 2,977,496 bytes, SHA256
`9d3c63a684b350fd0b9f176e2e8cc2424a963f607bb411f7e840cd96a4dfcfbb`.
Standalone clean-to-v0.5.3.8 patch; do not stack on v0.5.3.7 or
any lane patch. Start a new game. Dystopia, existing interiors
only: TV, radio, book, sign, and NEWS texture (Black News
archive, curfew, drones, civic banks, volunteer centers),
police rejection loop plus community archive copies (Center,
Mart, bank, daycare, Rangers, HQ), Gary witness arc plus Game
Corner, Hideout, and Silph money trail, Mansion journal and
Cerulean Cave Mewtwo alibi timestamps, gym testimony nodes 1 to
8 plus Elite Four archive clerk. Mewtwo is the scapegoat, not
the controller; evidence is payments, forged orders, planted
evidence, and copies preserved by neighbors. Testimony and
archive text is flavor evidence: no quest flags, items, or
battles. Flips round trip byte-identical. Full detail
`docs/V0538-V0539-MERGE-RECEIPT.md`. Patch only, no ROM.

## [0.5.3.7] - 2026-12-27

Patch: `pokemon-muse-v0.5.3.7.ips`, 2,961,582 bytes, SHA256
`33b25fb1b6b373f67ba61812b34705973476fea16cfebd42c469df78aa4e5f1d`.
Standalone clean-to-v0.5.3.7 patch; do not stack on v0.5.3.6 or any
lane patch. Start a new game. Five lanes merged, 37,128 bytes
changed vs v0.5.3.6, Flips round trip byte-identical. Palette:
water teal one step stronger everywhere (main `#388898` to
`#309888`); Lavender Town ground ghost-plum, Lavender-only
(cloned metatiles plus secondary palette slot 7), traversal
asserted identical cell by cell, Pewter/Viridian controls
pixel-identical; Lavender proof is ROM renders plus traversal
identity plus boot, no emulator walk this round, small tan
slivers at some cliff/tree bases. Balance: Misty Starmie held
item Sitrus to Oran; Difficulty Desk reconnected, Easy prompt
proven live; Misty driver win 14 turns, 1 completed attempt,
sim 78.0%; Koga untouched; segmented proof, not a continuous
playthrough. New battle-only megas BANANASAUR (Tropiusy 369
plus BANANASAURITE, Safari Entrance ranger gift) and
HEARTTHROB (Luvdiscpop 325 plus HEARTTHROBITE, Vermilion
House1 fisher gift), held stone plus KEY STONE, battle RAM
only, stones one each. Reversible Eevee: KEY STONE cycles
Eevee/Vaporeon/Jolteon/Flareon/Espeon/Umbreon forms in battle
RAM only, no held stone; only Eevee to Vaporeon to Eevee
proven live end to end on the merged ROM; HP box display lags
while shifted and ending/switching while shifted can leave
party HP above max until healed or shifted back. Manual KEY
STONE costs the item turn, switching out loses the form.
Decisions pack (`docs/V0537-DECISIONS.md`) is recommendations
only: patch free forever, official scope B, two-mode
difficulty; picks are Git-FED's. Full detail
`docs/V0537-RECEIPT.md`, montage
`images/v0537-combined-montage.png`, index
`docs/V0537-PROOF.md`. Patch only, no ROM.

## [0.5.3.6] - 2026-12-27

Patch: `pokemon-muse-v0.5.3.6.ips`, 2,937,998 bytes, SHA256
`164a76d92b58ae30073f3b3ca3a96e0a1b739dc96bbe52e7d0ab382ea96f9e33`.
Standalone clean-to-v0.5.3.6 patch; do not stack on v0.5.3.5 or any
lane patch. Start a new game. Palette soften (48 bytes, 24 colors,
2 palette blocks): Pallet boat/Route 21 water blue to teal (17
colors; water palette global across 69 maps, surf channel and
layout untouched), Saffron garish slot toned to warm stone (4
colors, Saffron City plus Connection only), Lavender ground dusty
mauve-tan compromise (3 colors, shared slot across 72 maps; full
plum needs metatile/layout work). Balance soften (7 bytes,
trainers 415/418 only): Misty battle items Super+Super to Super
only, Starmie Lv23 to Lv22, Recover removed, Thunderbolt to Shock
Wave; Koga Hyper+Hyper to Super+Super, Full Heal kept, ace
Weezing Lv46 kept. Simulation 1500 runs per variant: Misty win
1.5% to 67.2%, Koga 54.6% to 72.4%. Segmented real-input: Koga
win in 26 turns; Misty driver-unproven (scripted attempts 4-5
still losses, sim-beatable item-heavy). 55 bytes changed vs
v0.5.3.5, 0 merge conflicts, Flips round trip byte-identical.
Includes v0.5.3.5 layout flooring fixes, Fuchsia/Cinnabar
regional proof, flooring recolor, regional PIXIE fix, five black
markets, obtainable mega stones, and story quest. Palette
montages are ROM palette/grid renders, not emulator captures; no
surf/boot test (traversal untouched by construction). Full detail
`docs/V0536-RECEIPT.md`, montages
`images/v0536-combined-montage.png`,
`images/v0536-palette-montage.png`, and
`images/v0536-balance-montage.png`, index `docs/V0536-PROOF.md`.
Patch only, no ROM.

## [0.5.3.5] - 2026-12-27

Patch: `pokemon-muse-v0.5.3.5.ips`, 2,937,970 bytes, SHA256
`9e8688f9c42aa018d00aa9ffda9d3dd0f99f0ea40cbb7b55c409403929068181`.
Standalone clean-to-v0.5.3.5 patch; do not stack on v0.5.3.4 or any
lane patch. Start a new game. Layout flooring defects fixed: Ghost
Town/Lavender floating brick (53 doorstep-pad cells to parity
ground, collision/elevation/behavior identical), black voids to
warm wood/rust (border 143 layouts, SS Anne 8, in-grid 6,585 tiles
across 128 layouts), weather seams (Route 1 RAIN to SUNNY_CLOUDS,
Saffron THUNDERSTORM to RAIN, Saffron connection SUNNY to RAIN,
Water Labyrinth DOWNPOUR to RAIN), Saffron pavement amber/burgundy,
Lavender tower/roofs deep plum/ghost violet, Game Corner and Mart
gold restored exact pre-v0.5.3.4. Fuchsia BLAZE and Cinnabar WINGED
regional variants screenshot-proven with real mGBA F12 captures.
7,459 bytes changed vs v0.5.3.4, 0 merge conflicts, Flips round
trip byte-identical. Includes v0.5.3.4 flooring recolor, regional
PIXIE fix, five black markets, obtainable mega stones, and story
quest. Pallet boat blue water NOT edited (Route 21 surf channel;
reshape needs approval plus surf/boat emulator test). Layout
montage rendered from ROM palettes/map grids, not emulator town
captures; regional montage is real F12. Full detail
`docs/V0535-RECEIPT.md`, montages `images/v0535-layout-montage.png`
and `images/v0535-regional-montage.png`, index
`docs/V0535-PROOF.md`. Patch only, no ROM.

## [0.5.3.4] - 2026-12-27

Patch: `pokemon-muse-v0.5.3.4.ips`, 2,920,820 bytes, SHA256
`e660fd7fe22c8cf2dcc547ea7c6b120128952edc654cac9d0d856abffb2244ab`.
Standalone clean-to-v0.5.3.4 patch; do not stack on v0.5.3.3 or any
lane patch. Start a new game. Flooring recolor, palette-only: 67
tileset palette blocks, 2,081 colors changed (pale cool ground to
cream, indoor mustard to rust, indoor blue rug to burgundy, last
saturated green to amber), 4,141 bytes changed vs v0.5.3.3, all
inside tileset palette blocks. No map layout, warp, trigger,
metatile, or script bytes intended to change. Includes v0.5.3.3
regional PIXIE summary fix, five black markets, obtainable mega
stones, and story quest. Saffron still gray-tan, Lavender changed
least, mustard-to-rust broad. Full detail `docs/V0534-RECEIPT.md`,
montage `images/v0534-flooring-montage.png`, index
`docs/V0534-PROOF.md`. Patch only, no ROM.

## [0.5.3.3] - 2026-12-27

Patch: `pokemon-muse-v0.5.3.3.ips`, 2,917,540 bytes, SHA256
`3e4b4fb0e081ee167cc933b75de38ff123d9361cdfbd9799502723cb6d6088da`.
Standalone clean-to-v0.5.3.3 patch; do not stack on v0.5.3.2 or any
lane patch. Start a new game. Regional fix, screenshot-proven end to
end for Pallet / PIXIE / STAR SWIFT: caught variant REMOZOOM summary
shows TYPE METAL / PIXIE, STAR SWIFT persists through catch into the
summary move list, and DRAKE CLAW showed no effect on the PIXIE
variant in battle. Fuchsia BLAZE / FLAME PUNCH and Cinnabar WINGED /
WING WHACK share the same code paths but were not screenshot-proven
here. Includes v0.5.3.2 five black markets, obtainable mega stones,
and story quest. Manual KEY STONE trigger, one stone each, black
market sequential yes/no, and simulation-only balance limits remain.
Full detail `docs/V0533-RECEIPT.md`, screenshots
`images/v0533-regional-montage.png`, index `docs/V0533-PROOF.md`.
Patch only, no ROM.

## [0.5.3.2] - 2026-12-26

Patch: `pokemon-muse-v0.5.3.2.ips`, 2,917,046 bytes, SHA256
`585355bd3f9b1e566fa1b13017b1c02a604273225f9e6aa9953461c9b7510a1a`.
Standalone clean-to-v0.5.3.2 patch; do not stack on v0.5.3, v0.5.3.1,
or any lane patch. Start a new game. Includes v0.5.3.1 black markets:
five underground dealers, stock 1/2/3/4/5, 15 one-time hard Pokemon
(KANGAMAMA; CHANSEYZO, TAUROSZOOM; PINSIREX, KABUTOPOP, AERODACTO;
LARVIPOP, FEEBASPOP, BAGONPOP, ABSOLZOOM; MEWZILLA, CELEBIPOP,
JIRACHIPOP, LATIASZOOM, LATIOSZOOM), sequential yes/no offers, not a
shop menu. Mega stones obtainable in normal play: KEY STONE Pewter
Museum, BLASTOISINITE Cerulean Gym, VENUSAURITE Celadon Gym,
CHARIZARDITE Cinnabar Gym, one each per save; manual KEY STONE battle
bag trigger costs the item turn. Story quest screenshot-proven
(Jenny, professor recording, evidence not enough, Mewtwo scapegoat).
Regional move/type display unproven; balance simulation only, not a
human playthrough. Full detail `docs/V0532-RECEIPT.md`,
`docs/V0531-BLACKMARKET-RECEIPT.md`, screenshots `images/v0532-*.png`,
`docs/V0532-PROOF.md`. Patch only, no ROM.

## [0.5.3] - 2026-12-26

Patch: `pokemon-muse-v0.5.3.ips`, 2,908,742 bytes, SHA256
`984a039449ead9e6ba5035c2ad8cf4260a784bc46be985fa7e825092e20d1fea`.
Standalone clean-to-v0.5.3 patch; do not stack on v0.5.2 or any lane
patch. Start a new game. Seven lanes merged on v0.5.2, 2,112,945 bytes
changed vs v0.5.2, Flips round trip byte-identical: dialogue/maptext
(urban classes, 155 names, town/gym culture, police quest, 119 texts
shortened, autumn Town Map/Fly), art (back/shiny/party-icon sprites
25/25, 20 item icons), balance (+12%, cap 92, simulation only), starter
megas (battle-only, KEY STONE manual trigger, stones not obtainable in
normal play yet), mart/daycare (12 Mart upstairs volunteer centers,
Cerulean daycare), regional variants (Pallet/Fuchsia/Cinnabar, 25%
roll, palette + headband; move/type display unproven), story (Black
Rocket, professor recording, police evidence-not-enough, Mewtwo
scapegoat; quest panels not each screenshot-proven). Black market lane
NOT included: its free-space claim collides with regional data,
rebuild planned as v0.5.3.1. Full detail `docs/V053-RECEIPT.md`,
screenshots `images/v053-*.png`, `docs/V053-PROOF.md`. Patch only,
no ROM.

## [0.5.2] - 2026-12-26

Patch: `pokemon-muse-v0.5.2.ips`, 1,706,219 bytes, SHA256
`4fefa55754954cb9a189151a3dbf0c5b61717a2a7c173e7623f1cef07f15f143`.
Standalone clean-to-v0.5.2 patch; do not stack on v0.4, v0.5, or
v0.5.1. Diff vs v0.5.1 internal 134,648 bytes, Flips round trip
byte-identical in builder. Real MUSE PHONE 3x3 app grid (MAP, BANK,
DELIVERY, RIDES, WEATHER, NEWS, MSGS, GYM, CAMERA), FAIRY renamed
PIXIE (21 text replacements, pill redrawn), 25 Muse4 front sprites
(DRONIVER + 24 evolutions), 13 modern item icons, 10 Kanto towns
tinted by culture accent, Black news, 7 houses converted to police
HQ/substation, Black Rangers station and worship halls (16 NPCs,
50 texts, 46 scripts). Carries v0.5.1 below. Full detail
`docs/V052-RECEIPT.md`, screenshots `images/v052-*.png` and
montages, `docs/V052-PROOF.md`. Patch only, no ROM.

## [0.5.1] - 2026-12-26

Patch: `pokemon-muse-v0.5.1.ips`, 1,611,698 bytes, SHA256
`e3958df6da01e6402bc917a30e0feb0cf1cb38c5aae9bdb6ee8685de0b392cae`.
Local patch, superseded by v0.5.2, no separate repo release.
Pokedex expanded 387 to 411 (new evolutions No.388-411, No.??? fixed),
autumn/Thanksgiving palette, 3,999 colors. Detail
`docs/V051-RECEIPT.md`. Patch only, no ROM.

## [0.5] - 2026-12-26

Patch: `pokemon-muse-v0.5.ips`, 1,582,030 bytes, SHA256
`f7b12772c39af57270c7bf62b494dc3c23daba813a8c6dd5d2d4874ec17dc9db`.
Standalone clean-to-v0.5 patch; do not stack on v0.4. Ten lane patches
merged on v0.4, 216,443 bytes changed vs v0.4. 24 new evolutions
(SIRLEEKS through DOOMWING), every evolution level-only and easier,
damaging Fairy moves live, DRONIVER Pokedex No.387, Pallet-Cinnabar boat,
5 banks, 19 Center upstairs MUSE HUB floors, signs removed, badges and
status words renamed, modern phone/items/classes/fast travel/jobs,
unique underwater/pond/mountain battle backgrounds, held items,
Game Corner and Safari modernized, evolution-item shops. Full detail in
`docs/V05-RECEIPT.md`, screenshots in `images/v05-*.png` and
`docs/V05-PROOF.md`. Patch only, no ROM.

## [0.4] - 2026-12-26

Patch: `pokemon-muse-v0.4.ips`, 1,426,713 bytes, SHA256
`3b30a3830b6034b90b4d65af3953e4e71aad3f225db2ec8b92cf6d05bc4d474a`.
Renamed from CrazyRed to Pokemon Muse. Title screen POKE-META VERSION,
version #2, the Metaverse built backwards. Black dystopian future with
Blacks and browns as the majority. 43 lane patches merged; full detail in
`docs/V04-RECEIPT.md`, screenshots in `images/v04-*.png` and
`docs/V04-PROOF.md`. Known limits: DRONIVER has no Pokedex page, damaging
Fairy moves do not work yet, badge names not renamed, merged gym interior
capture still owed. Patch only, no ROM.


## [0.3] - 2026-12-25

Patch: `pokemon-firered-all-text-combined-v0.3.ips`, 431,364 bytes, SHA256
`add20604440505885d73e8d2f67236ba7e8a2de11a919301f2c690eb61e1ce17`.

### Added

- Slot graphics (1 IPS record, 2,006 bytes merged).
- Renamed type pills graphics (131 IPS records, 2,025 bytes merged).

### Changed

- Batch 10B ending polish applied at 497 existing entry offsets: distinct
  final sentences rose from 120 to 617, and the most repeated final sentence
  fell from 105 occurrences to 5. Sweep overlays were not re-applied at those
  offsets (90 sweep rows polish-protected), so polished text keeps the sweep
  renames.
- 21 residual fixes from the v0.2 screenshot proof, including the intro
  speaker rename to DR. CHAOS, lab POKE BALL mentions corrected to MON BALLS,
  and old type words corrected to the renamed types in ability, move, and
  item descriptions.
- Applied in place rose to 9,422 entries and repointed strings fell to 152
  (164 pointer updates, 2,312 free-space bytes used), because the polished
  SEA INCENSE description now fits its budget in place.
- 410,109 bytes changed against the clean base; 7,909 IPS records.

### Verified

- Header complement pass (0x68).
- Flips round trip on a fresh clean copy: byte-identical to the internal
  build.
- Cannot-apply count: 0.

Full accounting: `docs/COMBINED-V0.3-REPORT.md`. Screenshot proof:
`docs/V03-PROOF.md`.

## [0.2] - 2026-12-24

Patch: `pokemon-firered-all-text-combined-v0.2.ips`, 426,696 bytes, SHA256
`8afb0af69cb3397cccd929723764a1096aa128449eb9a9c5013526bacb481fad`.
First release under the CrazyRed name.

### Added

- All renames approved Dec 24, 2026: 2,026 name slots applied across species,
  items, moves, abilities, trainer classes and names, locations, natures, and
  types, plus Easy Chat vocabulary and duplicate name copies synced to the
  new names.
- Hard-coded mention sweeps so dialogue, signs, and descriptions speak the
  new names: location/type/class, species/item/move/ability, trainer, and
  NPC/region/preset rows merged per offset so no string is written twice.
- Unused and leftover text rewritten, including Japanese leftovers and
  placeholder slots; decoration entries renamed.
- CRAZYRED VERSION title-screen graphics (1 IPS record, 6,489 bytes merged).
- Repointing to free space for strings that outgrow their original budget:
  153 strings, 165 pointer updates, 2,396 free-space bytes used.

### Changed

- Final merged entries rose to 9,732, with 9,421 applied in place and 158
  already identical to the clean segment.
- Dialogue polish to cut exact-duplicate lines on the worst surfaces.
- All 15 v0.1 string collisions resolved by identifying the owning string at
  each offset; the losing duplicate or fragment rows are not written.

### Verified

- Header complement pass (0x68).
- Flips round trip on a fresh clean copy: byte-identical to the internal
  build.
- Cannot-apply count: 0. 406,838 bytes changed against the clean base;
  7,775 IPS records.

## [0.1] - 2026-12-24

Patch: `pokemon-firered-all-text-combined-v0.1.ips`, 375,942 bytes, SHA256
`20c5c060d33092c78666c4535e923b2a719a3b0c7e28efab4f9c990c96f1ab9a`.

### Added

- First combined all-text build: 6,560 unique string writes applied in place
  from 8,159 parsed source rows, covering the Crazy Oak intro, regional
  dialogue batches, battle and system text, Pokedex categories and
  descriptions, and item, move, and ability descriptions.
- 372,073 bytes changed against the clean base; 5,989 IPS records.

### Known limitations

- 15 string collisions skipped whole where source rows overlapped (resolved
  in v0.2).
- Name tables (Batch 10C names) not yet applied; decision pending at build
  time (applied in v0.2).
- No title graphics or renames yet.

### Verified

- Header complement pass (0x68).
- Flips round trip on a fresh clean copy: byte-identical to the internal
  build.
- Validation failures: 0. Every applied string encoded within its live
  budget.
