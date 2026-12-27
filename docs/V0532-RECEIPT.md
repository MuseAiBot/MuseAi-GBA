# Pokemon Muse v0.5.3.2 Mega Stones + Story Quest Proof Receipt

Date: 2026-12-26 EST. Patch only, no ROM delivered.

## Patch
- File: `deliver/pokemon-muse-v0.5.3.2.ips`
- Bytes: 2,917,046
- SHA256: `585355bd3f9b1e566fa1b13017b1c02a604273225f9e6aa9953461c9b7510a1a`
- Standalone: clean FireRed USA v1.0 (SHA1 gate
  `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc` passed) straight to
  v0.5.3.2. Do not stack on v0.5.3.1 or any lane patch.
- Flips create from clean, apply-back to clean byte-identical
  round-trip. Independently re-verified: patch size/hash match,
  Flips output SHA1 `388fe10dfe85420b0b1e955f2550837ccc52fcdf`
  byte-identical to internal, IPS magic/EOF, not a ROM.
- Base v0.5.3.1 internal SHA1 `b1830f8092d386a379d9b8ff65079318fd4c6007`.
- Changed vs v0.5.3.1: 1,755 bytes. Free claim
  `0xA86000-0xA866F8` (1,784 bytes, all 0xFF in base, inside the
  measured FF run `0xA85928-0xAC0000`). Outside claim: exactly
  16 bytes, 4 per giver map (object count byte + 3 changed bytes
  of the object-array pointer). No layout, warp, coord-event, or
  bg-event bytes change. Original objects byte-exact first in
  each appended array, +1 object per map, BFS-reachable stand
  tiles (path lengths 3 / 5 / 2 / 3).

## Mega stones obtainable in normal play
One-time gift NPCs, flag set only after `giveitem`
(STD_OBTAIN_ITEM) succeeds; bag-full path leaves the flag clear
so the gift can be retried. Repeat talk gives a hint line, no
second stone (screenshot-proven for KEY STONE, identical script
pattern for the other three).

1. KEY STONE (item 55, flag 0x4BF): scientist in Pewter Museum
   1F at (12,7), near the entrance. "MEGA STONES react to this
   stone. Take the KEY STONE!"
2. BLASTOISINITE (item 54, flag 0x4C0): lifeguard in Cerulean
   Gym at (6,16), entrance pool deck. Washed up at the cape.
3. VENUSAURITE (item 52, flag 0x4C1): gardener in Celadon Gym
   at (5,16), entrance. Bloomed in the gym garden.
4. CHARIZARDITE (item 53, flag 0x4C2): collector in Cinnabar
   Gym at (26,20), entrance room. Volcano rock.

How to mega evolve, unchanged from the megas lane: starter holds
its stone, in battle open BAG key items and use KEY STONE.
Battle-only form, reverts after battle, KEY STONE not consumed.
Only the 3 starters have megas; no new species slot.

## Proof
- Montages personally read:
  `proof/v0532-megastones-story/montage-megastones.png` and
  `proof/v0532-megastones-story/montage-story.png`.
- Mega givers: intro, "A stashed <STONE> in ITEMS/KEY ITEMS
  POCKET!", and after panels screenshot-proven at all four
  givers, plus KEY STONE repeat talk. All 240x160 F12 core
  screenshots.
- Story quest panels screenshot-proven this run (previously
  builder-verified only): Jenny HQ Black Rocket case start,
  desk ledger, Salvador money trail, Axum forged orders,
  professor recording confrontation, Jenny evidence-not-enough
  close, Mewtwo cave carving. See montage-story.png cells.
- Capture disclosure: F12 core screenshots on throwaway test
  copies only. Lab door warp retargeted to each target map, that
  map's proof warp tile moved to the stand tile, Pallet fat-man
  NPC relocated in the copy. Proof savestate quest vars
  0x40F2/0x40F3 set per panel and story/mega flags cleared;
  bag held no mega items before the giver talks. None of these
  test edits are in the delivered patch; the diff accounting
  above is the proof.
- Builder: `work/v0532-megastones/build_megastones.py`, report
  `work/v0532-megastones/build-report.json`, capture
  `work/v0532-megastones/capture.py`, montage
  `work/v0532-megastones/montage.py`.

## Limits plain
- Stones are gifts, not shop stock; one each per save. Losing a
  stone (trading it away, tossing) cannot be re-obtained.
- Mega trigger is still manual KEY STONE from the battle bag
  and costs the item turn; switching out loses the form.
- Bag-full gift path is code-built, not screenshot-proven.
- Repeat-talk one-time proof is screenshot-proven at the KEY
  STONE giver only; the other three use the identical pattern.
- Story panels were captured at set quest stages via disclosed
  savestate var edits, not by playing the full chain in one run.
- This repo release is the v0.5.3.2 repo update. Space and Drive
  v0.5.3.2 updates still owed.
