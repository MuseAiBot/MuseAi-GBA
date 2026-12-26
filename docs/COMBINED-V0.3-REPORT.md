# Combined Build Report: FireRed All-Text v0.3 (CrazyRed)

Patch only. No ROM delivered. Internal work copy is not published.
Everything approved Dec 24, 2026: polish, all renames, mention sweeps, unused leftovers, decoration names, title graphics. v0.3 adds Batch10B ending polish, slot graphics, type pills, and residual fixes from v0.2 screenshot proof.

- Clean base: clean FireRed (USA) base, 16,777,216 bytes, SHA1 `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc` PASS
- Patch: internal project file, 431,364 bytes, SHA256 `add20604440505885d73e8d2f67236ba7e8a2de11a919301f2c690eb61e1ce17`
- IPS records: 7,909 (1893 RLE)
- Final merged entries: 9,732
- Applied in place (merged entries, graphics counted separately below): 9,422
- Repointed to free space: 152 strings, 164 pointer updates, 2,312 free-space bytes used at 0x71A23C (FF run to 0xD00000)
- Identical to clean segment, no write needed: 158
- Title graphics: 1 IPS record(s), 6,489 bytes merged
- Slot graphics: 1 IPS record(s), 2,006 bytes merged
- Type pills graphics: 131 IPS record(s), 2,025 bytes merged
- Bytes changed vs clean base: 410,109
- Byte positions written incl. terminator/padding/pointers: 477,507
- Header complement: PASS (0x68)
- Flips round trip on fresh clean copy: PASS, byte-identical to internal build
- Internal build SHA1 (record only): `5c0b06fd032e49ebfa6d10f70590e47713c33f8d`

## Per-source accounting

| Source | Parsed | Applied in place | Repointed | Identical | Superseded | Kept | Shared | Excluded | Collision loser | Superseded by merge | Duplicate identical | Sweep overlay | Sweep created | Polish-protected | Cannot apply |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Crazy Oak intro | 13 | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 1 | 159 | 152 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 2 | 313 | 288 | 3 | 19 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 3 | 294 | 224 | 1 | 35 | 34 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 4 | 491 | 428 | 1 | 32 | 30 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 5 | 297 | 288 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 6 | 579 | 572 | 1 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 7 | 174 | 141 | 0 | 33 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 8 | 667 | 665 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 9A | 515 | 407 | 0 | 18 | 0 | 90 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 9B | 1198 | 442 | 0 | 0 | 0 | 751 | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 9C | 648 | 510 | 0 | 0 | 0 | 138 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Wave 1A | 145 | 142 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Wave 2 | 357 | 282 | 0 | 0 | 0 | 73 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10A categories | 386 | 386 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10A descriptions | 386 | 386 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10B items | 307 | 249 | 0 | 0 | 0 | 0 | 58 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10B moves | 354 | 354 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10B abilities | 78 | 78 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Wave 1B | 738 | 574 | 1 | 0 | 0 | 161 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Wave 3 | 36 | 25 | 0 | 0 | 0 | 0 | 0 | 0 | 10 | 1 | 0 | 0 | 0 | 0 | 0 |
| Wave 4 | 24 | 24 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Wave 5 | 271 | 268 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 |
| Wave 5B | 72 | 72 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10C names | 901 | 901 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10C vocab | 25 | 13 | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Batch 10D names | 1125 | 1125 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Sweep location/type/class | 736 | 140 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 556 | 147 | 33 | 0 |
| Sweep species/item/move/ability | 854 | 29 | 36 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 750 | 67 | 37 | 0 |
| Sweep trainers | 357 | 10 | 42 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 296 | 52 | 9 | 0 |
| Sweep NPCs/regions/presets | 121 | 56 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 54 | 56 | 11 | 0 |
| Duplicate name copies | 227 | 178 | 46 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 0 | 0 |
| Title graphics | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slot graphics | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Type pills graphics | 131 | 131 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **Total parsed rows** | **12981** | **9555** | **152** | **158** | **69** | **1214** | **58** | **5** | **15** | **7** | **2** | **1656** | **322** | **90** | **0** |

Sweep rows overlay the entry at their offset (latest sweep wins); they are not separate writes. Sweep-created rows are kept/label rows with no base entry. Applied/repointed/identical counts sit on the entry origin source. Polish-protected sweep rows were not overlaid: Batch10B polished text at the 497 polish offsets already includes sweep renames and supersedes sweep-row text.

## Accounting vs v0.2

| Measure | v0.2 | v0.3 | Delta |
|---|---:|---:|---:|
| Patch size bytes | 426,696 | 431,364 | +4,668 |
| Final merged entries | 9,732 | 9,732 | +0 |
| Applied in place (entries) | 9,421 | 9,422 | +1 |
| Repointed strings | 153 | 152 | -1 |
| Pointer updates | 165 | 164 | -1 |
| Free-space bytes used | 2,396 | 2,312 | -84 |
| Identical to clean | 158 | 158 | +0 |
| Cannot apply | 0 | 0 | +0 |
| Bytes changed vs clean | 406,838 | 410,109 | +3,271 |
| Byte positions written | 473,481 | 477,507 | +4,026 |

v0.2 patch SHA256 `8afb0af69cb3397cccd929723764a1096aa128449eb9a9c5013526bacb481fad`. Graphics records counted separately from entries: title 1 in both; v0.3 adds slot and type pills records listed above. Batch10B ending polish changes text at 497 existing entry offsets, no new entries. Residual fixes change text at 21 existing entry offsets, no new entries. Applied +1 / repointed -1: polished SEA INCENSE description at 0x3D8616 now fits its 82-byte budget in place (v0.2 text was 83 bytes and repointed).

## Batch10B ending polish (497 offsets)

Polished Batch10B draft text applied at 497 offsets from the polish offset list Sweep overlays not re-applied at those offsets: 90 sweep row(s) polish-protected. Distinct finals 120 before, 617 after; max final 105 before, 5 after (Batch10B header).

## v0.3 residual fixes (21 entries)

Stale-word scan of final merged v0.2 texts: PROF. OAK in 1 entry (intro, fixed); standalone Oak only there plus OAK'S BOX x3 kept deliberately per Batch 10D item-name decision; POKE BALL variants in 2 lab entries (fixed); old type words in descriptions fixed only where the word denotes the type/mechanic. Kept: literal element/material/animal words, species categories, own-move-name echoes, poison status, ASPEAR Ice status line, GHOST TOWER (new location name).
- 0x1C5C78 Crazy Oak intro (Oak intro): Oak intro speaker rename. 'HELLO THERE! PROF. OAK here!\nYes, THE Oak!<PARA>Welcome to the POKéMON world!\nPhysics has left the chat!<PARA>They call me PROFESSOR.\nI prefer LEGEND!<PARA>' -> 'HELLO THERE! DR. CHAOS here!\nYes, THE Chaos!<PARA>Welcome to the POKéMON world!\nPhysics has left the chat!<PARA>They call me DOCTOR.\nI prefer LEGEND!<PARA>'
- 0x18DFBC Batch 1 (Lab: Oak starter speech): lab starter speech item rename. 'CHAOS: <RIVAL>? Let me think...\nOh right, I summoned you!<PARA>Wait there. Here, <PLAYER>.<PARA>Three POKéMON sit here.<PARA>Haha!<PARA>They hide in these\nPOKé BALLS.<PARA>When I was young, I was a\nserious TRAINER.<PARA>Now age stole my squad.\nOnly these three remain.<PARA>Take one. Go on, choose!\nDestiny is impatient!' -> 'CHAOS: <RIVAL>? Let me think...\nOh right, I summoned you!<PARA>Wait there. Here, <PLAYER>.<PARA>Three POKéMON sit here.<PARA>Haha!<PARA>They hide in these\nMON BALLS.<PARA>When I was young, I was a\nserious TRAINER.<PARA>Now age stole my squad.\nOnly these three remain.<PARA>Take one. Go on, choose!\nDestiny is impatient!'
- 0x18E116 Batch 1 (Lab: Oak asks choice): lab choice item rename. 'CHAOS: Now, <PLAYER>.<PARA>Inside those POKé BALLS\nare three POKéMON.<PARA>Which partner starts your\ndisaster?' -> 'CHAOS: Now, <PLAYER>.<PARA>Inside those MON BALLS\nare three POKéMON.<PARA>Which partner starts your\ndisaster?'
- 0x24F9D0 Batch 10B abilities (OVERGROW): OVERGROW description type word. 'Grass surges at low HP!' -> 'Leafy surges at low HP!'
- 0x24F9EC Batch 10B abilities (BLAZE): BLAZE description type word. 'Fire surges at low HP!' -> 'Blaze surges at low HP!'
- 0x24FA07 Batch 10B abilities (TORRENT): TORRENT description type word. 'Water surges at low HP!' -> 'Splash surges at low HP!'
- 0x24FA23 Batch 10B abilities (SWARM): SWARM description type word. 'Bug surges at low HP!' -> 'Creepy surges at low HP!'
- 0x24F564 Batch 10B abilities (FLASH FIRE): FLASH FIRE description type words. 'Fire feeds Fire power!' -> 'Blaze feeds Blaze power!'
- 0x24F811 Batch 10B abilities (THICK FAT): THICK FAT description type words, shortened to fit 25-byte budget. 'Halves Fire, Ice damage!' -> 'Halves Blaze/Frosty hits!'
- 0x24F4CE Batch 10B abilities (WATER ABSORB): WATER ABSORB description type word. 'Water heals HP. Glug!' -> 'Splash heals HP. Glug!'
- 0x24F4B3 Batch 10B abilities (VOLT ABSORB): VOLT ABSORB description type word. 'Eats Electric, heals HP!' -> 'Eats Zappy, heals HP!'
- 0x24F795 Batch 10B abilities (MAGNET PULL): MAGNET PULL description type word. 'Steel foes stay trapped!' -> 'Metal foes stay trapped!'
- 0x485B55 Batch 10B moves (FORESIGHT): FORESIGHT description type words. 'Foresight reveals\nghosts! Normal and\nFighting can hit.\nPeek at ghosts!' -> 'Foresight reveals\nghosts! Boring and\nBrawl can hit.\nPeek at ghosts!'
- 0x48562F Batch 10B moves (CURSE): CURSE description type branch. 'Ghost: pay HP,\ncurse drains foe.\nElse Atk, Def up,\nSpeed down. Cursed!' -> 'Spooky: pay HP,\ncurse drains foe.\nElse Atk, Def up,\nSpeed down. Cursed!'
- 0x48683A Batch 10B moves (RAIN DANCE): RAIN DANCE description type words, ending shortened to fit budget. 'Rain dance summons\nrain 5 turns!\nWater up, Fire\ndown. Call rain!' -> 'Rain dance summons\nrain 5 turns!\nSplash up, Blaze\ndown. Rain!'
- 0x48687C Batch 10B moves (SUNNY DAY): SUNNY DAY description type words, ending shortened to fit budget. 'Harsh sun for\n5 turns! Fire\nup, Water down.\nSun takes over!' -> 'Harsh sun for\n5 turns! Blaze\nup, Splash down.\nSun rules!'
- 0x487F76 Batch 10B moves (SKY UPPERCUT): SKY UPPERCUT description type state, ending shortened to fit budget. 'Sky uppercut\nrising fist!\nHits foes while\nFlying. Fist rises!' -> 'Sky uppercut\nrising fist!\nHits foes while\nWinged. Rise!'
- 0x3D5077 Batch 10B items (NET BALL): NET BALL description type word. 'A net in ball form! It\ncatches Water and Creepy types\nfar more easily. Stay feral.' -> 'A net in ball form! It\ncatches Splash and Creepy types\nfar more easily. Stay feral.'
- 0x3D8ACC Batch 10B items (OLD ROD): OLD ROD description type word. 'A worn fishing rod for\ncatching common water Pokémon.\nPatience, little splash! Rusty!' -> 'A worn fishing rod for\ncatching common Splash Pokémon.\nPatience, little splash! Rusty!'
- 0x3D8B23 Batch 10B items (GOOD ROD): GOOD ROD description type word. 'A decent fishing rod for\ncatching better water Pokémon.\nCast far, dream big! Cast rod!' -> 'A decent fishing rod for\ncatching better Splash Pokémon.\nCast far, dream big! Cast rod!'
- 0x3D8B7B Batch 10B items (SUPER ROD): SUPER ROD description type word. 'The best fishing rod, for\nrare and strong water Pokémon.\nReel in a legend! Rod legend!' -> 'The best fishing rod, for\nrare and strong Splash Pokémon.\nReel in a legend! Rod legend!'

## v0.1 collisions resolved (15 of 15)

- Loser Batch 9B 0x416007 (Pokedex UI / Hall of Fame) not written. Batch 7 row at true start 0x416008 owns Hall of Fame welcome; Batch 9B row starts 1 byte early with sacrificial space, same string.
- Loser Batch 9B 0x41608F (Pokedex UI / Hall of Fame) not written. Batch 7 row at true start 0x416090 owns Hall of Fame corrupted; Batch 9B row starts 1 byte early, same string.
- Loser Wave 3 0x3FCAB1 (battle ability block fragment) not written. Batch 9A full battle string at 0x3FCAAA owns the message; Wave 3 row is a mid-string fragment.
- Loser Wave 3 0x4170BC (trade block) not written. Batch 9B full string at 0x4170B9 (sacrificial leading spaces) owns trade-block message; Wave 3 row is same string at true start, duplicate variant.
- Loser Wave 3 0x4170E0 (trade block, egg) not written. Batch 9B full string at 0x4170DE owns egg trade-block; Wave 3 duplicate variant.
- Loser Wave 3 0x417130 (trade block, other trainer) not written. Batch 9B full string at 0x41712D owns other-trainer trade-block; Wave 3 duplicate variant.
- Loser Wave 3 0x417164 (trade block, trainer) not written. Batch 9B full string at 0x417161 owns trainer trade-block; Wave 3 duplicate variant.
- Loser Wave 3 0x41718C (trade block, wrong type) not written. Batch 9B full string at 0x41718B owns wrong-type trade-block; Wave 3 duplicate variant.
- Loser Wave 3 0x4171CC (trade block, not egg) not written. Batch 9B full string at 0x4171C9 owns not-egg trade-block; Wave 3 duplicate variant.
- Loser Wave 3 0x41CE3C (berry crush start) not written. Batch 9B full string at 0x41CE3B owns Berry Crush start; Wave 3 duplicate variant.
- Loser Wave 3 0x41CF14 (berry crush saving) not written. Batch 9B full string at 0x41CF13 owns Berry Crush saving; Wave 3 duplicate variant.
- Loser Wave 3 0x41CF50 (berry crush again) not written. Batch 9B full string at 0x41CF4F owns Berry Crush again; Wave 3 duplicate variant.
- Loser Batch 9B 0x41A623 (quest log) not written. Wave 3 full quest-log template at 0x41A60A owns the string; Batch 9B row is a suffix fragment of it.
- Loser Batch 9B 0x41A63A (quest log) not written. Wave 3 full quest-log template at 0x41A632 owns the string; Batch 9B row is a suffix fragment of it.
- Loser Batch 9B 0x41AA69 (quest log) not written. Wave 3 full quest-log template at 0x41AA2B owns the string (10D-swept to MON BALLS); Batch 9B row is a suffix fragment of it.

## Merge decisions (11)

- 0x444C35: Wave 5 text 'A void beast with no\nname, no map, no mercy.\nScience is screaming!' supersedes Wave 3 text 'A brand-new POKéMON mystery!\nScience is poking it right now.\nNo real scoop exists yet, legend.'. Wave 5 approved unused draft is the later owner of this string (Pokedex slot 0 description, matching VOID BEAST category).
- 0x3DEE8C: Batch 10D names text 'STAR CHECKER' supersedes Wave 5 text 'GOSSIP RADAR'. Batch 10D is the name-table owner for this field.
- 0x3DEF10: Batch 10D names text 'TUTOR TV' supersedes Wave 5 text 'COUCH COACH'. Batch 10D is the name-table owner for this field.
- 0x24FC40: Batch 10D names text 'NO TALENT' supersedes Wave 5 text 'VOID AURA'. Batch 10D is the name-table owner for this field.
- 0x3E8190: Duplicate name copies text 'MIND CRUSH' NOT applied, Batch 10C vocab text 'PSYCHO' kept. Easy Chat vocab word already renamed by Batch 10C vocab sync (type context); the move-name copy cannot also win the same word.
- 0x417CD1: Game Corner prize string has no pointer to repoint; price suffix shortened to fit in place, full new species name kept: 'ABRAPOP<FC13:55><FC06:00>120C'
- 0x417CFF: Game Corner prize string has no pointer to repoint; price suffix shortened to fit in place, full new species name kept: 'PINSIREX<FC13:4B><FC06:00>2,500C'
- 0x417D18: Game Corner prize string has no pointer to repoint; price suffix shortened to fit in place, full new species name kept: 'DRATINIZO<FC13:4B><FC06:00>4,600C'
- 0x417D32: Game Corner prize string has no pointer to repoint; price suffix shortened to fit in place, full new species name kept: 'PORYGONPOP<FC13:4B><FC06:00>6,500C'
- 0x415A23: sweep rename to 'SAPPHIRE GEM' reverted to kept 'SAPPHIRE'; this copy is a version/status label, not the renamed item/move, and has no pointer to repoint.
- 0x417920: sweep rename to 'TOXIC VENOM' reverted to kept 'TOXIC'; this copy is a version/status label, not the renamed item/move, and has no pointer to repoint.

## Residual old-name re-swaps (69)

For offsets swept more than once, final text still containing an old form an earlier sweep row for the same offset had swapped out was re-swapped with that row specific pair, control tokens verified unchanged. No global re-swap was done.
- 0x18E194: FIRE -> BLAZE
- 0x18E207: WATER -> SPLASH
- 0x18E272: GRASS -> LEAFY
- 0x3D7E7A: Steel -> METAL
- 0x17E436: MT. MOON -> LUNA MT.
- 0x189378: MT. MOON -> LUNA MT.
- 0x190C8F: MT. MOON -> LUNA MT.
- 0x1737D2: VERMILION CITY -> PORT PANIC
- 0x1746A7: VIRIDIAN CITY -> VINE CITY
- 0x19477C: CERULEAN CITY -> SPLASH CITY
- 0x194DA8: ELECTRIC -> ZAPPY
- 0x1953AF: SAFFRON -> PSYCHO
- 0x19D81E: ROCK TUNNEL -> DARK TUNNEL
- 0x17508C: BOSS -> BIG BOSS
- 0x17515B: BOSS -> BIG BOSS
- 0x17F69A: SILPH CO. -> SILPH HQ
- 0x1934DE: TEAM ROCKET -> ROCKET GANG
- 0x175711: TEAM ROCKET -> ROCKET GANG
- 0x1757EC: ELECTRIC -> ZAPPY
- 0x181299: ROCKET BOSS -> BIG BOSS
- 0x19BF8F: SAFFRON -> PSYCHO
- 0x19E0C1: SAFFRON CITY -> PSYCHO CITY
- 0x19E1F7: SAFFRON CITY -> PSYCHO CITY
- 0x19E32D: SAFFRON CITY -> PSYCHO CITY
- 0x19E463: SAFFRON CITY -> PSYCHO CITY
- 0x177979: SAFARI ZONE -> WILD ZONE
- 0x187FA3: SEAFOAM ISLANDS -> ICE ISLANDS
- 0x198BBB: SAFARI ZONE -> WILD ZONE
- 0x19908A: SAFARI ZONE -> WILD ZONE
- 0x199543: BURN HEAL -> BURN CREAM
- 0x199652: Water -> SPLASH
- 0x19A04A: CERULEAN -> SPLASH
- 0x19A4F8: CINNABAR -> VOLCANO
- 0x19A4F8: GYM LEADER -> GYM BOSS
- 0x1749F9: VICTORY ROAD -> GLORY ROAD
- 0x177FA4: Ice -> FROSTY
- 0x178089: Ice -> FROSTY
- 0x1AD608: TEA -> HOT TEA
- 0x1AEE51: ICEFALL CAVE -> FROST CAVE
- 0x1B7A60: SAFARI ZONE -> WILD ZONE
- 0x1C6202: POISON -> TOXIC
- 0x1C6202: WATER -> SPLASH
- 0x1C6202: GRASS -> LEAFY
- 0x1C6301: GRASS -> LEAFY
- 0x1C6301: WATER -> SPLASH
- 0x1C6446: FLYING -> WINGED
- 0x1C6446: BUG -> CREEPY
- 0x1C6446: GRASS -> LEAFY
- 0x1C657A: FLYING -> WINGED
- 0x1C657A: POISON -> TOXIC
- 0x1C657A: GRASS -> LEAFY
- 0x1C657A: PSYCHIC -> PSYCHO
- 0x41C587: NORMAL -> BORING
- 0x41C587: WATER -> SPLASH
- 0x41C587: GRASS -> LEAFY
- 0x17462C: ROCK TUNNEL -> DARK TUNNEL
- 0x1A49E9: bug -> CREEPY
- 0x459188: LEADER -> GYM BOSS
- 0x18D661: TOWN MAP -> WORLD MAP
- 0x17EEBF: TM28 -> CRAZY TM28
- 0x190FDB: TM39 -> CRAZY TM39
- 0x1923F1: TM03 -> CRAZY TM03
- 0x194D87: TM34 -> CRAZY TM34
- 0x1973BA: TM19 -> CRAZY TM19
- 0x19B7D3: TM04 -> CRAZY TM04
- 0x19F560: EXP. SHARE -> EXP. SPLIT
- 0x19FB0E: AMULET COIN -> LUCKY COIN
- 0x18F675: TM26 -> CRAZY TM26
- 0x19E5FB: EVERSTONE -> NO-EVO ROCK

## Repointed strings (152)

| Source | Old offset | New offset | Encoded | Budget | Pointers updated | Context |
|---|---|---|---:|---:|---:|---|
| Wave 1A | 0x177F9F | 0x71AA8E | 8 | 4 | 1 | Mew cry |
| Batch 2 | 0x17EEBF | 0x71A23C | 48 | 45 | 1 | Cerulean: recovered TM28 |
| Batch 2 | 0x190FDB | 0x71A2B8 | 34 | 28 | 1 | Pewter Gym: received TM39 |
| Batch 2 | 0x1923F1 | 0x71A2DC | 34 | 28 | 1 | Cerulean Gym: received TM03 |
| Batch 3 | 0x194D87 | 0x71A26E | 38 | 32 | 1 | Gym: received TM34 |
| Batch 4 | 0x1973BA | 0x71A300 | 34 | 28 | 1 | Celadon Gym: received TM19 |
| Batch 6 | 0x19858F | 0x71A346 | 33 | 27 | 1 | Koga gym: key sign/event/service |
| Batch 5 | 0x19B7D3 | 0x71A296 | 33 | 30 | 1 | Saffron Gym: Sabrina or gym line |
| Wave 1B | 0x1A55A5 | 0x71A5AE | 17 | 13 | 1 | Used SURF |
| Sweep trainers | 0x1B0251 | 0x71A604 | 15 | 11 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: DAISY -> DAISY MAP |
| Sweep trainers | 0x1B030F | 0x71A614 | 16 | 11 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: BROCK -> ROCK BROCK |
| Sweep trainers | 0x1B03B3 | 0x71A626 | 16 | 11 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: MISTY -> MISTY WAVE |
| Sweep trainers | 0x1B0504 | 0x71A638 | 16 | 11 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: ERIKA -> ERIKA ROSE |
| Sweep trainers | 0x1B05C2 | 0x71A6A6 | 16 | 10 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: KOGA -> KOGA SHADE |
| Sweep trainers | 0x1B0667 | 0x71A5C0 | 15 | 13 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: SABRINA -> SABRINA X |
| Sweep trainers | 0x1B06FB | 0x71A5E0 | 16 | 12 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: BLAINE -> BLAINE ASH |
| Sweep trainers | 0x1B079F | 0x71A5D0 | 15 | 13 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: LORELEI -> LORELEI X |
| Sweep trainers | 0x1B0845 | 0x71A64A | 16 | 11 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: BRUNO -> BRUNO FLEX |
| Sweep trainers | 0x1B08EE | 0x71A5F2 | 16 | 12 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: AGATHA -> AGATHA HEX |
| Sweep trainers | 0x1B097F | 0x71A65C | 16 | 11 | 1 | swept kept/label row from batch9c-help-fame-teachy.md: LANCE -> LANCE DRAK |
| Sweep trainers | 0x1B116A | 0x71A8D4 | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: AGATHA -> AGATHA HEX |
| Sweep location/type/class | 0x1B1195 | 0x71A7A4 | 10 | 8 | 1 | swept kept/label row from wave1b-script-bank-high.md: class: LADY -> MADAME |
| Sweep trainers | 0x1B11B3 | 0x71A9B4 | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: BROCK -> ROCK BROCK |
| Sweep trainers | 0x1B11E0 | 0x71A9C0 | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: MISTY -> MISTY WAVE |
| Sweep trainers | 0x1B11E6 | 0x71AA98 | 7 | 4 | 1 | swept kept/label row from wave1b-script-bank-high.md: LUIS -> LUISWIG |
| Sweep trainers | 0x1B1219 | 0x71A8E0 | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: TUCKER -> TUCKERDASH |
| Sweep trainers | 0x1B1220 | 0x71A8EC | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: TUCKER -> TUCKERDASH |
| Sweep trainers | 0x1B1227 | 0x71A8F8 | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: DWAYNE -> DWAYNEBOLT |
| Sweep trainers | 0x1B1243 | 0x71A9CC | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: ERIKA -> ERIKA ROSE |
| Sweep trainers | 0x1B1249 | 0x71AAA0 | 7 | 4 | 1 | swept kept/label row from wave1b-script-bank-high.md: LOLA -> LOLAPOW |
| Sweep trainers | 0x1B124E | 0x71A9D8 | 9 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: TAMIA -> TAMIADASH |
| Sweep trainers | 0x1B1254 | 0x71A9E2 | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: ERIKA -> ERIKA ROSE |
| Sweep trainers | 0x1B126F | 0x71AAA8 | 10 | 4 | 1 | swept kept/label row from wave1b-script-bank-high.md: KOGA -> KOGA SHADE |
| Sweep trainers | 0x1B1274 | 0x71AAB4 | 8 | 4 | 1 | swept kept/label row from wave1b-script-bank-high.md: KIRK -> KIRKSNAP |
| Sweep trainers | 0x1B12A4 | 0x71A85A | 9 | 7 | 1 | swept kept/label row from wave1b-script-bank-high.md: SABRINA -> SABRINA X |
| Sweep trainers | 0x1B12AC | 0x71A864 | 9 | 7 | 1 | swept kept/label row from wave1b-script-bank-high.md: SABRINA -> SABRINA X |
| Sweep trainers | 0x1B12C4 | 0x71A9EE | 9 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: TYRON -> TYRONBEAR |
| Sweep trainers | 0x1B12CF | 0x71A904 | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: BLAINE -> BLAINE ASH |
| Sweep trainers | 0x1B12D6 | 0x71A9F8 | 9 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: DEREK -> DEREKBOLT |
| Sweep trainers | 0x1B12F8 | 0x71A86E | 9 | 7 | 1 | swept kept/label row from wave1b-script-bank-high.md: LORELEI -> LORELEI X |
| Sweep trainers | 0x1B1300 | 0x71A878 | 9 | 7 | 1 | swept kept/label row from wave1b-script-bank-high.md: LORELEI -> LORELEI X |
| Sweep location/type/class | 0x1B132C | 0x71A7B0 | 10 | 8 | 1 | swept kept/label row from wave1b-script-bank-high.md: class: LADY -> MADAME |
| Sweep trainers | 0x1B1335 | 0x71AA02 | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: BRUNO -> BRUNO FLEX |
| Sweep trainers | 0x1B133B | 0x71AA0E | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: BRUNO -> BRUNO FLEX |
| Sweep trainers | 0x1B1367 | 0x71A910 | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: AGATHA -> AGATHA HEX |
| Sweep trainers | 0x1B138E | 0x71A91C | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: AGATHA -> AGATHA HEX |
| Sweep location/type/class | 0x1B1395 | 0x71A7BC | 10 | 8 | 1 | swept kept/label row from wave1b-script-bank-high.md: class: LADY -> MADAME |
| Sweep trainers | 0x1B139E | 0x71AA1A | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: LANCE -> LANCE DRAK |
| Sweep trainers | 0x1B13A4 | 0x71AA26 | 10 | 5 | 1 | swept kept/label row from wave1b-script-bank-high.md: LANCE -> LANCE DRAK |
| Sweep location/type/class | 0x1B1442 | 0x71A72A | 11 | 9 | 1 | swept kept/label row from wave1b-script-bank-high.md: class: SCIENTIST -> LAB GREMLIN |
| Sweep location/type/class | 0x1B144C | 0x71A736 | 11 | 9 | 1 | swept kept/label row from wave1b-script-bank-high.md: class: SCIENTIST -> LAB GREMLIN |
| Sweep trainers | 0x1B1463 | 0x71A928 | 10 | 6 | 1 | swept kept/label row from wave1b-script-bank-high.md: GIDEON -> GIDEONZOOM |
| Duplicate name copies | 0x3E7F42 | 0x71A7C8 | 12 | 8 | 1 | W5-vocab-location items ex SAPPHIRE |
| Duplicate name copies | 0x3E7FAE | 0x71AABE | 8 | 4 | 1 | W5-vocab-location items ex RUBY |
| Batch 10C vocab | 0x3E7FB9 | 0x71AB22 | 10 | 3 | 1 | Easy Chat ex RED (REVIEW: version/colour word in vocab context (RUBY/LEVEL/GREEN neighbours), not the trainer) |
| Batch 10C vocab | 0x3E7FD2 | 0x71AAC8 | 8 | 4 | 1 | Easy Chat ex LEAF (REVIEW: version/colour word in vocab context (FLAME/GOLD/SILVER neighbours), not the trainer) |
| Duplicate name copies | 0x3E811D | 0x71A934 | 10 | 6 | 1 | W5-vocab-location abilities ex STENCH |
| Duplicate name copies | 0x3E8124 | 0x71A742 | 12 | 9 | 1 | W5-vocab-location abilities ex THICK FAT |
| Duplicate name copies | 0x3E812E | 0x71A750 | 10 | 9 | 1 | W5-vocab-location abilities ex RAIN DISH |
| Duplicate name copies | 0x3E8138 | 0x71A882 | 10 | 7 | 1 | W5-vocab-location abilities ex DRIZZLE |
| Duplicate name copies | 0x3E814B | 0x71A6B8 | 11 | 10 | 1 | W5-vocab-location abilities ex INTIMIDATE |
| Duplicate name copies | 0x3E8156 | 0x71A75C | 10 | 9 | 1 | W5-vocab-location abilities ex ROCK HEAD |
| Batch 10C vocab | 0x3E8171 | 0x71AAD2 | 5 | 4 | 1 | Easy Chat ex ROCK (SYNC: duplicate copy of renamed word) |
| Batch 10C vocab | 0x3E8180 | 0x71A940 | 9 | 6 | 1 | Easy Chat ex BEAUTY (REVIEW: contest-category word in vocab context, not the trainer class) |
| Duplicate name copies | 0x3E8187 | 0x71A7D6 | 12 | 8 | 1 | W5-vocab-location abilities ex AIR LOCK |
| Duplicate name copies | 0x3E81FE | 0x71A94A | 10 | 6 | 1 | W5-vocab-location abilities ex STURDY |
| Duplicate name copies | 0x3E8223 | 0x71A88E | 9 | 7 | 1 | W5-vocab-location abilities ex TORRENT |
| Batch 10C vocab | 0x3E822B | 0x71AA32 | 6 | 5 | 1 | Easy Chat ex GHOST (SYNC: duplicate copy of renamed word) |
| Batch 10C vocab | 0x3E8231 | 0x71AB2E | 6 | 3 | 1 | Easy Chat ex ICE (SYNC: duplicate copy of renamed word) |
| Duplicate name copies | 0x3E8235 | 0x71AAD8 | 10 | 4 | 1 | W5-vocab-location abilities ex GUTS |
| Duplicate name copies | 0x3E8245 | 0x71A66E | 12 | 11 | 1 | W5-vocab-location abilities ex SHELL ARMOR |
| Duplicate name copies | 0x3E825E | 0x71AAE4 | 12 | 4 | 1 | W5-vocab-location abilities ex DAMP |
| Duplicate name copies | 0x3E826A | 0x71A956 | 11 | 6 | 1 | W5-vocab-location abilities ex LIMBER |
| Duplicate name copies | 0x3E8295 | 0x71A7E4 | 9 | 8 | 1 | W5-vocab-location abilities ex OVERGROW |
| Duplicate name copies | 0x3E82B5 | 0x71A768 | 10 | 9 | 1 | W5-vocab-location abilities ex SAND VEIL |
| Duplicate name copies | 0x3E82BF | 0x71A7EE | 10 | 8 | 1 | W5-vocab-location abilities ex KEEN EYE |
| Duplicate name copies | 0x3E82D4 | 0x71A962 | 9 | 6 | 1 | W5-vocab-location abilities ex STATIC |
| Duplicate name copies | 0x3E82F0 | 0x71A774 | 10 | 9 | 1 | W5-vocab-location abilities ex SHED SKIN |
| Duplicate name copies | 0x3E82FA | 0x71A6C4 | 11 | 10 | 1 | W5-vocab-location abilities ex HUGE POWER |
| Duplicate name copies | 0x3E8327 | 0x71A7FA | 12 | 8 | 1 | W5-vocab-location abilities ex FORECAST |
| Duplicate name copies | 0x3E8358 | 0x71AA3A | 7 | 5 | 1 | W5-vocab-location abilities ex TRACE |
| Duplicate name copies | 0x3E835E | 0x71A780 | 10 | 9 | 1 | W5-vocab-location abilities ex OBLIVIOUS |
| Duplicate name copies | 0x3E8368 | 0x71A96C | 10 | 6 | 1 | W5-vocab-location abilities ex TRUANT |
| Duplicate name copies | 0x3E836F | 0x71A808 | 12 | 8 | 1 | W5-vocab-location abilities ex RUN AWAY |
| Duplicate name copies | 0x3E8378 | 0x71A67C | 12 | 11 | 1 | W5-vocab-location abilities ex STICKY HOLD |
| Duplicate name copies | 0x3E8384 | 0x71A6D0 | 12 | 10 | 1 | W5-vocab-location abilities ex CLOUD NINE |
| Duplicate name copies | 0x3E83A7 | 0x71A6DE | 11 | 10 | 1 | W5-vocab-location abilities ex EARLY BIRD |
| Duplicate name copies | 0x3E83B2 | 0x71A978 | 10 | 6 | 1 | W5-vocab-location abilities ex HUSTLE |
| Duplicate name copies | 0x3E83C6 | 0x71A898 | 9 | 7 | 1 | W5-vocab-location abilities ex DROUGHT |
| Duplicate name copies | 0x3E8402 | 0x71A816 | 11 | 8 | 1 | W5-vocab-location abilities ex INSOMNIA |
| Duplicate name copies | 0x3E840B | 0x71A822 | 10 | 8 | 1 | W5-vocab-location abilities ex LEVITATE |
| Duplicate name copies | 0x3E8414 | 0x71AAF2 | 10 | 4 | 1 | W5-vocab-location abilities ex PLUS |
| Duplicate name copies | 0x3E8422 | 0x71A68A | 12 | 11 | 1 | W5-vocab-location abilities ex LIQUID OOZE |
| Batch 10C vocab | 0x3E8457 | 0x71AAFE | 5 | 4 | 1 | Easy Chat ex FIRE (SYNC: duplicate copy of renamed word) |
| Duplicate name copies | 0x3E845C | 0x71A6EA | 12 | 10 | 1 | W5-vocab-location abilities ex FLAME BODY |
| Duplicate name copies | 0x3E8467 | 0x71AA42 | 11 | 5 | 1 | W5-vocab-location abilities ex MINUS |
| Duplicate name copies | 0x3E846D | 0x71A78C | 11 | 9 | 1 | W5-vocab-location abilities ex OWN TEMPO |
| Batch 10C vocab | 0x3E8483 | 0x71AA4E | 6 | 5 | 1 | Easy Chat ex WATER (SYNC: duplicate copy of renamed word) |
| Duplicate name copies | 0x3E8489 | 0x71A6F8 | 11 | 10 | 1 | W5-vocab-location abilities ex WATER VEIL |
| Batch 10C vocab | 0x3E8494 | 0x71AB36 | 6 | 3 | 1 | Easy Chat ex BUG (SYNC: duplicate copy of renamed word) |
| Duplicate name copies | 0x3E8498 | 0x71AA56 | 8 | 5 | 1 | W5-vocab-location abilities ex SWARM |
| Duplicate name copies | 0x3E849E | 0x71A704 | 11 | 10 | 1 | W5-vocab-location abilities ex CUTE CHARM |
| Duplicate name copies | 0x3E84A9 | 0x71A82E | 9 | 8 | 1 | W5-vocab-location abilities ex IMMUNITY |
| Duplicate name copies | 0x3E84B2 | 0x71AA60 | 10 | 5 | 1 | W5-vocab-location abilities ex BLAZE |
| Duplicate name copies | 0x3E84B8 | 0x71A984 | 11 | 6 | 1 | W5-vocab-location abilities ex PICKUP |
| Duplicate name copies | 0x3E84C7 | 0x71A710 | 11 | 10 | 1 | W5-vocab-location abilities ex FLASH FIRE |
| Batch 10C vocab | 0x3E8BE1 | 0x71A990 | 8 | 6 | 1 | Easy Chat ex LEADER (REVIEW: generic people noun in vocab context; sync only if Easy Chat should say the class name) |
| Batch 10C vocab | 0x3E9358 | 0x71AB04 | 6 | 4 | 1 | Easy Chat ex LADY (REVIEW: generic people noun in vocab context; sync only if Easy Chat should say the class name) |
| Batch 10C vocab | 0x3E93BA | 0x71AA6C | 12 | 5 | 1 | Easy Chat ex RIVAL (REVIEW: generic people noun in vocab context; sync only if Easy Chat should say the class name) |
| Duplicate name copies | 0x3EB586 | 0x71A99A | 12 | 6 | 1 | W5-vocab-location items ex LETTER |
| Sweep location/type/class | 0x3FE8E6 | 0x71A71C | 13 | 10 | 1 | swept kept/label row from batch9a-battle-messages.md: type: BUG -> CREEPY |
| Sweep species/item/move/ability | 0x415A2C | 0x71AB0C | 8 | 4 | 1 | swept kept/label row from batch9b-system-menu.md: RUBY -> RUBY GEM |
| Sweep species/item/move/ability | 0x415A49 | 0x71A9A8 | 10 | 6 | 1 | swept kept/label row from batch9b-system-menu.md: KYOGRE -> KYOGREZOOM |
| Sweep species/item/move/ability | 0x415A50 | 0x71A8A2 | 8 | 7 | 1 | swept kept/label row from batch9b-system-menu.md: GROUDON -> GROUDONY |
| Sweep species/item/move/ability | 0x4166D3 | 0x71A8AC | 9 | 7 | 1 | swept kept/label row from batch9b-system-menu.md: TM CASE -> DISC CASE |
| Sweep trainers | 0x4178DA | 0x71AB16 | 10 | 4 | 1 | swept kept/label row from batch9b-system-menu.md: KOGA -> KOGA SHADE |
| Sweep species/item/move/ability | 0x417984 | 0x71A3F6 | 22 | 21 | 1 | swept kept/label row from batch9b-system-menu.md: FRESH WATER -> SPRING WATER |
| Sweep species/item/move/ability | 0x41799A | 0x71A4CC | 19 | 18 | 1 | swept kept/label row from batch9b-system-menu.md: SODA POP -> FIZZY POP |
| Sweep species/item/move/ability | 0x4179AD | 0x71A4E0 | 20 | 18 | 1 | swept kept/label row from batch9b-system-menu.md: LEMONADE -> LEMON FIZZ |
| Sweep species/item/move/ability | 0x417A42 | 0x71A40E | 27 | 21 | 1 | swept kept/label row from batch9b-system-menu.md: TM13 -> CRAZY TM13 |
| Sweep species/item/move/ability | 0x417A58 | 0x71A42A | 27 | 21 | 1 | swept kept/label row from batch9b-system-menu.md: TM23 -> CRAZY TM23 |
| Sweep species/item/move/ability | 0x417A6E | 0x71A446 | 27 | 21 | 1 | swept kept/label row from batch9b-system-menu.md: TM24 -> CRAZY TM24 |
| Sweep species/item/move/ability | 0x417A84 | 0x71A462 | 27 | 21 | 1 | swept kept/label row from batch9b-system-menu.md: TM30 -> CRAZY TM30 |
| Sweep species/item/move/ability | 0x417A9A | 0x71A47E | 27 | 21 | 1 | swept kept/label row from batch9b-system-menu.md: TM35 -> CRAZY TM35 |
| Sweep species/item/move/ability | 0x417BE2 | 0x71AA7A | 8 | 5 | 1 | swept kept/label row from batch9b-system-menu.md: EEVEE -> EEVEEPOP |
| Sweep species/item/move/ability | 0x417BE8 | 0x71A8B6 | 9 | 7 | 1 | swept kept/label row from batch9b-system-menu.md: FLAREON -> FLAREBOOM |
| Sweep species/item/move/ability | 0x417BF0 | 0x71A8C0 | 8 | 7 | 1 | swept kept/label row from batch9b-system-menu.md: JOLTEON -> JOLTZOOM |
| Sweep species/item/move/ability | 0x417BF8 | 0x71A838 | 10 | 8 | 1 | swept kept/label row from batch9b-system-menu.md: VAPOREON -> VAPOREONZO |
| Sweep species/item/move/ability | 0x417C0F | 0x71A698 | 12 | 11 | 4 | swept kept/label row from batch9b-system-menu.md: FRESH WATER -> SPRING WATER |
| Sweep species/item/move/ability | 0x417C1B | 0x71A844 | 9 | 8 | 4 | swept kept/label row from batch9b-system-menu.md: SODA POP -> FIZZY POP |
| Sweep species/item/move/ability | 0x417C24 | 0x71A84E | 10 | 8 | 4 | swept kept/label row from batch9b-system-menu.md: LEMONADE -> LEMON FIZZ |
| Sweep species/item/move/ability | 0x417C33 | 0x71A3DA | 27 | 23 | 1 | swept kept/label row from batch9b-system-menu.md: BICYCLE -> TRUSTY BIKE |
| Sweep species/item/move/ability | 0x417C55 | 0x71A49A | 23 | 20 | 1 | swept kept/label row from batch9b-system-menu.md: ABRA -> ABRAPOP |
| Sweep species/item/move/ability | 0x417C83 | 0x71A368 | 27 | 25 | 1 | swept kept/label row from batch9b-system-menu.md: DRATINI -> DRATINIZO |
| Sweep species/item/move/ability | 0x417C9D | 0x71A384 | 27 | 25 | 1 | swept kept/label row from batch9b-system-menu.md: SCYTHER -> SCYTHEREX |
| Sweep species/item/move/ability | 0x417CB7 | 0x71A3A0 | 28 | 25 | 1 | swept kept/label row from batch9b-system-menu.md: PORYGON -> PORYGONPOP |
| Sweep species/item/move/ability | 0x417D6F | 0x71A798 | 11 | 9 | 3 | swept kept/label row from batch9b-system-menu.md: OLD AMBER -> AMBER CHUNK |
| Sweep species/item/move/ability | 0x417DD9 | 0x71A8CA | 9 | 7 | 1 | swept kept/label row from batch9b-system-menu.md: TM CASE -> DISC CASE |
| Sweep species/item/move/ability | 0x417E7F | 0x71A4B2 | 24 | 20 | 1 | swept kept/label row from batch9b-system-menu.md: DODRIO -> DODRIOZOOM |
| Sweep species/item/move/ability | 0x417EF7 | 0x71A3BE | 27 | 25 | 1 | swept kept/label row from batch9b-system-menu.md: CHARCOAL -> BURNT WOOD |
| Sweep species/item/move/ability | 0x4180FA | 0x71A4F6 | 21 | 18 | 1 | swept kept/label row from batch9b-system-menu.md: PROTEIN -> MUSCLE MIX |
| Sweep species/item/move/ability | 0x41810D | 0x71A572 | 20 | 15 | 1 | swept kept/label row from batch9b-system-menu.md: IRON -> ARMOR MIX |
| Sweep species/item/move/ability | 0x41811D | 0x71A520 | 20 | 17 | 1 | swept kept/label row from batch9b-system-menu.md: CARBOS -> SPEED MIX |
| Sweep species/item/move/ability | 0x41812F | 0x71A50C | 19 | 18 | 1 | swept kept/label row from batch9b-system-menu.md: CALCIUM -> MIND MIX |
| Sweep species/item/move/ability | 0x418142 | 0x71A588 | 19 | 15 | 1 | swept kept/label row from batch9b-system-menu.md: ZINC -> AURA MIX |
| Sweep species/item/move/ability | 0x418152 | 0x71A536 | 19 | 16 | 1 | swept kept/label row from batch9b-system-menu.md: HP UP -> HP BOOST |
| Sweep species/item/move/ability | 0x418163 | 0x71A54A | 19 | 16 | 1 | swept kept/label row from batch9b-system-menu.md: PP UP -> PP BOOST |
| Sweep trainers | 0x41B0A4 | 0x71A55E | 18 | 16 | 1 | swept kept/label row from batch9b-system-menu.md: OAK -> CHAOS |
| Sweep location/type/class | 0x41B14B | 0x71A59C | 16 | 14 | 2 | swept kept/label row from batch9b-system-menu.md: location: DIGLETT'S CAVE -> MOLE CAVE |
| Sweep species/item/move/ability | 0x41CC9F | 0x71A324 | 32 | 28 | 1 | swept kept/label row from batch9b-system-menu.md: DODRIO -> DODRIOZOOM |
| Sweep trainers | 0x41E5E9 | 0x71AB3E | 5 | 3 | 1 | swept kept/label row from batch9b-system-menu.md: OAK -> CHAOS |
| Sweep trainers | 0x41E5ED | 0x71AA84 | 9 | 5 | 1 | swept kept/label row from batch9b-system-menu.md: DAISY -> DAISY MAP |

## Cannot apply (0)

None. Every merged entry applied in place, repointed, or was already identical.

## Warnings (0)

None.

## Build rules applied

- Fixed name fields: name + 0xFF + 0x00 padding inside the field only, never past field width.
- Packed strings: text + 0xFF terminator + 0xFF padding to budget. Wave 1B leading sacrificial space preserved exactly (JSON parts, never markdown).
- Species duplicate struct copies (W6, 145 rows): written into the proven 11-byte struct name field instead of repointing; field pattern (name, FF, 00 pad) asserted per row on the clean base. New species names cap at 10 chars, so all fit.
- REPOINT: full revised text written to free space, every 0x08xxxxxx pointer to the old offset in the clean base updated. Never truncated.
- Functional strings preserved by draft design: Mystery Gift survey password, credits personal names, control codes and buffers.
- Graphics regions merged from title, slot, and type pills IPS files; no text entry writes those regions.