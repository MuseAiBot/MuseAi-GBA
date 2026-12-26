# Pokemon Muse v0.5 Merged Receipt

Date: 2026-12-26 EST. Patch only, no ROM delivered or attached, ever.
All 10 v05 lane patches merged on the v0.4 base.

## Deliverable

- Patch: `deliver/pokemon-muse-v0.5.ips`, 1,582,030 bytes,
  SHA256 `f7b12772c39af57270c7bf62b494dc3c23daba813a8c6dd5d2d4874ec17dc9db`
- Apply to clean FireRed (USA) v1.0 only, 16,777,216 bytes,
  clean SHA1 gate `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc` PASS.
  Standalone clean-to-v0.5 patch; do not stack it on v0.4.
- Merged internal build SHA1 `d53702660c1907c7ed9eaf2860a51bd41457d428`
  (internal only, never delivered). Header complement `0x68` unchanged.
- Flips round-trip: IPS created with Flips (Floating IPS v198) from clean
  vs merged; clean + `pokemon-muse-v0.5.ips` reproduces the merged build
  byte-identical (`cmp` clean, SHA1 match).
- Diff vs v0.4 base (SHA1 `437da8aa60b42e11dd7d8ad5b266d89ee6ed8ac8`):
  216,443 bytes. Lane true diffs sum to 216,359; minus 2 conflict bytes
  overwritten, plus 86 merge-fixup bytes = 216,443.
- Builders: `work/v05-merge/merge_v05.py`, `work/v05-merge/fixups_v05.py`,
  accounting `work/v05-merge/merge-stats.json`,
  spot checks `work/v05-merge/spotcheck.py`.
- Start a new game. Old saves (clean, v0.4) can misbehave: new species
  slots 253-276, dex expansion to 387, new flags/vars, renamed items.

## Merge order applied (10 patches)

Signs-towns and ideas-b before banks, as ordered. Banks last. Bg-etc
before ideas-a so the single price conflict resolves to ideas-a (below).
Each lane was applied diff-only (true diff vs v0.4), then the same order
was simulated as raw IPS application: raw final is byte-identical to the
diff merge, 0 earlier-lane diff bytes reverted or damaged by any later
lane's span rewrites in this order. Order matters: `v05-signs-towns.ips`
is a full clean-to-v05 patch (1,427,529 bytes, only 325 true diff bytes
vs v0.4); applied after other lanes its spans would rewrite their bytes
back to v0.4 values. Ideas-b and signs-towns span-rewrite town bg-count /
house object-count bytes at v0.4 values, so banks must come after both.

| # | Patch | Records | Span written | True diff vs v0.4 | Present in merged |
|---|---|---:|---:|---:|---:|
| 1 | v05-signs-towns | 22,653 | 1,407,743 | 325 | 325 |
| 2 | v05-ideas-b | 52 | 10,119 | 9,700 | 9,700 |
| 3 | v05-badges-status-trainercard | 211 | 9,650 | 9,328 | 9,328 |
| 4 | v05-new-evolutions-24 | 1,800 | 142,663 | 138,429 | 138,429 |
| 5 | v05-bg-held-gamecorner-safari | 533 | 26,134 | 25,145 | 25,143 |
| 6 | v05-ideas-a | 113 | 3,898 | 3,615 | 3,615 |
| 7 | v05-ideas-c | 874 | 5,823 | 5,823 | 5,823 |
| 8 | v05-center-upstairs | 49 | 2,271 | 2,251 | 2,251 |
| 9 | v05-warp-fairy-droniverdex | 32 | 17,773 | 16,933 | 16,933 |
| 10 | v05-banks | 34 | 4,854 | 4,810 | 4,810 |

Every lane's alone-on-v0.4 result SHA1 reproduced its receipt value
before merging (signs `a952240b`, ideas-b `e8c58c94`, badges `b7ba5eb3`,
bg `e09510a5`, ideas-a `5095ce3b`, ideas-c `6611d8b8`, center `e4aff167`,
warp `437f3f85`, banks `a3d815ab`; evolutions diff 138,429 matches its
receipt).

## Free-space collisions: none, no relocation needed

Pairwise true-diff overlap across all 10 lanes: exactly one overlap,
2 bytes (conflict below). All free-space claims are disjoint; no block
was relocated and no pointer was rewritten at merge.

| Lane | Claim | Actual diff cluster |
|---|---|---|
| evolutions | `0x7E2000-0x80441C` | `0x7E2000-0x80441B` |
| bg-etc | `0x810000-0x8162FC` | `0x810000-0x8162F9` |
| ideas-a | `0x820000-0x820364` | `0x820000-0x820363` |
| warp-fairy | `0x900000-0x9044A0` | `0x900000-0x90449D` |
| ideas-b | `0xA00000-0xA02358` | `0xA00000-0xA02357` |
| center-upstairs | `0xF10000-0xF10790` | `0xF10000-0xF1078F` |
| ideas-c | `0xF40000-0xF40AFA` | `0xF40000-0xF40AF9` |
| banks | `0xF50000-0xF51284` | `0xF50000-0xF51283` |

Badges/signs-towns claim no free space. Save-state collisions checked:
ideas-b vars `0x40EC-0x40F0`, banks vars `0x40F6-0x40FA`, ideas-b flags
`0xAF/0xB0`, ideas-c flags `0x020-0x022`, all disjoint.
Space remaining: everything above `0xF51284` is still `0xFF`;
largest free run above `0x700000` is `0xA02358-0xD00000`, 3,136,680 bytes.

## Conflicts accounting

- 1 true conflict, 2 bytes: item 184 price at `0x3DCFD8`. Bg-etc set
  Soothe Bell 200 -> 4,000 for its evolution shops; ideas-a renamed the
  item EARBUDS and set 200 -> 6,000. Merged price is 6,000 (ideas-a
  applied after bg-etc; item identity and its price come from the same
  lane). Consequence: evolution shops and Center vending sell EARBUDS
  at 6,000, above the 5,000 stones. Bg-etc present count is 25,143 of
  25,145 for exactly these 2 bytes; every other lane is 100% present.
- 0 span-rewrite reverts in the applied order (raw simulation above).
- Semantic interaction, no byte conflict: bg-etc shop lists and Center
  vending list item 184, which now reads EARBUDS (ideas-a name/description
  win, uncontested bytes). Game Corner Eevee held item is likewise
  EARBUDS. Ideas-b arcade prize NPCs and bg-etc prize clerks coexist in
  the Prize Room; neither edited the other's tables.
- Status sweep residual: 1 occurrence of "poisoned" in merged ROM, in
  new-species dex-prepared text "poisoned claws" (flavor adjective, same
  exclusion class as lane1 poison-as-substance). Old badge names count 0,
  `MEWTWO CAVE` 0, `MEWTWOO CAVE` 3, paralyzed/asleep/fainted 0.

## Merge fixups (86 bytes, cross-lane completeness)

Species 253-276 did not exist when ideas-b and bg-etc built on v0.4, so
their "every real species" tables skipped the 24 new evolutions. Same
rules as those lanes, applied at merge (`work/v05-merge/fixups_v05.py`):

- Tutor learnsets: entries 253-276 were 0; set to `0x7FFF` (all 15 tutor
  bits), 24 species, 48 bytes. Now all 411 real species (1-276, 277-411)
  can learn all 15 tutor moves.
- Wild held items: filled empty slots by primary type (bg-etc berry /
  type-boost tables), 21 common + 17 rare fills, existing assignments
  preserved. Now all 411 real species have both held slots non-zero.
- No fixup for cry pitch: ideas-c already pitched cry entries 252-275
  (+5 semitones); new evolutions reuse the Unown cry sample, as DRONIVER
  does. No fixup for dex pages: see limits.

## Every lane, counts

- Signs + towns (`V05-SIGNS-TOWNS-RECEIPT.md`): 123 tiles, 37 layouts /
  37 maps, 11 General metatile definitions, 4 sign-behavior edits, all
  58 remaining MB_SIGNPOST tiles gone, Center/Mart/Gym sign assemblies
  plain in every town, 55 sign bg events unreachable (scripts untouched),
  warp reachability 0 tiles lost. Kept on purpose: Route 23 badge-gate
  statues 35 tiles, elevator/floor signs, named-building identity signs
  outside the ordered list.
- Ideas B (`V05-IDEAS-B-RECEIPT.md`): 21 new NPCs, 16 maps; fast travel
  4 modes / 8 hubs (BUS 300, RIDESHARE 700, FERRY 1000, METRO 500);
  rent apartment 5000 once + home heal/return; jobs delivery/streaming/
  gym capped 10 each (max pay 26,500 / 19,200 / 22,100); Safari zoo photo
  500; 3 arcade prize NPCs; 3 paid move tutors 2000; tutor bits 3,417
  added across 386 species (+24 species at merge); weather moves 11,
  weather abilities 9; roamer slots 68; legendary wild slots 5; Safari
  wild slots 4.
- Badges/status/Trainer Card (`V05-LANE1-RECEIPT.md`): 36 badge-name
  spots renamed (STONE/SPLASH/ZAPPY/LEAFY/SICK/MIND/BLAZE/QUAKE),
  MEWTWOO CAVE 3 spots, status sweep 227 text replacements plus table
  edits (SICK/NUMB/DOZE/BURN/COLD/GERM/DOWN), Trainer Card dim font fix.
- New evolutions 24 (`V05-EVOLUTIONS-RECEIPT.md`): slots 253-276
  SIRLEEKS, TWINGUARD, GUILLOTINA, STAMPEDE, LAGOONARA, FOSSILFURY,
  DREAMFEAST, BOREDRAGON, SPIKEBYTE, BASTIONBUG, HORNICANE, REEFLORA,
  PARCELJET, RAZORWING, ORBANTLER, GRAFFITAIL, BELLBUSTER, GEMGREMLIN,
  TWINMAW, EMBERFORGE, VERTIGOPAW, SCARCLAW, VENOMBLADE, DOOMWING,
  Lv28-36. Evolution table recount on merged ROM: 208 entries, all
  EVO_LEVEL, every other method 0 (40 non-level converted, 51 easy
  thresholds, branches by ascending level + B-cancel). Excluded:
  Tropius and Luvdisc (candidates 25-26, overflow; entries still empty).
  Evolve-only, no wild slots.
- Bg/held/Game Corner/Safari/shops (`V05-BG-ETC-RECEIPT.md`): underwater,
  pond, mountain battle scenes; held items 354 common + 285 rare filled
  (+21/+17 at merge); Game Corner 5 species / 5 TM / 5 item prizes
  repriced; Safari 50 balls, 1,200 steps, bait/flee softened; evolution
  shops 16 shops, 36 slots added, Dept Store 4F full 16-item counter.
- Ideas A (`V05-IDEAS-A-RECEIPT.md`): phone menu DEX APP / BAG APP /
  SETTINGS / LOG OUT, 13 modern items renamed/redescribed/repaletted
  (SMARTPHONE, EARBUDS, E-BIKE and friends), 7 modern trainer classes /
  15 entries / 127 roster slots, 14 trainer renames, day palette 163
  colors, night palette 195 colors, 7 shop lists replaced.
- Ideas C (`V05-IDEAS-C-RECEIPT.md`): 25 scripts, 32 texts, 10 NPC
  repoints (9 NPCs, all now item givers/healers/shops/quests), berry
  food truck, surf 56 + fishing 102 slots modernized, cry pitch 254
  species + 254 reverse, footprint swaps 6 pairs, dex jokes 24, credits
  24 cards, title/credits Version 1 teaser, difficulty desk kit,
  New Game Plus kit, SHINY CHARM quest (item 347, rate stays 1/512).
- Center upstairs (`V05-CENTER-UPSTAIRS-RECEIPT.md`): 19 Center 2F
  floors as MUSE HUB, 2 layout variants, 60 of 150 tiles changed per
  copy, 133 new bg events (7 per map: 3 vending, 3 heal, 1 sign),
  76 NPCs and 57 warps preserved byte-exact, item givers 19 of 19.
- Warp/Fairy/DRONIVER dex (`V05-WARP-FAIRY-RECEIPT.md`): boat Pallet
  (9,16) <-> Cinnabar (14,14), 2 objects, no fare/checks; Fairy damaging
  moves STAR SWIFT 60, CUTE SMOOCH 60, CUTE CHARM 50, 2 code bytes
  (`0x3F38C`, `0x3F394`), Fairy is special; DRONIVER National Dex 387,
  entry table 388 entries relocated, 8 pointers repointed, 4 order
  tables relocated.
- Banks (`V05-BANKS-RECEIPT.md`): 5 houses in Viridian, Pewter, Lavender,
  Saffron, Three Island converted, 277 tiles, cloned layouts (shared
  house grids untouched), 27 scripts, 34 texts, shared account vars
  `0x40F6-0x40FA`: deposit/withdraw 1000, interest 500 with growth lock,
  loan 5000 / repay 5500, rent 1000, bill 500, ATM and vault bg events,
  exterior wall sign per town. No item giver was converted away
  (pure-dialogue houses only, audited).

## Exclusions accounting

- `V05-CAPTURES-RECEIPT.md`: no patch. Screenshots on v0.4 (gift dialogue,
  PC CLOUD menu, Pewter Gym). Nothing to merge; its proof stands as v0.4
  proof, not v0.5 proof.
- `V05-DRIVE-RECEIPT.md`: no patch. Drive backup, below.
- 65 other IPS in `deliver/` not applied: v0.4-era lane patches already
  inside the v0.4 base, plus superseded title/UI variants. Reapplying
  them would revert v0.5 bytes. Only the 10 `v05-*.ips` lanes plus the
  v0.4 base make v0.5.
- In-lane exclusions carried: Tropius/Luvdisc evolutions, Route 23
  statues, Viridian Mart / early Two Island / Celadon 2F+5F shop lists,
  original credits staff names, move proper names in status sweep.

## Screenshots

Merged proof in `proof/v05/` with `V05-PROOF.md` and montage
`v05-montage.png`: title, badge menu, evolution party, bank deposit,
center hub, boat, fairy moves, DRONIVER dex page, town, shop. All 10
captured fresh on the merged build, F12 core captures, visually read,
pixel-checked (69.5-100% non-black). Access disclosures (test-warp
variants, lane savestates) in `proof/v05/V05-PROOF.md`. No lane
screenshot reused. Not captured in merged proof: Center vending shop
menu (hub captured; shop proof is Dept Store 4F), bank exterior sign
dialogue (interior + deposit captured), CUTE SMOOCH / CUTE CHARM in
battle (summary + byte proof, STAR SWIFT battle-proven in lane).

## Limits, plain (merged state)

- New evolutions 253-276 have no Pokedex page: dex table now ends at
  387 (DRONIVER), their numbers compute to 388-411, summary shows
  No. ???. Prepared dex structs sit in free space for a decomp
  dex-expansion build. DRONIVER page needs National Dex enabled; its
  area map is blank; dex list text is yellow on striped rows, hard to
  read (entry page readable). DRONIVER is not required for the diploma.
- Fairy: STAR SWIFT battle-proven; CUTE SMOOCH and CUTE CHARM are now
  damaging (Sweet Kiss/Charm status effects gone, Charm no longer drops
  Attack 2 stages). No Fairy TM/tutor/learnset additions; Hidden Power
  and Conversion still cannot produce Fairy. TWINMAW Steel/Fairy now has
  damaging Fairy moves in the game, none assigned to it by learnset.
- Evolutions: every evolution is plain level, including stone,
  friendship, trade and Clamperl branches. Branched species need
  B-cancel at earlier branch levels to reach later branches. Center
  vending and evolution shops sell convenience/held items, nothing is
  required for evolution. Catch/breeding/trading of the 24 not tested.
- Banks: fixed denominations, claim-based interest (no RTC), rent/bill
  are counters nothing else reads, existing NPC sprites and house
  metatiles only.
- Center hub: all 19 floors identical by design; multiplayer trade/
  battle and Mystery Gift deliveryman preserved, not tested; heal lounge
  heals party only.
- Boat: ferry sprite hides the player at talk/arrival tiles; Cinnabar
  story Seagallop still exists, two boats can show during the Bill scene;
  works with no fare/badge/story check as soon as it is reachable.
- Ideas lanes: phone apps are menu/item framing, no real app screens;
  day/night is fixed town palettes, no clock; difficulty is a kit, not
  an AI switch; NG+ is a post-Champion kit, not a save reset; Shiny
  Charm does not change the 1/512 rate; jobs/photo/rent have caps and
  counters, no timers or saved photos. EARBUDS sells at 6,000 in
  evolution shops (conflict resolution above).
- Signs: gym statue tiles are walkable floor, winner-name text
  unreachable; department store / game corner / Silph / museum / school /
  fan club / bike shop / Safari / League identity signs remain.
- Safari steps/bait/flee and wild held items are code/table proof; only
  the 50-ball count is screenshot-proven (lane). Game Corner unreachable
  Pinsir confirm case remains, unused.
- Per-surface screenshot proof is partial across a game this size, as in
  v0.4. Every lane passed its own round-trip; the merged patch passed
  clean-base Flips round-trip byte-identical.

## Drive and repo status

- Drive backup (lane 8, 2026-12-26): folder Poke-Meta Backup /
  2026-12-26, https://drive.google.com/drive/folders/1TMJdEGGWR_uMlooYn5mu0I5hywEhF2Th
  Tools zip and project zip uploaded and MD5-verified, zero ROM members
  (`V05-DRIVE-RECEIPT.md`). That snapshot predates this merge:
  `pokemon-muse-v0.5.ips`, this receipt and `proof/v05/` are not in Drive
  yet. Upload pending.
- Repo: no repository push was made by this merge. Repo publication of
  v0.5 (patch, README, receipt, proof) is pending parent/Git-FED call.
  Nothing was posted anywhere by this merge.
