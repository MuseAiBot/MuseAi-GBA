# Pokemon Muse v0.5.3.9

![Purple Charizard cover, POKE-META VERSION title screen](images/cover-purple-charizard.png)

Also called PokeMuse. Short name: PK-Ai.

Title screen: POKE-META VERSION. This is version #2, the Metaverse built
backwards.

Pokemon Muse is a Black dystopian future rebuild of Pokemon FireRed (USA).
Blacks and browns are the majority of the cast. The world is dark, vivid,
modern, and corporate neon. Text, people, clothes, species, types,
learnsets, sprites, buildings, interiors, weather, encounters, trainers,
gyms, shops, prices, gifts, and interfaces were rebuilt as one game, not
as a light reskin.

**Patch only. No ROM is included or delivered, ever.** You supply your own
clean copy of the game and apply the IPS patch to it.

## What you need

- A clean, unedited Pokemon FireRed (USA) v1.0 ROM image, 16,777,216
  bytes, SHA1 `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`. If your copy does
  not match this SHA1 exactly, the patch was not built for it. Do not
  apply it.
- The patch file for v0.5.3.9, 2,990,430 bytes, SHA256 c11ab802a41ced12ecfd8ea556fed4889103ecd40d3dcf15e9ca6e8197689c1f.
  Standalone clean-to-v0.5.3.9 patch. Do not stack it on v0.5.3.8,
  v0.5.3.7, or any earlier version or lane patch. The dystopia-only
  v0.5.3.8 patch (2,977,496 bytes, SHA256 9d3c63a684b350fd0b9f176e2e8cc2424a963f607bb411f7e840cd96a4dfcfbb) is also in
  `patch/` and in its own release; it is standalone too, and the
  two patches do not stack on each other.
- Floating IPS (Flips) or any IPS patcher.

## How to apply with Flips

1. Verify your ROM SHA1 matches the value above.
2. Open Flips, choose Apply Patch, select the v0.5.3.9 IPS patch, then select
   your clean ROM. Save the result as a new file. Never patch over your
   only clean copy.
3. **Start a new game.** Do not load a save made on the unpatched game or
   on an older version of this patch. Renamed species, items, locations,
   box terms, and changed species data can show mixed or broken results
   in an old save.
4. The title screen should read POKE-META VERSION, with a purple
   Charizard on a green, red, and pink background. That is your first
   proof the patch applied.

## The world

- Black dystopian future. Blacks and browns are the majority.
- Every character carries varied brown skin tones and vivid modern
  clothes. Dyed hair is part of the look.
- Dark UI everywhere: battle, menus, summary, Pokedex, Trainer Card,
  shop, and PC storage.
- Towns, buildings, houses, gyms, and interiors carry their own neon
  identities. Nature colors stay readable so grass, water, trees, sand,
  and rock still read as themselves.
- Weather is alive. Rain, fog, snow, shade, sandstorm, volcanic ash,
  downpour, and thunderstorms move across the map.
- Filler is cut. Signposts are gone. Pointless NPCs are mostly gone.
  Anyone who gives an item, heals, sells, guards, battles, or moves the
  story stayed.

## Features, with exact counts

### Text: the full rewrite carried forward

- 9,732 final merged text entries from the v0.3 all-text build: 9,422
  applied in place, 152 repointed to free space with 164 pointer updates,
  158 already identical to the clean segment, cannot-apply 0.
- Master inventory behind it: 12,389 strings. Rewritten 8,514, kept
  identical after review 1,592, excluded false positives with proof
  2,283, decision-pending 0, truly untouched 0.
- Dialogue for every region, Pallet through the Elite Four and the Sevii
  Islands, plus script-bank strings. Battle text 515 rows. System and
  menus 1,198 rows. Help, Fame Checker, Teachy TV, and shared clerk text
  648 rows.
- Pokedex: 386 entries, new category and 3-line description each.
- Descriptions: 307 items, 354 moves, 78 abilities, 58 TM/HM descriptions
  shared with moves and written once.
- Names renamed: 2,026 name slots. Trainer classes 107, trainer names
  643, locations 109, natures 25, types 17, species 386, items 307,
  moves 354, abilities 78. Plus 25 Easy Chat vocabulary copies and 227
  duplicate name copies synced to the new names.
- Hard-coded old-name mentions swept from dialogue, signs, and
  descriptions: location, type, and class 736 rows; species, item, move,
  and ability 854 rows; trainers 357 rows; NPCs, regions, and presets
  121 rows.
- Examples: BULBASAUR to BULBAZILLA, PIKACHU to PIKABOOM, MASTER BALL to
  BOSS BALL, POKE BALL to MON BALL, POTION to HEAL JUICE, RARE CANDY to
  LEVEL CANDY, PALLET TOWN to PANIC TOWN, PROF. OAK to DR. CHAOS, TEAM
  ROCKET to ROCKET GANG, KANTO to KRAZO.
- Type names renamed and type pills redrawn: BORING, BLAZE, SPLASH,
  LEAFY, ZAPPY, STONE, EARTH, FROSTY, WINGED, BRAWL, SPOOKY, CREEPY,
  TOXIC, PSYCHO, METAL, SHADY, DRAKE, GLITCH.
- Slot machine lettering: CREDIT to TOKENS, PAYOUT to JACKPOT.
- Status pills redrawn dark and renamed, including PAR to NUMB and BRN
  to BURN, with neon edge rings and white text.

### Title screen

- POKE-META VERSION lettering in the original title footprint.
- Purple Charizard with magenta wings and belly and an orange-pink
  flame, on a vivid green sky with a pink and red flame row and falling
  embers. PRESS START white on navy. Screenshot-proven in game.

### People: skin and clothes, everyone

- 152 trainer battle palettes edited, front and back: light brown 40,
  medium brown 37, medium-dark brown 41, dark brown 34. Clothes
  hue-shifted vivid per trainer class.
- Trainer battle front coverage 148 of 148 classes, battle back 4 of 4.
- Intro conversation portraits for Oak, Red, Leaf, and the Rival edited.
  Overworld player and NPC groups edited with matching reflection
  palettes, covering gym leaders, Elite Four, Giovanni, Lance, Rocket
  members, clerks, nurses, fishers, hikers, sailors, bikers, scientists,
  channelers, swimmers, and every other NPC type.
- Main cast distinct: Red medium brown with magenta hat and shirt, teal
  jeans, lime bag. Leaf light brown with hot pink skirt, cyan top, gold
  bag. Rival dark brown with purple shirt, cyan pants, orange accents.
  Oak, now DR. CHAOS, medium-dark brown with magenta shirt, teal pants,
  lavender coat.
- Fame Checker portraits and the Trainer Card portrait inherit the same
  skin and clothes because they reuse the same picture data.

### Species: all 386 redesigned, plus forms, plus one new species

- All 386 species redesigned: front sprite, back sprite, normal palette,
  shiny palette, party icon remap, surprise type, and learnset built as
  current moves kept plus a heritage third mix.
- Starter lines done first, in full: Bulbasaur and Ivysaur Dark/Ghost
  with Poison mix, Venusaur Dark/Flying. Charmander and Charmeleon
  Steel/Electric with Fire mix, Charizard Electric/Flying. Squirtle Rock
  with Water mix, Wartortle Rock/Dragon, Blastoise Ground/Dragon with
  Ice and Water moves.
- The rest in five batches: Gen 1 dex 10 to 151, 142 species. Gen 2 dex
  152 to 251, 100 species plus Unown 28 forms, A to Z, !, and ?. Gen 3
  dex 252 to 386, 135 species plus Castform 4 weather forms and Deoxys
  Normal and Attack frames. Total 377 species in the rest batches plus
  28 Unown forms, 3 extra Castform forms, and the Deoxys Attack frame.
  With the 9 starter-line species, that is all 386.
- Every species and form in those batches got front tiles, back tiles,
  normal palette, shiny palette, party icon remap, surprise type, and a
  learnset of current moves kept plus heritage third mix.
- Party and bag icons: all 386 species change. Icons share only 3
  palettes in the base game, so icons carry vivid palette families and
  remaps, with the 9 starter-line icons matched closely to their battle
  designs.
- Shiny rate raised from 1/8192 to exactly 1/512, 16 times more likely.
  Shiny palettes are redesigned for every species and form.
- New species DRONIVER, added without replacing any existing species.
  Internal slot 252. Electric/Flying delivery drone bird with rotor
  discs, beacon, and cardboard package. Stats HP 55, Attack 45, Defense
  50, Speed 85, Special Attack 60, Special Defense 50. Abilities Keen
  Eye and Pickup. Learnset Tackle, Gust, Quick Attack, Wing Attack,
  Spark, Thunderbolt. Found on Route 1 in slots 2 and 10, at Lv2-4 and
  Lv3-5 in the rearranged encounter table.
- Catch rates friendlier: 239 of 386 species raised. Rates already at
  100 or higher unchanged.
- Evolutions earlier and simpler: 156 changes. Level evolutions moved
  earlier, trade evolutions become level 32, trade plus item evolutions
  become level 36 with the Clamperl branches kept as trade plus item so
  both branches stay reachable. Starters evolve at 14, then 28 or 30,
  with base stats up about 7 percent.
- Moves tuned: 162 moves changed. Power up on weak moves, accuracy up
  on shaky moves, PP up on low-PP damaging moves. OHKO moves and special
  placeholder-power moves left alone.
- TM learnsets wider: 313 species, 1,084 compatibility bits added.
  Universal grants include Hidden Power, Protect, Frustration, Return,
  Double Team, Facade, Secret Power, Rest, and Attract, plus type-based
  grants across the roster. HM bits untouched.

### Battle backgrounds

- New generated scenes, not palette recolors of the originals. Grass is
  a modern park with skyline and trees. Long grass is a sunset route
  with road and lamp posts. Sand and water are a beach. Cave is a subway
  tunnel. Building, plain, link, gym, and leader battles are a city
  street at night with lit towers. Indoor and Elite Four rooms carry
  their own dark modern scenes.

### Buildings, houses, and interiors

- Buildings and houses recolored across every town, city, and island:
  Pallet, Viridian, Pewter, Cerulean, Vermilion, Lavender, Celadon,
  Fuchsia, Saffron, Cinnabar, Indigo Plateau, One Island through Seven
  Island, and the island harbors.
- 41 tileset palette blocks audited and recolored: 2 primary, 5 towns A,
  5 towns B, 4 Sevii and harbor, 25 building interiors. Center roofs
  violet-magenta, Mart roofs electric blue, Gym roofs vivid orange, cream
  walls, teal and amber doors, with a distinct identity per town.
- Interiors rebuilt inside their borders: about 258 maps covered across
  five batches, 10,096 tiles changed counting overlaps. 38 Centers, 12
  Marts, 5 Labs, 21 generic houses in batch 1 alone, plus department
  store, condominiums, Silph Co, Game Corner, Pokemon Tower, Pokemon
  Mansion, Safari Zone buildings, Pokemon League, Hall of Fame, Power
  Plant, SS Anne, Cable Club, Trainer Tower, Network Center, Rocket
  Warehouse, harbors, and special houses.
- Carpet lanes from door to counter, two-tone checker identity floors,
  guided path stripes, symmetric plants, tidied debris. Warps, triggers,
  NPC positions, gifts, clerks, nurses, and leaders stay functional and
  exact. Collision and elevation preserved per tile, except gym potted
  plants, verified walkable.
- All 8 gym interiors rearranged with modern dystopian corporate neon
  themes, leader platforms, and decor: rugs, medallions, inlays, statue
  trim, potted plants. 172 gym decor tiles. Every gym puzzle stays
  exact: Vermilion cans and gate, Celadon cut trees, Fuchsia invisible
  walls, Saffron 33 teleport pads, Cinnabar quiz doors, Viridian spin
  slides landing identical.
- Pallet Town floor restored to the clean original layout. The rejected
  rearranged floor is gone.

### Weather: 40 maps changed

- 40 maps changed, one weather byte per map, nothing else touched.
  Indoor and underground maps untouched. Pallet Town stays clear sunny.
- Final counts across all 425 maps include rain 11, thunderstorm 2,
  downpour 1, fog horizontal 25, fog diagonal 3, shade 12, snow 2,
  sandstorm 2, volcanic ash 3, sunny with clouds 5, sunny 30.
- Examples: Route 1 rain, Cerulean City rain, Lavender Town fog,
  Cinnabar Island volcanic ash, Four Island snow, Indigo Plateau snow.

### Trainers and gyms: harder, leaner

- Trainer party scaling: 540 multi-mon parties processed, 540 changed,
  540 of 540 compliant with max level 100. Parties sorted ascending with
  the ace last. First level stays near the original progression, then a
  constant increment climbs inside the party. 43 parties reordered,
  1,019 level bytes changed. Elite Four, Champion, and named late
  trainers run stronger, with aces at 97 to 100.
- Gyms cut in half and raised: non-leader gym trainers 41 down to 18
  remaining, 23 removed, all 8 leaders kept. Remaining gym trainers and
  leaders raised plus 50 percent, rounded, capped at 100. Example:
  Brock Nosepass and Onix at 18 and 23. Blaine ace Arcanine at 100.
  Sabrina ace Alakazam at 100. Koga ace Weezing at 100.

### Wild encounters: 2,176 slots rearranged

- 132 encounter header entries, 124 unique maps, 227 tables, 2,176
  slots. Slots changed: 2,175 of 2,176. Species moved to a different
  slot: 1,077.
- Every slot level range spans 2 to 5 levels: 2,176 of 2,176 verified.
  Span counts: 2 levels on 342 slots, 3 on 650, 4 on 716, 5 on 468.
- Species order rearranged by strength inside each habitat table:
  weakest in common slots, strongest in rare slots. Habitat species
  pools retained exactly per table, so version exclusives, Safari pools,
  Unown chambers, and Altering Cave sets stay logical. No legendary in
  any wild table before or after.
- Encounter rates, slot counts, Safari mechanics, and scripted or static
  encounters untouched.

### Shops, prices, and gifts

- Shops rebuilt: 23 shop lists, each town different, with sensible stock
  by town and stage. Celadon Department Store floors split into items,
  TMs, stones, X items, and vitamins.
- Double prices: 242 priced item slots doubled from the rebuilt economy
  values, cap 99,999, none capped. 133 zero-price slots stay 0. Sell
  prices double with the price field. Examples in renamed terms: MON
  BALL 300, HEAL JUICE 500, POISON CURE 500, SPRING WATER 500.
- Script money fees doubled too: vending drinks 500, 700, and 900. Game
  Corner coins 2,000 and 20,000. Safari Zone entry and the Magikarp
  salesman 1,000. Museum child ticket and Trainer Card printer 100.
  Trainer prize money unchanged. Game Corner coin prize costs unchanged.
- Gift items made sensible: 26 edit sites from an audit of 58 character
  gift sites. Route 1 clerk sample becomes Super Potion x3. Oak gives
  Poke Ball x10 after the parcel. The Viridian old man gives Rare Candy
  x1 instead of the Teachy TV. The Route 10 aide gives Lucky Egg instead
  of Everstone. Route 24 Rocket gives Nugget x3. Fishing record prizes
  become Net Ball x5 and Nest Ball x5. Lostelle rescue gives Rare Candy
  x1. Three Island defender gives Full Restore x3. Tunnel prospector
  gives Nugget x2. Rare Candy added total: 2 in the whole game, sparing.
- Key items and progression gifts kept exact: Oak's Parcel, Town Map,
  Coin Case, Tea, Fame Checker, Bike Voucher, Bicycle, rods, Poke Flute,
  Silph Scope, Lift Key, Master Ball, tickets and passes, Meteorite,
  Ruby, Sapphire, fossils, and all six HMs. Gym leader TM rewards kept
  as badge identity rewards.

### Signposts removed: 132

- 132 standalone outdoor signpost tiles removed across 57 layouts and 56
  maps: 96 silver town and route signs, 24 brown wooden trainer-tips
  signs, 4 Route 17 notice posts, 2 Saffron trainer-tips posts, 6 cave
  instruction posts.
- Each sign tile replaced with its surrounding floor, so grass stays
  grass and path stays path. 8 signs in fence or wall lines replaced
  with the same barrier, so no shortcut opens. Warps, triggers, NPCs,
  and scripts unchanged.

### Filler NPCs cut: 226 of 301

- Object events audited on all maps: 1,648 across 425 maps. Pure-dialogue
  filler with no state or function: 301 across 139 maps. Removed: 226,
  which is 75.08 percent of filler. Filler kept: 75, wanderers first, so
  towns stay alive. Maps edited: 139.
- Essential object events preserved exact: 1,347. That includes 538
  hide-flag story objects, 441 trainers, 130 functional command NPCs,
  112 staff and guard posts, and every item giver. Anyone who gives an
  item is not pointless, and every item giver stayed.
- Removal only opens the NPC tile, so no route can become blocked.
  Reachable walkable tiles after removal are a superset of before on all
  139 edited maps.

### Interfaces: summary, shop, PC

- Summary interface redesigned on all 4 pages: info, skills, moves, and
  moves detail. Violet header, near-black indigo sprite box, magenta and
  indigo info stripes, teal trainer memo zone, plum move cards, neon
  green HP bar, cyan EXP bar, pink and cyan move cursor. 18 asset
  regions edited, text positions exact. All 4 pages screenshot-proven.
- Shop interface dark and vivid: buy list on dark navy with orange,
  magenta, and cyan borders, dark money box, quantity window, bag count
  window, clerk dialogue, and sell bag. Prices untouched by the interface
  work, doubled values preserved. 5 shop screens screenshot-proven.
- PC interface modernized and dark: 19 strings rewritten. Withdraw is
  DOWNLOAD POKEMON, deposit is UPLOAD POKEMON, move is SYNC POKEMON,
  item move is MOVE FILES, exit is LOG OUT, box is FOLDER, storage is
  your CLOUD account, items are FILES, mailbox is INBOX. Interface,
  party menu, cursor, and all 16 wallpaper palettes recolored dark
  vivid: forest, city, desert, savanna, crag, volcano, snow, cave,
  beach, seafloor, river, sky, stars, Pokecenter, tiles, simple.
- Dark UI lanes under all of it: battle, menus, status icons, summary
  and Pokedex, and system screens.

### v0.5.3.9: dystopia plus survival (v0.5.3.8 dystopia inside)

Two releases in one step. v0.5.3.8 is the dystopia build;
v0.5.3.9 is dystopia plus survival and is the current version.
Both are standalone clean FireRed (USA) v1.0 patches; do not
stack them on each other or on v0.5.3.7. Start a new game.
27,923 bytes changed vs v0.5.3.7, 0 merge conflicts, Flips round
trip byte-identical for both patches. Everything from v0.5.3.7
is included.

- v0.5.3.8 dystopia, existing interiors only: TV, radio, book,
  sign, and NEWS texture (Black News archive, curfew, drones,
  civic banks, volunteer centers), a police rejection loop plus
  community archive copies (Center, Mart, bank, daycare,
  Rangers, HQ), the Gary witness arc plus the Game Corner,
  Hideout, and Silph money trail, a Mansion journal and Cerulean
  Cave Mewtwo alibi timestamps, gym testimony nodes 1 to 8, and
  an Elite Four archive clerk. Mewtwo is the scapegoat, not the
  controller. The evidence is concrete: payments, forged orders,
  planted evidence, copies preserved by neighbors.
- v0.5.3.9 survival: 4 campfires (Route 25, 10, 12, 18; rest
  heal plus save prompt), 3 police checkpoints (the first is a
  free first-night lesson, then badge ID, a 500 fine, and an
  inspection battle), Rocket night ambushes on Route 3, 12, and
  20 that progress (first a weak lesson at Lv10, later Lv50 to
  52), and a safe house with rent (Celadon landlord, 5000
  deposit, 1000 rent every 5 rests; overdue locks the heal only,
  no softlock). An optional same-save hardcore toggle sits at the
  Pallet Difficulty Desk (whiteout tax); it is a desk toggle you
  can ignore, not a selling point. No phone, gear, or food and
  hunger systems. FireRed has no clock, so night progression is
  flag, badge, and counter based, and the dialogue says so.
- Proof: `images/v0539-combined-montage.png` (locked purple
  Charizard cover, dystopia TV archive, Jenny not-enough, gym
  testimony pay stub, Gary Silph payment, Mewtwo journal
  July 10 18:02, campfire rest, checkpoint first-night lesson,
  BLACK ROCKET NIGHTGOON battle, safe-house rent). Full detail:
  `docs/V0538-V0539-MERGE-RECEIPT.md`, index
  `docs/V0539-PROOF.md`.

### v0.5.3.7: Eevee form shift, BANANASAUR and HEARTTHROB megas, Lavender plum

Five lanes merged, 37,128 bytes changed vs v0.5.3.6, Flips round
trip byte-identical. Everything from v0.5.3.6 is included.

- Palette: water teal strengthened one more step everywhere
  (main `#388898` to `#309888`). Lavender Town ground is now
  ghost-plum, Lavender-only (cloned metatiles plus secondary
  palette slot 7, now in use), replacing the v0.5.3.6 dusty
  compromise. Traversal asserted identical cell by cell
  (collision/elevation/behavior, warp cells byte-identical).
  Pewter and Viridian control renders pixel-identical. Lavender
  proof is ROM renders plus asserted traversal identity plus
  boot; no emulator walk into Lavender Town this round. Small
  tan slivers remain at some cliff/tree bases in Lavender
  (uncloned edge metatiles).
- Balance: Misty Starmie held item Sitrus to Oran (1 byte).
  Difficulty Desk reconnected (Pallet lady script pointer
  restored), Easy prompt proven live. Misty driver WIN proven
  on the lane (14 turns, 1 completed attempt; sim 78.0% for the
  prepared party). Koga untouched. Balance proof is segmented,
  one prepared party, scripted driver, not a continuous
  playthrough and not a human hand.
- Two new battle-only mega forms via held stone plus KEY STONE,
  with move/name/ability/type/stat swaps in battle RAM only:
  BANANASAUR (Tropiusy 369 plus BANANASAURITE) and HEARTTHROB
  (Luvdiscpop 325 plus HEARTTHROBITE). Stones are one-time
  gifts (Safari Entrance ranger, Vermilion House1 fisher).
  Merged-ROM live regression drove Tropius BANANASAUR through
  the merged handler with exact expected stats/moves; Luvdisc
  HEARTTHROB was proven on its lane.
- Reversible Eevee: KEY STONE in battle cycles the Eevee line
  Eevee to Vaporeon to Eevee to Jolteon to Eevee to Flareon to
  Eevee to Espeon to Eevee to Umbreon to Eevee, battle RAM
  only, party species never written, no held stone needed.
  Only Eevee to Vaporeon to Eevee is proven live end to end on
  the merged ROM (sprite, stats, ability, types, party HP
  128/130 after shift-back, summary normal). The other four
  shifts use the same code path and form table but were not
  each driven live.
- Decisions pack (`docs/V0537-DECISIONS.md`, recommendations
  only, picks are Git-FED's): patch free forever, never sell
  ROM/patch/builds; sell only what Git-FED owns (original
  guide/art, subscription perks on his one shop). Official
  scope B recommended (polish plus one bounded content batch,
  then declare official; evidence-archive story batch
  recommended inside B). Difficulty two-mode (Story default,
  opt-in Hard from items/AI/status/berries/ace movesets, no
  level inflation).
- Proof: `images/v0537-combined-montage.png` (locked purple
  Charizard cover, boot title, KEY STONE description, palette
  renders, Misty win plus Difficulty Desk, BANANASAUR and
  HEARTTHROB, gifts, Eevee forms sheet, merged Eevee shift
  there and back, party after, mega regression, summary).
  Full detail: `docs/V0537-RECEIPT.md`, index
  `docs/V0537-PROOF.md`, decisions `docs/V0537-DECISIONS.md`.

### v0.5.3.6: palette soften, Misty and Koga softened

- Pallet boat / Route 21 water softened blue to teal (primary/
  general slots 4+6, 17 colors, e.g. `#4878d8` to `#388898`).
  Still clearly water, wave shading intact, surf channel,
  blockers, and layout untouched. The water palette is global
  (69 maps), so teal is consistent everywhere; Vermilion and
  Pewter controls checked.
- Saffron saturation verdict: garish. secondary/saffron_city
  slot10, 4 colors toned to warm stone (e.g. `#d89868` to
  `#c8a078`). Shared only by Saffron City and Connection.
- Lavender ground compromise: there is no Lavender-only ground
  slot (shared primary/general slot0, 72 maps). 3 colors to
  dusty mauve-tan (e.g. `#c8a058` to `#b8a070`); Lavender reads
  ghost-dusty against plum roofs, Pewter and Viridian controls
  still warm. A full plum ground needs metatile/layout work,
  out of palette scope. A stronger variant was render-tested
  and rejected (gray-washed every town).
- Palette total: 48 bytes, 24 colors, 2 palette blocks only.
  No layout, warp, blocker, metatile, script, species-name,
  trade, or Pokedex changes. Palette renders are ROM palette/
  grid renders, not emulator captures; no surf/boot test
  (traversal untouched by construction).
- Misty softened (trainer 415): battle items Super+Super to
  Super only; Starmie Lv23 to Lv22, Recover removed,
  Thunderbolt to Shock Wave (60bp, never misses; Psychic,
  Water Pulse, and Sitrus kept). Heal cuts alone lost 3
  segmented tests; the binding wall was the speed plus OHKO
  race, and Shock Wave lets counters survive one hit and
  answer.
- Koga softened (trainer 418): Hyper+Hyper to Super+Super
  (Full Heal kept). Party, levels, moves, and status
  untouched, ace Weezing Lv46 kept.
- Balance evidence: simulation, 1500 runs per variant, same
  prepared parties: Misty win rate 1.5% to 67.2% (4.78 items
  avg, 1.97 alive); Koga 54.6% to 72.4% (8.10 items, 2.21
  alive). Segmented real-input test: Koga WIN in 26 turns,
  Full Heal x2 plus Hyper x2 (was a loss in 34 turns, 13
  items). Misty on the shipped build is driver-unproven:
  scripted driver attempts 4-5 were still losses (driver
  item/bag fumbles, no status or heal-before-ace human
  lines); the sim says beatable, item-heavy. Next lever if
  wanted: Sitrus to Oran or remove the last Super Potion, at
  the cost of an easier human fight. Not gutted further to
  fit the driver.
- Changed vs v0.5.3.5: 55 bytes (palette 48 + balance 7),
  0 merge conflicts. Flips round trip byte-identical.
  Everything from v0.5.3.5 is included: layout flooring
  fixes, Fuchsia/Cinnabar regional proof, flooring recolor,
  regional PIXIE fix, five black markets, obtainable mega
  stones, story quest.
- Proof: `images/v0536-combined-montage.png` (locked purple
  Charizard cover, palette before/after, balance frames),
  `images/v0536-palette-montage.png` (Pallet boat teal,
  Saffron warm stone, Lavender dusty ground, Pewter control;
  ROM palette/grid renders, not emulator captures), and
  `images/v0536-balance-montage.png` (Misty lead Wingull
  Lv20, ace Starmie Lv22, Koga lead Seviper Lv40, ace
  Weezing Lv46, Koga win final overworld). Full detail:
  `docs/V0536-RECEIPT.md`, index `docs/V0536-PROOF.md`.

### v0.5.3.5: layout flooring defects fixed, Fuchsia and Cinnabar regional proof

- Ghost Town / Lavender floating brick fixed: 53 doorstep-pad cells
  replaced with parity ground, collision, elevation, and behavior
  identical, no warp, trigger, or object cells touched. Tradeoff:
  entrances lose the orange cue; one small brick row remains in
  the render.
- Black voids fixed: border metatile black to warm wood (143
  layouts), SS Anne black to rust (8 layouts), in-grid void tiles
  6,585 across 128 layouts, collision and elevation preserved, 1
  event void tile skipped. Black pixels: player house 2F
  13,056 to 0, SS Anne room 26,112 to 0, Mart 16,190 to 1,086,
  Pewter Gym 10,648 to 2,968.
- Weather seams fixed (4 header bytes): Route 1 RAIN to
  SUNNY_CLOUDS (Pallet stays clear; Route 1 loses early rain),
  Saffron THUNDERSTORM to RAIN, Saffron connection SUNNY to RAIN,
  Five Island Water Labyrinth DOWNPOUR to RAIN.
- Saffron pavement gray-tan to amber/burgundy; Lavender tower and
  roofs to deep plum/ghost violet (Lavender ground is shared tan,
  unchanged); Game Corner gold accents restored exact
  pre-v0.5.3.4 (23 colors), Mart shelf gold restored (4 colors),
  flooring not reverted. 81 colors, 160 bytes, 4 secondary
  palette blocks only.
- Fuchsia and Cinnabar regional variants now screenshot-proven
  (real 25% roll, mGBA F12 captures): Fuchsia REMOZOOM summary
  METAL/BLAZE, BLAZE FLAME PUNCH PP15/15, ROCK SHOTS super
  effective only via BLAZE. Cinnabar TENTAKOOL summary
  ZAPPY/WINGED, WINGED WING WHACK PP35/35, MUD IN EYES no effect
  only via WINGED. Non-variant encounters also shown. Savestate
  edits disclosed in the receipt; ROM and roll untouched.
- Changed vs v0.5.3.4: 7,459 bytes (106 + 7,193 + 160), 0 merge
  conflicts. Flips round trip byte-identical. Everything from
  v0.5.3.4 is included: flooring recolor, regional PIXIE fix,
  five black markets, obtainable mega stones, story quest.
- Proof: `images/v0535-layout-montage.png` (before/after layout,
  black-void, weather-seam, Saffron, Lavender, Game Corner, and
  Mart panels, rendered from ROM palettes and map grids, not
  emulator town captures; the Pallet boat panel shows the
  rejected edit, see limits) and
  `images/v0535-regional-montage.png` (real mGBA F12 captures).
  Full detail: `docs/V0535-RECEIPT.md`, index
  `docs/V0535-PROOF.md`.

### v0.5.3.4: flooring recolor, pale mint and white tile gone

- Palette-only tileset flooring fix. The v0.5.1 autumn recolor and
  the v0.5.2 town tint both skipped low-saturation colors, so pale
  mint/cyan ground, washed white/gray pavement, near-white indoor
  grid tile, flat blue rugs, and mustard tile survived. v0.5.3.4
  recolors them: 67 tileset palette blocks, 2,081 colors changed
  (1,127 pale cool ground to cream, 763 indoor mustard to rust, 187
  indoor blue rug to burgundy, 4 saturated green to amber).
- Changed vs v0.5.3.3: 4,141 bytes, all inside tileset palette
  blocks. No map layout, warp, trigger, metatile, script, species
  name, trade, gift, evolution, or Pokedex bytes were intended to
  change. Outdoor blue water and roofs left alone; blue recolor was
  limited to indoor tilesets.
- Proof: `images/v0534-flooring-montage.png`, 9 maps before/after
  (Pallet, Viridian, Pewter, Lavender, Saffron, Center, Mart, Game
  Corner, Lab), rendered from ROM palettes and map grids, not 9
  separate emulator town captures. Pallet mint ground is cream,
  Viridian/Pewter white pavement is tan, Center blue rugs are
  burgundy, Mart pale floor is tan/rust, Game Corner gold zigzag is
  rust/brown, Lab white tile is cream.
- Everything from v0.5.3.3 is included: regional PIXIE summary fix,
  STAR SWIFT persists, five black markets, obtainable mega stones,
  story quest. Full detail: `docs/V0534-RECEIPT.md`, index
  `docs/V0534-PROOF.md`.

### v0.5.3.3: regional PIXIE summary, STAR SWIFT persists, DRAKE CLAW immunity

- Regional fix, screenshot-proven end to end for Pallet / PIXIE /
  STAR SWIFT: a caught variant REMOZOOM Lv17 summary shows TYPE
  METAL / PIXIE and STAR SWIFT (PIXIE) PP19/20 in its move list.
  The regional move now applies at creation and again when the mon
  is given to the player, so it persists through catch into the
  party summary. In battle, DRAKE CLAW against the variant showed
  "No effect": PIXIE immunity to Dragon holds.
- Root causes fixed: the summary screen copied displayed types from
  species data and never showed PIXIE; the regional move applied at
  wild-generate time could be missing from the caught summary.
  Battle type and effectiveness already worked in v0.5.3.2 and no
  effectiveness entries changed.
- Fuchsia BLAZE / FLAME PUNCH and Cinnabar WINGED / WING WHACK share
  the same code paths and tables but were not screenshot-proven in
  this pass. Summary display replaces type2 for variants; the
  species second type is not shown for a variant.
- Everything from v0.5.3.2 is included: five black markets,
  obtainable mega stones, story quest. Changed vs v0.5.3.2: 488
  bytes. Full detail: `docs/V0533-RECEIPT.md`, screenshots
  `images/v0533-regional-montage.png`, index `docs/V0533-PROOF.md`.

### v0.5.3.2: black markets in, mega stones obtainable, story proven

- Five underground black markets, one-time hard Pokemon, stock
  1/2/3/4/5 per market (15 total): Celadon Condominiums roof room
  (KANGAMAMA Lv25, 30000); Mt. Moon B2F deep end (CHANSEYZO and
  TAUROSZOOM Lv25, 40000 each); Rock Tunnel B1F far east (PINSIREX
  and KABUTOPOP Lv30, 50000 each, AERODACTO Lv30, 60000); Pokemon
  Mansion B1F basement (LARVIPOP Lv35 80000, FEEBASPOP Lv25 80000,
  BAGONPOP Lv35 90000, ABSOLZOOM Lv35 110000); Cerulean Cave B1F
  past the guard (MEWZILLA, CELEBIPOP, JIRACHIPOP Lv50, 250000
  each, LATIASZOOM and LATIOSZOOM Lv50, 200000 each). Sequential
  yes/no offers with preview, not a shop menu. Money checked before
  the give; sold stock skipped forever on re-talk. This closes the
  v0.5.3 black-market exclusion (rebuilt in v0.5.3.1, included here).
- Mega stones obtainable in normal play, one-time gift NPCs:
  KEY STONE from the scientist in Pewter Museum 1F; BLASTOISINITE
  from the lifeguard in Cerulean Gym; VENUSAURITE from the gardener
  in Celadon Gym; CHARIZARDITE from the collector in Cinnabar Gym.
  Starter holds its stone, in battle open BAG key items and use
  KEY STONE. Battle-only form, reverts after battle, KEY STONE not
  consumed. Only the 3 starters have megas.
- Story quest screenshot-proven: Jenny HQ Black Rocket case, desk
  ledger, Salvador money trail, Axum forged orders, professor
  recording confrontation, Jenny evidence-not-enough close, Mewtwo
  scapegoat cave carving. See `images/v0532-story-montage.png`.
- Changed vs v0.5.3.1: 1,755 bytes (mega stone givers). Black market
  merge (v0.5.3.1) changed 6,286 bytes vs v0.5.3. Full detail:
  `docs/V0532-RECEIPT.md` and `docs/V0531-BLACKMARKET-RECEIPT.md`,
  screenshots `images/v0532-*.png` and
  `images/v0531-blackmarket-montage.png`, index
  `docs/V0532-PROOF.md`.

### v0.5.3: dialogue, art, megas, mart, regional, story, maptext

- Dialogue and map text: urban trainer classes, 155 names, town and gym
  culture lines, police quest text, 119 texts shortened, town culture
  banners, autumn Town Map and Fly screens (teal water, burgundy bar,
  PANIC/JACMEL labels).
- Art: back, shiny and party-icon sprites for all 25 Muse4 species
  (DRONIVER + 24 evolutions), 20 modern item icons, trainer MUST
  sprites. The v0.5.2 "fronts only" limit is closed.
- Megas: battle-only Mega forms for the 3 starters, KEY STONE manual
  trigger. (In v0.5.3 the stones were not obtainable yet; v0.5.3.2
  adds the four gift NPCs above.)
- Mart and daycare: all 12 Marts gain an upstairs volunteer center
  (move deleter, relearner, tutor); daycare woman in the Cerulean house.
- Regional variants: Pallet, Fuchsia and Cinnabar wild Pokemon can roll
  a regional variant (25%, palette + headband, no new species slots).
- Story: Black Rocket, professor recording, police evidence-not-enough,
  Mewtwo scapegoat, phone BLACK NEWS.
- Balance: trainer curve retuned +12%, capped at level 92 (simulation
  proven, not a human playthrough).
- Changed vs v0.5.2: 2,112,945 bytes. Patch is large because regional
  variant tiles are about 1.95M changed bytes of sprite data. Full
  detail and honest limits in `docs/V053-RECEIPT.md`, screenshots
  `images/v053-*.png`, index in `docs/V053-PROOF.md`. Space update
  receipt `docs/SPACE-V053-RECEIPT.md`.
- NOT in v0.5.3: the black market lane. Its free-space claim collided
  with regional variant data, so it was excluded rather than shipped
  broken; rebuilt as v0.5.3.1 and included in v0.5.3.2 above.

### v0.5.2: phone, PIXIE, cultures, police and rangers

- SMARTPHONE bag USE opens MUSE PHONE: autumn home, then a real 3x3 app
  grid, MAP, BANK, DELIVERY, RIDES, WEATHER, NEWS, MSGS, GYM, CAMERA.
  MAP opens Town Map and returns, BANK shows money, NEWS rotates Black
  news, GYM counts badge flags, the rest show live script screens and
  loop home. B exits.
- FAIRY renamed to PIXIE everywhere found in ROM text, 21 encoded
  replacements, type pill redrawn PIXIE. STAR SWIFT, CUTE SMOOCH and
  CUTE CHARM show PIXIE pills; TWINMAW is STEEL / PIXIE.
- 25 Muse4 front sprites integrated into slots 252-276: DRONIVER plus
  24 new evolutions. Back sprites palette-remapped to the new fronts,
  shiny palettes hue-shifted. 13 modern item icons redrawn.
- 10 Kanto towns tinted by culture accent, autumn palette kept:
  Pallet Haitian, Viridian Jamaican, Pewter Ghanaian, Cerulean
  Senegalese, Lavender Gullah, Vermilion Afro-Brazilian, Celadon
  Nigerian, Fuchsia Ethiopian, Cinnabar Afro-Latino, Saffron African
  American. Black news in phone NEWS and Pallet home TV.
- 7 empty houses converted: Celadon Police HQ, Vermilion police
  substation, Fuchsia Black Rangers Protection Station, Pewter worship
  hall, One Island prayer house, Five Island church, Six Island
  mosque/reading room. 16 NPCs, 50 texts, 46 scripts, signs, Jenny,
  desk officer, corrupt officer battle, Black rangers, white patrol
  vigilante battle. Victim speaks first, no slur words in dialogue.
- Carries v0.5.1: Pokedex expanded to No.411 (24 new evolutions are
  No.388-411, DRONIVER No.387), autumn/Thanksgiving palette across
  67 tileset blocks, UI and battle backgrounds, 3,999 colors changed.
- Diff vs v0.5.1 internal: 134,648 bytes. Full detail and honest
  limits in `docs/V052-RECEIPT.md`, screenshots `images/v052-*.png`
  plus montages, index in `docs/V052-PROOF.md`.

## Known limits, honest list

- v0.5.3.8 and v0.5.3.9: the merged build was not re-driven in
  the emulator end to end. Lane frames come from lane builds on
  v0.5.3.7; the merge is byte-disjoint with 0 conflicts.
  Testimony and archive text is flavor evidence: no quest flags,
  items, or battles hang off it. The checkpoint 2 fine path and
  the safe-house first-deposit success are not screenshot-proven.
  Route 20 ambush dialogue is proven; its battle shots were lost
  in capture. The campfire visual is a Camper NPC; FireRed has
  no campfire sprite in its graphics. The hardcore desk toggle is
  optional and same-save; whether it stays is Git-FED's call.
- v0.5.3.7 Eevee: only Eevee to Vaporeon to Eevee proven live
  end to end on the merged ROM. Jolteon/Flareon/Espeon/Umbreon
  shifts use the same code path and form table but were not
  each driven live. Battle HP box numbers lag the real values
  while shifted (display only). If a battle ends or you switch
  out while shifted (e.g. win as Vaporeon), party HP can sit
  above party max (observed 203/130) until healed or shifted
  back in a later battle; no crash observed. Shift back before
  ending the battle to avoid it.
- v0.5.3.7 palette/balance: Lavender proof is ROM renders plus
  asserted traversal identity plus boot, no emulator walk into
  Lavender Town this round; small tan slivers remain at some
  cliff/tree bases. Teal and plum strength are the lane picks.
  Balance is segmented proof, one prepared party, scripted
  driver, not a continuous playthrough and not a human hand;
  Misty win is 1 completed driver attempt. Difficulty Desk
  Easy prompt proven live; kit-grant branches and NG+ desk
  byte/pointer-verified, not played through. Difficulty is a
  starting-kit choice, not an AI/level switch.
- v0.5.3.7 decisions are recommendations only. Free/paid,
  official scope, and difficulty picks are Git-FED's; nothing
  was sold or paywalled.
- Mega forms (all 5) and Eevee forms are battle-only: no
  Pokedex entry, no summary/party/PC form, no evolution
  animation. Mega trigger is manual KEY STONE from the battle
  bag and costs the item turn; switching out loses the form.
  Stones are one each per save; losing a stone cannot be
  re-obtained. Black market offers are sequential yes/no
  dialogue, not a shop menu. Regional variants are palette
  plus headband in 3 towns only. Older screenshot sections
  are version history and still show older palettes.

- Regional variant backs derive from v0.5.2 backs, not the new art
  backs.

- DRONIVER has a Pokedex page in v0.5: No.387, DELIVERY POKEMON, needs
  National Dex enabled, area map blank, dex list text yellow on striped
  rows and hard to read. The 24 new evolutions (slots 253-276) have no
  dex page: their numbers compute to 388-411 past the 387 table, summary
  shows No. ???. Prepared dex data sits in free space for a decomp
  dex-expansion build. DRONIVER and new-evolution cries reuse the Unown
  cry by game code.
- PIXIE type (renamed from Fairy in v0.5.2) is live and damaging:
  STAR SWIFT, CUTE SMOOCH and CUTE CHARM deal PIXIE special damage.
  No PIXIE TM, tutor entry or learnset additions; Hidden Power and
  Conversion still cannot produce PIXIE.
- Phone apps are real navigable script UI, not full graphical phone
  screens. Item icons are crude in places.
- Town culture identity is palette plus phone/TV text plus v0.5.3
  dialogue and banners, not a full sign/quest/gym rewrite. Town names
  not renamed. Sevii culture tints not implemented.
- Police limits: Jenny uses Woman2 overworld graphics; corrupt
  officer battle reuses Rocket grunt trainer 372 (class/name/pic are
  Rocket); white patrol vigilante reuses Ranger Logan trainer 595
  with a shared defeated flag. Gym app badge count read 0 in proof
  state; badge flag offset needs recheck.
  Curse is Ghost type.
- Every evolution in v0.5 is plain level, including stone, friendship,
  trade and Clamperl branches. Branched species reach later branches by
  cancelling earlier branch evolutions with B. Tropius and Luvdisc got
  no new evolution (overflow).
- Banks, jobs, rent, difficulty, New Game Plus and Shiny Charm are
  script/counter systems with fixed amounts and caps, no RTC timers, no
  real app screens, no difficulty AI switch, shiny rate stays 1/512.
  EARBUDS sells for 6,000 in evolution shops.
- Castform Sunny, Rainy, and Snowy battle types stay Fire, Water, and
  Ice by hardcoded game code, while the species type is Ghost/Psychic.
- Deoxys Defense and Speed forms are not in the FireRed ROM and were not
  edited. Gender differences do not exist in FireRed species data.
  Burmy is Gen 4 and not in this game.
- Party icons share 3 palettes for all 386 species, a base-game limit.
  Icons carry palette families and remaps, not exact per-species battle
  colors.
- PC storage screens are asset-proven by reconstruction from the real
  menu, wallpaper, and cursor assets, not yet screenshot-proven in game.
  The PC terminal interaction was not triggered in capture. Box names in
  existing save data stay as saved until renamed in game. Wallpaper
  second palette halves were not edited.
- Buildings, interiors, and cut-NPC proof is full-map render proof, not
  emulator screenshots. Merged in-game screenshots are owed at v0.4 merge
  proof. One burgled house interior is visually unchanged by
  construction, because its secondary palette slots are placeholder
  filler only.
- Shared layouts cannot isolate one map. A generic house layout change
  also changes its spillover houses, the harbor layout also changes
  Birth Island and Navel Rock harbors, and Silph Co shares palettes with
  the condominiums, Rocket Hideout, and elevators. Shared interior
  layout conflicts resolve last batch wins, with collision, elevation,
  and behavior preserved.
- Summary shiny header and sprite-box palettes, the egg page, and HP
  yellow and red bars are redesigned but not screenshot-proven. Shop
  sell screen bottom description strip stays blue with white text
  readable, and no TM mart screenshot was captured. Gift dialogue was
  byte-proven and round-trip proven, not screenshot-captured.
- MEWTWOO CAVE is renamed consistently in v0.5. Some graphics lettering
  was located but not
  edited: boot copyright, Game Freak logo, button lettering, font glyph
  sheets, and per-town tileset lettering. Copyright attribution, credits
  personal names, and physical button names stay exact by design.
- Per-surface screenshot proof is partial across a game this size. Title,
  intro, early game, summary pages, shop screens, starter lines, species
  contact sheets, and battle backgrounds are proven. Deep-game surfaces
  are encoder, budget, table, and round-trip proven. Every lane patch
  passed a clean-base SHA1 gate and a Flips round trip on a fresh clean
  copy, byte-identical to its internal build.

## Changelog

### v0.5.3.9

Patch `pokemon-muse-v0.5.3.9.ips`, 2,990,430 bytes, SHA256 c11ab802a41ced12ecfd8ea556fed4889103ecd40d3dcf15e9ca6e8197689c1f.
Standalone clean-to-v0.5.3.9, do not stack on v0.5.3.8, v0.5.3.7,
or any lane patch. Start a new game. Dystopia plus survival:
campfires, police checkpoints, Rocket night ambushes, safe house
with rent, and an optional same-save hardcore toggle at the
Pallet Difficulty Desk. 27,923 bytes changed vs v0.5.3.7 across
both steps, 0 merge conflicts. Detail
`docs/V0538-V0539-MERGE-RECEIPT.md`. Patch only, no ROM.

### v0.5.3.8

Patch `pokemon-muse-v0.5.3.8.ips`, 2,977,496 bytes, SHA256 9d3c63a684b350fd0b9f176e2e8cc2424a963f607bb411f7e840cd96a4dfcfbb.
Standalone clean-to-v0.5.3.8, do not stack on v0.5.3.7 or any lane
patch. Start a new game. Dystopia interiors: Black News archive
texture, police rejection loop and community archive copies, Gary
witness arc and money trail, Mewtwo alibi timestamps, gym
testimony 1 to 8. Mewtwo is the scapegoat, not the controller.
Patch only, no ROM.

### v0.5.3.7

Patch `pokemon-muse-v0.5.3.7.ips`, 2,961,582 bytes, SHA256 33b25fb1b6b373f67ba61812b34705973476fea16cfebd42c469df78aa4e5f1d.
Standalone clean-to-v0.5.3.7, do not stack on v0.5.3.6 or any lane
patch. Start a new game. Five lanes merged: teal water one step
stronger, Lavender ground ghost-plum Lavender-only (renders plus
traversal identity, no emulator walk); Misty Sitrus to Oran and
Difficulty Desk reconnected (segmented driver win, 14 turns);
BANANASAUR and HEARTTHROB battle-only megas with one-time gift
stones; reversible Eevee KEY STONE form cycle (only Eevee to
Vaporeon to Eevee proven live merged; HP display lag and
end-while-shifted HP above max disclosed); decisions pack
recommendations only, picks are Git-FED's. 37,128 bytes changed
vs v0.5.3.6. Detail `docs/V0537-RECEIPT.md`. Patch only, no ROM.

### v0.5.3.6

Patch `pokemon-muse-v0.5.3.6.ips`, 2,937,998 bytes, SHA256 164a76d92b58ae30073f3b3ca3a96e0a1b739dc96bbe52e7d0ab382ea96f9e33.
Standalone clean-to-v0.5.3.6, do not stack on v0.5.3.5 or any lane
patch. Start a new game. Palette soften: Pallet boat/Route 21
water blue to teal (global, 69 maps), Saffron garish slot toned to
warm stone, Lavender ground dusty mauve-tan compromise (shared
slot, 72 maps). Misty softened (Super only, Starmie Lv22, Recover
removed, Thunderbolt to Shock Wave; sim win 1.5% to 67.2%,
driver-unproven) and Koga softened (Hyper+Hyper to Super+Super;
sim 54.6% to 72.4%, segmented real-input win in 26 turns).
55 bytes changed vs v0.5.3.5, 0 conflicts. Includes v0.5.3.5 layout
flooring fixes and regional proof. Detail `docs/V0536-RECEIPT.md`.
Patch only, no ROM.

### v0.5.3.5

Patch `pokemon-muse-v0.5.3.5.ips`, 2,937,970 bytes, SHA256 9e8688f9c42aa018d00aa9ffda9d3dd0f99f0ea40cbb7b55c409403929068181.
Standalone clean-to-v0.5.3.5, do not stack on v0.5.3.4 or any lane
patch. Start a new game. Layout flooring defects fixed: Ghost Town
floating brick gone, black voids to warm wood/rust, weather seams
smoothed, Saffron amber/burgundy, Lavender plum/violet, Game Corner
and Mart gold restored. Fuchsia BLAZE and Cinnabar WINGED regional
variants screenshot-proven (real mGBA F12). Pallet boat water NOT
edited, see limits. Includes v0.5.3.4 flooring recolor, regional
PIXIE fix, black markets, mega stones, and story quest. Detail
`docs/V0535-RECEIPT.md`. Patch only, no ROM.

### v0.5.3.4

Patch `pokemon-muse-v0.5.3.4.ips`, 2,920,820 bytes, SHA256 e660fd7fe22c8cf2dcc547ea7c6b120128952edc654cac9d0d856abffb2244ab.
Standalone clean-to-v0.5.3.4, do not stack on v0.5.3.3 or any lane
patch. Start a new game. Flooring recolor: palette-only fix across
67 tileset blocks, 2,081 colors, pale mint/white pavement and tile
to cream/tan, indoor blue rugs to burgundy, mustard to rust.
Includes v0.5.3.3 regional PIXIE fix, black markets, mega stones,
and story quest. Detail `docs/V0534-RECEIPT.md`. Patch only, no ROM.

### v0.5.3.3

Patch `pokemon-muse-v0.5.3.3.ips`, 2,917,540 bytes, SHA256 3e4b4fb0e081ee167cc933b75de38ff123d9361cdfbd9799502723cb6d6088da.
Standalone clean-to-v0.5.3.3, do not stack on v0.5.3.2 or any lane
patch. Start a new game. Regional fix: caught Pallet variant summary
shows PIXIE type, STAR SWIFT persists through catch, DRAKE CLAW has
no effect on the PIXIE variant, all screenshot-proven. Includes
v0.5.3.2 black markets, mega stones, and story quest. Detail
`docs/V0533-RECEIPT.md`. Patch only, no ROM.

### v0.5.3.2

Patch `pokemon-muse-v0.5.3.2.ips`, 2,917,046 bytes, SHA256 585355bd3f9b1e566fa1b13017b1c02a604273225f9e6aa9953461c9b7510a1a.
Standalone clean-to-v0.5.3.2, do not stack on v0.5.3, v0.5.3.1, or
any lane patch. Start a new game. Five underground black markets
(1/2/3/4/5 one-time hard Pokemon, from v0.5.3.1), mega stones
obtainable (KEY STONE Pewter Museum, BLASTOISINITE Cerulean Gym,
VENUSAURITE Celadon Gym, CHARIZARDITE Cinnabar Gym), story quest
screenshot-proven. Detail `docs/V0532-RECEIPT.md`. Patch only, no ROM.

### v0.5.3

Patch `pokemon-muse-v0.5.3.ips`, 2,908,742 bytes, SHA256 984a039449ead9e6ba5035c2ad8cf4260a784bc46be985fa7e825092e20d1fea.
Standalone clean-to-v0.5.3, do not stack on v0.5.2 or any lane patch.
Dialogue/maptext, back/shiny/party-icon art for 25 species, 20 item
icons, starter megas (KEY STONE manual, stones not obtainable yet),
12 Mart upstairs volunteer centers, Cerulean daycare, regional
variants in Pallet/Fuchsia/Cinnabar, story arc, balance +12% cap 92.
Black market NOT included. Detail `docs/V053-RECEIPT.md`. Patch only,
no ROM.

### v0.5.2

Patch `pokemon-muse-v0.5.2.ips`, 1,706,219 bytes, SHA256 4fefa55754954cb9a189151a3dbf0c5b61717a2a7c173e7623f1cef07f15f143.
Standalone clean-to-v0.5.2, do not stack. Real MUSE PHONE app grid,
FAIRY renamed PIXIE, 25 Muse4 fronts, 13 item icons, 10 culture
towns, Black news, police/rangers/worship conversions. Carries
v0.5.1 dex No.388-411 and autumn palette. Detail
`docs/V052-RECEIPT.md`. Patch only, no ROM.

### v0.5.1

Patch 1,611,698 bytes, SHA256
e3958df6da01e6402bc917a30e0feb0cf1cb38c5aae9bdb6ee8685de0b392cae.
Dex expansion to No.411, autumn palette. Local patch only, never a
separate repo release; superseded by v0.5.2. Detail
`docs/V051-RECEIPT.md`.

### v0.5

Ten lane patches merged on v0.4, 216,443 bytes changed vs v0.4.
Patch 1,582,030 bytes, SHA256
f7b12772c39af57270c7bf62b494dc3c23daba813a8c6dd5d2d4874ec17dc9db.
Full accounting in `deliver/V05-RECEIPT.md`, merged screenshots in
`proof/v05/`.

- 24 new evolutions, slots 253-276: SIRLEEKS, TWINGUARD, GUILLOTINA,
  STAMPEDE, LAGOONARA, FOSSILFURY, DREAMFEAST, BOREDRAGON, SPIKEBYTE,
  BASTIONBUG, HORNICANE, REEFLORA, PARCELJET, RAZORWING, ORBANTLER,
  GRAFFITAIL, BELLBUSTER, GEMGREMLIN, TWINMAW, EMBERFORGE, VERTIGOPAW,
  SCARCLAW, VENOMBLADE, DOOMWING at Lv28-36, evolve-only.
- Every evolution is level now: 208 entries, all EVO_LEVEL. Trade,
  stone, friendship, time, beauty and personality methods are gone,
  thresholds eased to Lv6-36 for converted evolutions.
- Fairy damaging moves live: STAR SWIFT, CUTE SMOOCH, CUTE CHARM.
  DRONIVER Pokedex page No.387 with National Dex.
- Boat instant travel Pallet Town <-> Cinnabar Island, no fare.
- 5 banks in pointless houses: deposit, withdraw, interest, loans,
  rent and bill payments, ATM, shared account across branches.
- All 19 Center upstairs floors are a MUSE HUB: trade/battle lounge,
  PC cloud bay, evolution-item vending, healing lounge.
- Signs gone everywhere: 123 tiles, 37 maps, Center/Mart/Gym sign
  assemblies plain in every town. Route 23 badge statues kept.
- Badges renamed STONE, SPLASH, ZAPPY, LEAFY, SICK, MIND, BLAZE, QUAKE.
  Status words swept to SICK, NUMB, DOZE, BURN, COLD, GERM, DOWN.
  MEWTWOO CAVE.
- Modern life: phone app menu, SMARTPHONE and 12 more modern items,
  7 modern trainer classes, day/night town palettes, fast travel hubs
  (bus, rideshare, ferry, metro), rent apartment, delivery/streaming/
  gym jobs, Safari zoo photo, arcade prizes, paid move tutors with
  every species able to learn all 15 tutor moves, weather move and
  ability boosts, roaming legendaries, berry food truck, difficulty
  desk, New Game Plus kit, Shiny Charm quest, modern credits.
- Battle backgrounds underwater, pond and mountain as unique scenes.
  Every real species holds a wild held item. Game Corner prizes
  modernized. Safari 50 balls, 1,200 steps, friendlier bait and flee.
  Evolution-item shops in 16 shops, Dept Store 4F full counter.
- Surf and fishing encounters modernized, cry pitch by size, footprint
  swaps, 24 dex joke entries, Version 1 teaser on title/credits text.

### v0.4

The Pokemon Muse rebuild. Renamed from CrazyRed to Pokemon Muse,
PokeMuse, PK-Ai. Title screen POKE-META VERSION, version #2, the
Metaverse built backwards. Black dystopian future with Blacks and browns
as the majority.

- Purple Charizard title on green, red, and pink.
- Skin and clothes for everyone: 152 trainer battle palettes, all NPC
  groups, intro portraits, distinct main cast outfits.
- All 386 species redesigned with front and back sprites, normal and
  shiny palettes, party icons, surprise types, and current plus heritage
  third-mix learnsets. Unown 28 forms, Castform 4 forms, Deoxys Normal
  and Attack frames.
- Starter lines: Bulbasaur Dark/Ghost to Venusaur Dark/Flying, Charmander
  Steel/Electric to Charizard Electric/Flying, Squirtle Rock to Blastoise
  Ground/Dragon.
- New species DRONIVER on Route 1. Shiny rate 1/512.
- Dark UI: battle, menus, status icons, summary, Pokedex, Trainer Card,
  system, shop, and PC. Summary 4 pages, shop screens, PC cloud terms
  and 16 dark wallpapers.
- Battle backgrounds as new generated modern scenes.
- Buildings and houses recolored in every town and island, 41 tileset
  palette blocks. Interiors rebuilt on about 258 maps, 10,096 tiles.
  All 8 gym layouts rearranged, puzzles exact.
- Weather on 40 maps. Trainer scaling on 540 parties. Gym trainers
  halved from 41 to 18, remaining trainers and leaders plus 50 percent.
- Wild encounters rearranged across 2,176 slots, every range spanning 2
  to 5 levels.
- Shops rebuilt across 23 lists, 242 item prices doubled, script fees
  doubled, gift items made sensible at 26 edit sites.
- Signposts removed: 132. Filler NPCs cut: 226 of 301, every item giver
  and essential NPC preserved.
- Catch rates raised for 239 species, evolutions earlier with trade
  evolutions at level 32, 162 moves tuned, 1,084 TM compatibility bits
  added across 313 species.
- Full v0.3 text rewrite carried forward: 9,732 entries, 2,026 renamed
  name slots, 386 Pokedex entries.

### Prior versions

- **v0.3** (431,364 bytes, SHA256
  `add20604440505885d73e8d2f67236ba7e8a2de11a919301f2c690eb61e1ce17`):
  CrazyRed all-text final. Description ending polish at 497 offsets,
  slot machine TOKENS and JACKPOT graphics, renamed type pills, 21
  residual fixes from v0.2 screenshot proof. 9,732 entries, 9,422 in
  place, 152 repointed, cannot-apply 0, 410,109 bytes changed.
- **v0.2** (426,696 bytes, SHA256
  `8afb0af69cb3397cccd929723764a1096aa128449eb9a9c5013526bacb481fad`):
  everything approved and merged. Polish, all 2,026 name slots, all
  mention sweeps, unused leftovers, decoration names, CRAZYRED VERSION
  title graphics. 9,732 entries, 9,421 in place, 153 repointed,
  cannot-apply 0.
- **v0.1** (375,942 bytes, SHA256
  `20c5c060d33092c78666c4535e923b2a719a3b0c7e28efab4f9c990c96f1ab9a`):
  first playable all-text build. 6,560 strings applied, names still
  original pending the renaming decision, 15 collision strings skipped.

## Number sources

Every count above comes from the lane receipts and reports in the
deliver folder, including SPRITES-REST-RECEIPT, BUILDINGS-COLORS-RECEIPT,
INDOORS-MAX-RECEIPT, CUT-NPCS-RECEIPT, SUMMARY-INTERFACE-RECEIPT,
SHOP-INTERFACE-RECEIPT, PC-INTERFACE-RECEIPT, and the title, skin,
clothing, shiny, weather, trainer, gym, encounter, battle background,
new species, gift, signpost, double prices, catch, moves, shops,
evolutions, party icons, and starter line reports. The v0.3 text counts
come from the v0.3 README and combined build report. Patch only, no ROM.
