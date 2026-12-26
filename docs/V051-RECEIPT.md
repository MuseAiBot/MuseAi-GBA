# Pokemon Muse v0.5.1 Receipt

Date: 2026-12-26 EST. Patch only, no ROM delivered or attached, ever.
Item 5 evolutions dex expansion + autumn/Thanksgiving color scheme.

## Deliverable

- Patch: `deliver/pokemon-muse-v0.5.1.ips`, 1,611,698 bytes,
  SHA256 `e3958df6da01e6402bc917a30e0feb0cf1cb38c5aae9bdb6ee8685de0b392cae`
- Apply to clean FireRed (USA) v1.0 only, 16,777,216 bytes,
  clean SHA1 gate `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc` PASS.
  Standalone clean-to-v0.5.1 patch; do not stack it on v0.4 or v0.5.
- Flips round-trip: clean + `pokemon-muse-v0.5.1.ips` reproduces the
  internal v0.5.1 build byte-identical (`cmp` clean in builder).
- Diff vs v0.5 base (SHA1 `d53702660c1907c7ed9eaf2860a51bd41457d428`):
  28,739 bytes. Free-space claim `0xA10000`-`0xA1585C`.
- Builder: `work/v051/build_v051.py`, accounting `work/v051/build-report.json`.
- Start a new game recommended, same as v0.5.

## Dex expansion 387 -> 411 (No. ??? fixed)

- Species 253-276 now National Dex 388-411: SIRLEEKS 388, TWINGUARD 389,
  GUILLOTINA 390, STAMPEDE 391, LAGOONARA 392, FOSSILFURY 393,
  DREAMFEAST 394, BOREDRAGON 395, SPIKEBYTE 396, BASTIONBUG 397,
  HORNICANE 398, REEFLORA 399, PARCELJET 400, RAZORWING 401,
  ORBANTLER 402, GRAFFITAIL 403, BELLBUSTER 404, GEMGREMLIN 405,
  TWINMAW 406, EMBERFORGE 407, VERTIGOPAW 408, SCARCLAW 409,
  VENOMBLADE 410, DOOMWING 411. DRONIVER stays 387.
- Entry table relocated, 412 entries (0-411), 8 pointers repointed.
  Category + description text from the prepared v0.5 dex structs;
  height = base species x1.2, weight = base x1.5 (SIRLEEKS 1.0 m/22.5 kg,
  DOOMWING 1.4 m/70.5 kg), scale/offset fields copied from base species.
- Order tables rebuilt for all 411: alphabetical by current species name,
  type by current primary/secondary type, weight and height sorted by
  entry values. 4 pointers repointed.
- Count bounds: GetNationalPokedexCount + 4 DexScreen loop literals
  386 -> 410, list allocation 194 -> 206 (x16), max_n code
  add 255 + add 5 (151 + 260 = 411), GF header pokedexCount 387 -> 411.
- Save flags fit without layout change: 52-byte seen/owned arrays hold
  dex 411 at byte 51. HasAllMons bound unchanged on purpose: the 25 new
  species are not diploma-required, same as DRONIVER.
- Summary now shows real numbers (SIRLEEKS No.388 screenshot), dex list
  ends No.411 DOOMWING, entry page readable (DOOM POKEMON, 4'07",
  155.4 lbs, description). National Dex must be enabled, same as DRONIVER.
- Limits: habitat/category pages do not include the 25 new species;
  area map on new entry pages is blank (no encounter-area data added);
  dex list text still yellow on striped rows, hard to read (pre-existing);
  catch/evolve registration flow not separately screenshot-proven,
  flags were set in the proof savestate (disclosed below).

## Autumn / Thanksgiving palette

Green tired, replaced: orange, amber, gold, burgundy, brown, cream.
Green/teal/cyan and magenta/violet saturated colors remapped by
lightness (cream/gold light, amber/orange mid, burgundy/brown dark)
in:

- All 67 tileset palette blocks (primary general/building + every
  secondary town/interior/gym/Sevii block located by decomp .pal match):
  3,380 colors. Grass, trees, roofs, windows, interior walls/floors.
- UI palettes: window/textbox frames, summary bg/text/HP-EXP, battle HUD
  and HP/status, font accent palettes, party menu and bag palettes
  (LZ77 streams decompressed, recolored, relocated, repointed),
  shop buy-menu frame palette (LZ, relocated), battle textbox palettes
  (LZ, 5 pointers repointed).
- Battle background palettes: all 20 terrain entries, LZ palettes
  recolored and relocated.
- Total 3,999 palette colors changed.

Kept on purpose: blue water, warm red/orange/yellow already autumn,
species/trainer sprite palettes (not recolored), HP/status meaning
colors only shifted where green/magenta. Mart blue roof kept blue
because the Viridian pond tile shares those palette indices.

## Screenshot proof (mGBA F12 core capture, visually read)

Folder `proof/v051/`, montage `v051-montage.png` (1440x1032, labeled):

- `v051-01-town-pallet.png`: Pallet Town gold roof, brown trees, cream paths.
- `v051-02-route1.png`: Route 1 autumn rain, brown tall grass and trees.
- `v051-03-battle.png`: wild battle, amber/brown city background, gold HUD.
- `v051-04-summary-sirleeks.png`: summary SIRLEEKS No.388, gold/burgundy UI.
- `v051-05-party.png`: party of 6 new evolutions, navy/burgundy/orange UI.
- `v051-06-dex-list-end.png`: dex list No.403-411 with types.
- `v051-07-dex-doomwing.png`: No.411 DOOMWING entry page.
- `v051-08-interior-lab.png`: lab interior gold/brown bookshelves.
- `v051-09-shop-interior.png`: department store interior gold/brown.

All 240x160, pixel-checked non-black 47.5-100% (interiors have black
border by map design). Access disclosures: proof savestate party of
6 new evolutions Lv50, National Dex enabled, dex 387-411 seen/caught
set in all anticheat copies (test-only RAM edit); town/route shots
after a lab enter/exit map reload because a loaded savestate carries
stale palette RAM; shop interior shot from a department-store
savestate after a floor change. Shop buy-menu list itself was not
captured this run; shop frame palette is byte-verified in the builder
report. No test-warp bytes are in the delivered patch.
