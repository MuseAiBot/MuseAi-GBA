# Pokemon Muse v0.5.2 Receipt

Patch only. No ROM delivered.

## Patch
- File: `pokemon-muse-v0.5.2.ips`
- Bytes: 1,706,219
- SHA256: `4fefa55754954cb9a189151a3dbf0c5b61717a2a7c173e7623f1cef07f15f143`
- Standalone clean FireRed USA v1.0 to v0.5.2. Do not stack on v0.4, v0.5, or v0.5.1.
- Clean base SHA1 gate passed in builder. Flips apply-back round-trip byte-identical in builder.
- Diff vs v0.5.1 internal: 134,648 bytes.
- Free-space claims: `0xA20000-0xA3E528` phone/sprites/items/PIXIE/towns; `0xF60000-0xF61DDC` police/rangers/worship.

## Phone real UI
SMARTPHONE bag USE opens MUSE PHONE autumn home, then a real 3x3 app grid:
MAP, BANK, DELIVERY, RIDES, WEATHER, NEWS, MSGS, GYM, CAMERA. B exits.
MAP opens Town Map and returns. BANK shows money box. NEWS rotates Black news.
GYM counts badge flags. CAMERA, DELIVERY, RIDES, WEATHER, MSGS show live script screens and loop home.
Proof: `proof/v052/phone-montage.png`, personally read. Grid, map, bank, news, gym, camera, delivery, rides, weather, messages, exit.

## Muse4 assets zip
Located through Muse4 connection shared files:
`pokemon-muse-assets-clean.zip`, 161 members, 160 PNG, 1 receipt MD.
Front count verified: 37 files with `-front` in the name plus `droniver-dex.png` = 38 front sprites.
No back sprites, no shiny sprites, no party icons in the zip. Those remain owed.
Integrated 25 usable fronts into ROM slots 252-276: DRONIVER plus 24 evolutions.
VERTIGOPAW used Git-FED fix file `vertigopaw-front-gitfed-fix.png`, 360x324, shrunk to 64x64 and quantized to 15 opaque colors.
Other integrated fronts used exact opaque colors, 15 or fewer, transparent index 0.
Back sprites kept from original heavy-edit lane, palette luminance-remapped to Muse4 front palette.
Shiny palettes hue-shifted from Muse4 front palette. Party icons unchanged from prior lane.
Proof: `proof/v052/sprites-front.png`, `sprites-back.png`, `sprites-shiny.png`, personally read.

## Sprites and items audit
Bad sprite audit and item audit completed by workers and folded in.
13 modern item icons redrawn: SMARTPHONE, MAP APP, CONTACTS, BANK APP, MATCH APP, E-BIKE, ENERGY DRINK, PROTEIN BAR, EARBUDS, POWER BANK, GYM PASS, CAMERA, DELIVERY BAG.
Proof: `proof/v052/item-icons.png`, personally read. Icons are small and crude in places, especially MATCH APP, EARBUDS, POWER BANK, DELIVERY BAG. They read better than original shapes but are not final art.

## PIXIE rename
FAIRY renamed to PIXIE everywhere found in ROM text: 21 encoded replacements.
Type pill redrawn PIXIE. Summary, moves, dex list proof personally read:
`v052-summary-twinmaw-pixie.png`, `v052-summary-moves-pixie.png`, `v052-dex-list-406.png`.
TWINMAW summary shows STEEL / PIXIE. STAR SWIFT, CUTE SMOOCH, CUTE CHARM show PIXIE pills.
Dex list No.406 TWINMAW shows METAL / PIXIE in current type naming.
Battle type text uses same type name table and pill sheet. No separate battle screenshot in this patch proof set.

## Towns cultures, Black news, Black stories
10 Kanto towns tinted by culture accent, autumn palette kept, green accents reduced:
Pallet Haitian, Viridian Jamaican, Pewter Ghanaian, Cerulean Senegalese, Lavender Gullah,
Vermilion Afro-Brazilian, Celadon Nigerian, Fuchsia Ethiopian, Cinnabar Afro-Latino, Saffron African American.
Colors changed per town: 134, 137, 125, 138, 191, 143, 92, 140, 114, 142.
Black news in phone NEWS app and Pallet home TV text. Weather TV text autumn.
Design files: `TOWNS-CULTURES-DESIGN.md`, `BLACK-NEWS-STORIES.md`.
Proof: `proof/v052/towns-montage.png`, personally read, 10 towns with culture labels.
Limits: town names not renamed in this patch. Per-town NPC dialogue, signs, books, radio, quests, gym culture lines, clothes, music, food names are designed but only partly implemented in ROM text. Sevii culture tints not implemented. Builder culture assignments differ from design docs in several towns; builder assignments above are what shipped.

## Police, rangers, worship
7 pointless/empty houses converted:
Celadon Police HQ, Vermilion police substation, Fuchsia Black Rangers Protection Station,
Pewter worship hall, One Island prayer house, Five Island church, Six Island mosque/reading room.
16 NPCs added, 50 texts, 46 scripts, exterior signs, interior signs, Jenny, desk officer, corrupt officer battle, Black rangers, white patrol vigilante battle.
Victim speaks first. No slur words in dialogue.
Proof: `proof/v052/police-montage.png`, personally read.
Limits: Jenny uses Woman2 overworld graphics, no female officer sprite in FireRed. Corrupt officer battle reuses unused Rocket grunt trainer 372, so battle class/name/pic are Rocket, party Drowzee/Koffing level 26. White patrol vigilante reuses Ranger Logan trainer 595, shared defeated flag with Mt Ember Logan. Full good/bad mini side quest later, station first as ordered.

## Screenshot access disclosure
Proof savestate party, money, key items, badges, dex flags, and TWINMAW party slot/moves were test-state edits.
Town and interior screenshots used disclosed internal test-warp variants, lab door warp destination edited only in throwaway internal copies. No test-warp bytes are in delivered patch.
Loaded savestate palette rule followed by map reload through warp arrival.

## Limits plain
- Phone apps are real navigable script UI, not full graphical phone screens. Muse4 phone screen art is in zip but not integrated as full-screen UI.
- Muse4 back, shiny, party icon sprites owed. Integrated fronts only.
- Item icons crude in places.
- Towns culture identity is palette plus phone/TV text plus design docs, not full dialogue/sign/quest/gym rewrite yet.
- Police trainer class/pic mismatch and Logan shared flag as above.
- Gym app badge count read 0 in proof state despite badge flags set in state maker; badge flag offset needs recheck before claiming live count.
- Repo, space, Drive updates not done in this patch lane.
