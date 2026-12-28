# Pokemon Muse v0.5.3.8 dystopia + v0.5.3.9 survival merge receipt

Date: 2026-12-27 EST. Patch only, no ROM delivered anywhere.
Purple Charizard cover LOCKED, never remove/regenerate/recolor:
images/cover-purple-charizard.png SHA256
09eca06793c79f41f5c8948cd3c339fd512db8c2325f1d381752ebd343b5a2f0
verified unchanged in this merge.

## Patches (both standalone clean FireRed USA v1.0, do not stack)

- v0.5.3.8 dystopia: patch/pokemon-muse-v0.5.3.8.ips
  2,977,496 bytes, SHA256
  9d3c63a684b350fd0b9f176e2e8cc2424a963f607bb411f7e840cd96a4dfcfbb
  Flips round-trip byte-identical.
- v0.5.3.9 dystopia + survival (current): patch/pokemon-muse-v0.5.3.9.ips
  2,990,430 bytes, SHA256
  c11ab802a41ced12ecfd8ea556fed4889103ecd40d3dcf15e9ca6e8197689c1f
  Flips round-trip byte-identical.
- Merge vs v0.5.3.7: 27,923 changed bytes, 0 conflicts.
  Lanes: dystopia interiors 4,134 / archive 3,244 / Gary-money 5,804 /
  gyms1-4 testimony 907 / gyms5-8 testimony 1,350 / survival 12,484
  (campfire 2,306, checkpoints 3,318, rocket 3,656, safehouse 2,346,
  hardcore 858). Machine report kept with the build records.

## What shipped

v0.5.3.8 unique Black dystopian future, existing interiors only:
dystopia TV/radio/book/sign/NEWS texture (Black News archive, curfew,
drones, civic banks, volunteer centers), police rejection loop +
community archive copies (Center/Mart/bank/daycare/Rangers/HQ),
Gary witness arc + Game Corner/Hideout/Silph money trail + Mansion
journal / Cerulean Cave Mewtwo alibi timestamps, gym testimony nodes
1-8 + Elite Four archive clerk. Mewtwo is scapegoat, not controller.
Evidence is concrete: payments, forged orders, planted evidence,
copies preserved by neighbors.

v0.5.3.9 survival, Git-FED picks only: 4 campfires (Route 25/10/12/18,
rest heal + save prompt), 3 police checkpoints (first = free first-night
lesson, then badge ID, 500 fine, inspection battle), Rocket night
ambushes Route 3/12/20 progressive (first weak lesson Lv10, later
Lv50-52), safe house + rent (Celadon landlord, 5000 deposit, 1000 rent
every 5 rests, overdue locks heal only, no softlock), hardcore same-save
flag toggled at Pallet Difficulty Desk (whiteout tax). Skipped per his
order: phone, gear, food/hunger. No clock in FireRed: night progression
is flag/badge/counter based and dialogue says so.

## Proof

Combined montage `images/v0539-combined-montage.png` personally read:
cover locked, dystopia TV archive, Jenny not-enough, gym testimony pay
stub, Gary Silph payment, Mewtwo journal July 10 18:02, campfire rest,
checkpoint first-night lesson, BLACK ROCKET NIGHTGOON battle, safe-house
rent. Lane montages and lane reports are kept with the build records; the combined montage above is the shipped proof image.

## Limits, plain

- Merged build not re-driven in emulator end to end; lane frames are
  from lane builds on v0.5.3.7, merge is byte-disjoint 0 conflicts.
- Testimony/archive text is flavor evidence: no quest flags/items/battles.
- CP2 fine path and safe-house first-deposit success not screenshot-proven.
- Route 20 ambush dialogue proven, battle shots lost in capture.
- Hardcore ships as built same-save toggle; Git-FED said a good game
  should not need a hard mode, so treat it as optional desk toggle,
  not a selling point, removal is his call.
- Campfire visual is Camper NPC, no campfire sprite in FireRed gfx.
- Repository releases v0.5.3.8 and v0.5.3.9 carry this receipt; space and Drive updates were not part of the merge batch.
