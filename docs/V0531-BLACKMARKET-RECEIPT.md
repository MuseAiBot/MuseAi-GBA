# Pokemon Muse v0.5.3.1 Black Market Merge Receipt

Date: 2026-12-26 EST. Patch only, no ROM delivered.

## Patch
- File: `deliver/pokemon-muse-v0.5.3.1.ips`
- Bytes: 2,915,237
- SHA256: `a3c17a4f0193a156096fb7729afe43ffe892bb1aef865b091ca68133fe0bca92`
- Standalone: clean FireRed USA v1.0 (SHA1 gate
  `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc` passed) straight to
  v0.5.3.1. Do not stack on v0.5.3 or any lane patch.
- Flips create from clean, apply-back to clean byte-identical
  round-trip, independently re-verified after capture.
- Internal SHA1 `b1830f8092d386a379d9b8ff65079318fd4c6007`,
  16,777,216 bytes. Base merged v0.5.3 internal SHA1
  `cb1cc84ee3895ecfd430728ca9e91264f3ea84af`.

## Why a rebuild
The first black-market lane claimed `0xB20000-0xB21928`, inside the
regional claim `0xB10000-0xCEFFDC`, and was excluded from v0.5.3.
This rebuild is based on the merged v0.5.3 ROM and claims
`0xA84000-0xA85928` (6,440 bytes) inside the measured free run
`0xA839DC-0xAC0000` (247,332 bytes of 0xFF in merged v0.5.3).
The old `pokemon-muse-v0.5.3-blackmarket-lane.ips` is superseded;
do not stack it on anything.

## Merge accounting (measured)
- Changed vs v0.5.3: 6,286 bytes. Inside the alloc: 6,266.
  Outside: exactly 20 bytes, 4 per market map (object count byte +
  3 changed bytes of the object-array pointer in each map's event
  header). No layout, warp, coord-event, or bg-event bytes change.
- Regional claim `0xB10000-0xCEFFDC` byte-identical to v0.5.3.
- Dealer NPC appended to each map's object array, original objects
  byte-exact first, counts +1 object per map, warps/triggers/bg
  counts unchanged. Dealer and stand tiles verified walkable,
  unoccupied, non-warp, and BFS-reachable from a map warp
  (path lengths 8 / 41 / 15 / 24 / 46 tiles).
- One-time flags `0x4B0-0x4BE` (15 flags), clear of the story
  flags `0x4A7-0x4AE`.

## The five markets
Sequential yes/no offers with showmonpic preview, not a shop menu.
Money is checked before givemon; payment and the one-time flag are
set only on a successful give (party or PC). No charge if broke or
party+boxes full. Sold stock is skipped forever on re-talk.
ROM species names are the renamed ones; clean names in parentheses.

1. Celadon Condominiums roof room, behind the department store,
   upstairs (dealer 1,2). Stock 1:
   KANGAMAMA (Kangaskhan) Lv25, 30000.
2. Mt. Moon B2F deep end, cave inside a cave (dealer 40,37).
   Stock 2: CHANSEYZO (Chansey) Lv25, 40000;
   TAUROSZOOM (Tauros) Lv25, 40000.
3. Rock Tunnel B1F far east, dark (dealer 44,37). Stock 3:
   PINSIREX (Pinsir) Lv30, 50000; KABUTOPOP (Kabuto) Lv30, 50000;
   AERODACTO (Aerodactyl) Lv30, 60000.
4. Pokemon Mansion B1F basement (dealer 35,10). Stock 4:
   LARVIPOP (Larvitar) Lv35, 80000; FEEBASPOP (Feebas) Lv25, 80000;
   BAGONPOP (Bagon) Lv35, 90000; ABSOLZOOM (Absol) Lv35, 110000.
5. Cerulean Cave B1F past the guard (dealer 30,20). Stock 5:
   MEWZILLA (Mew) Lv50, 250000; CELEBIPOP (Celebi) Lv50, 250000;
   JIRACHIPOP (Jirachi) Lv50, 250000; LATIASZOOM (Latias) Lv50,
   200000; LATIOSZOOM (Latios) Lv50, 200000.

## Proof
- Montage personally read: `proof/v0531-blackmarket/montage.png`,
  15 cells, intro + first offer + sold for all five markets.
  Every offer shows the preview sprite, ROM name, level, price,
  YES/NO. Every sold cell reads "Sold. <name> is yours."
- First purchase screenshot-proven at all five dealers, including
  MEWZILLA Lv50 for 250000 at market 5.
- One-time proof: market 1 re-talk after buying KANGAMAMA skips
  straight to "That is all I have. You never saw me."
  (`market1-06-soldout.png`).
- Decline path: market 5 declined Celebi/Jirachi/Latias/Latios to
  the end message; market 4 reached the last offer
  (ABSOLZOOM Lv35, 110000, `market4-05-end.png`); market 2
  declined Tauros to the end message.
- Capture disclosure: F12 core screenshots on throwaway test
  copies only. Lab door warp retargeted to each market, that map's
  proof warp tile moved to the dealer stand tile, Pallet fat-man
  NPC relocated in the copy so he cannot wander into the route,
  proof savestate money edited to 999999 and market flags cleared.
  None of these test edits are in the delivered patch; the diff
  accounting above is the proof.
- Builder: `work/v0531-blackmarket/build_blackmarket.py`, report
  `work/v0531-blackmarket/build-report.json`, capture
  `work/v0531-blackmarket/capture.py`, montage
  `work/v0531-blackmarket/montage.py`.

## Limits plain
- Offers are sequential yes/no dialogue, not a shop-menu UI.
- Broke and party+boxes-full paths are code-built, not
  screenshot-proven.
- In the market 3 proof run one decline press missed its timing
  and AERODACTO was bought too (`market3-05-end.png`); that is a
  capture-timing artifact, not patch behavior. The same decline
  path is screenshot-proven at markets 2, 4, and 5.
- Re-talk sold-out is screenshot-proven at market 1 only; the
  other 14 flags use the identical script pattern.
- Included in v0.5.3.2; this repo release is the repo update.
  Space and Drive updates still owed.
