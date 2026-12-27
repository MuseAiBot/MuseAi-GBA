# Pokemon Muse v0.5.3.7 receipt (coordinator merge of 5 lanes)

Date: 2026-12-27 EST. Patch only. No ROM delivered. This receipt
ships in the v0.5.3.7 repository release (tag v0.5.3.7).

## Patch

- File: `deliver/pokemon-muse-v0.5.3.7.ips`
- Bytes: 2,961,582
- SHA256: `33b25fb1b6b373f67ba61812b34705973476fea16cfebd42c469df78aa4e5f1d`
- Standalone against clean FireRed USA v1.0 (SHA1
  `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`, local base file). Bring your own clean game.
- **Do not stack.** Do not apply on top of v0.5.3.6 or any earlier patch.
  This patch replaces them.
- Flips round-trip: clean base + this IPS = merged internal ROM,
  byte-identical (merged internal SHA1
  `7120486c6294a92fa3bf7144a6328c92b6dad707`, internal work file only).
- Changed vs clean base: 3,797,219 bytes. Changed vs v0.5.3.6: 37,128 bytes.
- Purple Charizard cover LOCKED, hash verified unchanged:
  `graphics/title-pokemeta-purple.png` SHA256
  `09eca06793c79f41f5c8948cd3c339fd512db8c2325f1d381752ebd343b5a2f0`.
  Never remove, regenerate, recolor, or swap.

## What shipped in v0.5.3.7 (all 5 lanes merged)

1. **Palette** (`v0537-palette/REPORT.md`): water teal strengthened
   one more step everywhere (main `#388898 -> #309888`); Lavender Town
   ground is now ghost-plum, Lavender-only (cloned metatiles + secondary
   palette slot 7, now in use). Traversal asserted identical cell by cell
   (collision/elevation/behavior, warp cells byte-identical). Pewter and
   Viridian control renders pixel-identical.
2. **Balance** (`v0537-balance/REPORT.md`): Misty Starmie held item
   Sitrus -> Oran (1 byte, `0x23C646`); Difficulty Desk reconnected
   (Pallet lady script pointer restored to `0x08F40854`, 3 bytes), Easy
   prompt proven live. Misty driver WIN proven on the lane (14 turns,
   1 completed attempt; sim 78.0% for the prepared party). Koga untouched.
3. **Tropius/Luvdisc** (`v0537-tropius-luvdisc/REPORT.md`):
   BANANASAUR (Tropiusy 369 + BANANASAURITE item 56) and HEARTTHROB
   (Luvdiscpop 325 + HEARTTHROBITE item 57) as battle-only mega forms via
   held stone + KEY STONE, with move/name/ability/type/stat swaps in
   battle RAM only. Stones are one-time gifts (Safari Entrance ranger
   flag `0x4C3`, Vermilion House1 fisher flag `0x4C4`). Claim
   `0xA87000-0xA899F8`.
4. **Reversible Eevee** (`v0537-reversible/`, merged build in
   `v0537-merge/`): KEY STONE in battle cycles the Eevee line
   Eevee -> Vaporeon -> Eevee -> Jolteon -> Eevee -> Flareon -> Eevee ->
   Espeon -> Eevee -> Umbreon -> Eevee, battle RAM only, party species
   never written. No held stone needed for Eevee line. Claim
   `0xAA4000-0xAAA544`.
5. **Decisions** (`docs/V0537-DECISIONS.md`, no ROM): patch free
   forever, never sell ROM/patch/builds; sell only what Git-FED owns
   (original guide/art, subscription perks on his one shop). Official
   scope B recommended (polish + one bounded content batch, then declare
   official; evidence-archive story batch recommended inside B).
   Difficulty two-mode (Story default, opt-in Hard from items/AI/status/
   berries/ace movesets, no level inflation). Picks are Git-FED's.

## Merge accounting (every lane byte accounted)

Merge order: v0.5.3.6 internal (SHA1
`d93e44048dfebcf80f869fe5fa0cdf360cb12dcd`) + palette + balance +
tropius, then modified reversible rebuilt on top. Each lane IPS applied
to v0.5.3.6 reproduces its lane internal ROM byte-identical (asserted).

Changed bytes vs v0.5.3.6, per lane: palette 665, balance 4,
tropius 10,647, reversible (lane original) 25,967.

Pairwise intersections vs v0.5.3.6: palette x balance 0, palette x
tropius 0, palette x reversible 0, balance x tropius 0, balance x
reversible 0. **Only conflict: tropius x reversible, 6 bytes** — the low
2 bytes of each of the 3 KEY STONE pointers both lanes repointed:
`0x250328-0x250329` (battle opcode 0x83 handler), `0x3DB9B0-0x3DB9B1`
(KEY STONE description), `0x3DB9C0-0x3DB9C1` (KEY STONE battle use
function). The 3rd byte of each pointer (`0x25032A`, `0x3DB9B2`,
`0x3DB9C2`) was changed only by reversible (`0xA8 -> 0xAA`, tropius kept
the v0.5.3.6 `0xA8`), so 9 pointer bytes total were in semantic
conflict; the 4th byte `0x08` never changed.

Resolution (merged behavior, implemented in the copied reversible build
`v0537-merge/build_reversible_merged.py`, lane originals untouched):

- Opcode 0x83 handler `0x250328` -> merged dispatcher `0x08AAA185`. It
  peeks battler/species **before** consuming the script cursor/flag:
  Eevee line (133/134/135/136/196/197) does its own consume + form
  shift; anything else tail-calls the tropius 5-mega handler
  `0x08A8970D` (address read from the tropius-merged ROM pointer), which
  consumes itself. Starter megas keep the tropius handler's exact
  behavior including move/name swap; the reversible lane's 3-starter
  reimplementation was removed, not shipped.
- KEY STONE battle use `0x3DB9C0` -> `0x08AAA101`. Eligibility: Eevee
  line, or any of the 5 mega species+stone pairs (3/52, 6/53, 9/54,
  369/56, 325/57), not already mega.
- KEY STONE description `0x3DB9B0` -> `0x08AAA0C0`, text: "Use in
  battle. MEGA a / MON with its stone, or / shift EEVEE forms!"
  (proven live in bag screenshot).
- Reversible claim asserted all-FF on the tropius-merged ROM before
  rebuild (tropius claim ends `0xA899F8`, clear of `0xAA4000`).
- Eevee sprite/palette region `0xAA4000-0xAAA0C0` byte-identical to the
  reversible lane original.
- Final check: every palette and balance lane byte present in merged;
  tropius lane bytes present except exactly the 6 shared pointer bytes
  above. Arithmetic: 665 + 4 + 10,647 + 25,818 (merged reversible
  delta) - 6 shared = 37,128 changed vs v0.5.3.6. Matches.

One coordinator fix beyond the lane build, found in merged proof: after
Eevee -> Vaporeon -> Eevee, party HP showed 203/130 (engine copies
battle HP to party after damage; Vaporeon max is 205, Eevee party max
130). `do_form` now also syncs party HP capped at party max on every
shift (party index from `gBattlerPartyIndexes 0x02023BCE`, party at
`0x02024284`). Re-proven live with Eevee in party slot 2: party Eevee
128/130 after shift-back, slot 1 untouched 200/200.

## Emulator proof on the merged ROM (mGBA F12 core screenshots)

Montage: `images/v0537-combined-montage.png` (1440x2422, SHA256
`a466b3567324336575f53b8c7a3d94caf43152503eaae5e77cc063eb63424c09`),
personally read: cover top, boot title, KEY STONE desc, palette renders,
Misty win + Difficulty Desk, BANANASAUR/HEARTTHROB, gifts, Eevee forms
sheet, merged reversible frames, party after, mega regression, summary.

Disclosed test states (edited savestates from the v0.5.2 proof template,
party Lv50, KEY STONE + stones in bag; real wild battles on Route 1;
no test edits in the patch): `v0537-merge/make_states_merged.py`,
driver `v0537-merge/drive_merged.py`.

- **Eevee shift there and back: PASS.** Eevee (party slot 2, switched
  in) KEY STONE -> Vaporeon back sprite in battle
  (`v0537/fix-14-vaporeon.png`); battle RAM species still 133,
  stats 85/80/85/130/115, ability 11, types 10/11, HP 203/205 after a
  hit, form state `0xC6`. Second KEY STONE -> Eevee sprite back
  (`fix-17-back-menu.png`); RAM stats exactly 75/70/75/65/85, ability
  50, types 7/0, HP 128/130, state `0xC1` (next shift would be
  Jolteon, cycle correct). Escaped; party screen EEVEE 128/130, rest of
  party untouched (`fix-22-party-after.png`); summary No.133 EEVEEPOP,
  normal sprite/types (`eevee-25-summary-after.png`).
- **Mega regression through merged handler: PASS.** Tropiusy holding
  BANANASAURITE KEY STONE -> BANANASAUR sprite + moves DRAKE CLAW /
  GIGA SIP / SKY ACE / SUN BEAM (`mega-07-mega.png`, `mega-09-moves.png`);
  battle RAM species 369, stats 118/123/81/122/117, ability 47, types
  12/16, moves 337/202/332/76, PP 15/10/20/10, item 56, nickname bytes
  BANANASAUR — exact match to the tropius lane's expected values.
- **Boot title: PASS.** Fresh boot reaches POKE-META VERSION purple
  Charizard title (`v0537/boot-03-menu.png`).

## Limits, plain

- Reversible: only Eevee -> Vaporeon -> Eevee proven live end to end on
  the merged ROM. Jolteon/Flareon/Espeon/Umbreon shifts use the same
  code path and form table (sprites in forms sheet, state byte verified
  pointing at Jolteon next), but were not each driven live.
- Reversible HP: battle HP box numbers lag the real values while
  shifted (box showed 128/130 as Vaporeon, 203/130 after shift-back;
  real RAM values were 203/205 and 128/130). Display only.
- Reversible HP: if a battle **ends or you switch out while shifted**
  (e.g. win as Vaporeon), party HP can sit above party max (observed
  203/130) until healed or shifted back in a later battle. No crash
  observed; party screen displays it and the next battle starts with
  that HP. Shift back before ending the battle to avoid it. A battle-end
  hook to cap it was not added in this merge.
- Mega forms (all 5) and Eevee forms are battle-only: no Pokedex entry,
  no summary/party/PC form, no evolution animation. Manual KEY STONE
  trigger costs the item turn. Switching out loses the form. Reopening
  bag/party in battle redraws the base sprite (stats stay shifted).
  HP box and "What will X do" keep the base name. Mega HP does not rise.
  Stones are one-time gifts; losing one cannot be re-obtained.
- Palette: Lavender proof is ROM renders + asserted traversal identity
  + boot; no emulator walk into Lavender Town this round. Small tan
  slivers remain at some cliff/tree bases in Lavender (uncloned edge
  metatiles). Teal strength and plum strength are the lane picks;
  variants exist in the palette lane if Git-FED wants softer/deeper.
- Balance: segmented proof, one prepared party, scripted driver, not a
  continuous playthrough and not a human hand. Misty win is 1 completed
  driver attempt. Difficulty Desk Easy prompt proven live; kit-grant
  branches and NG+ desk byte/pointer-verified, not played through.
  Difficulty is a starting-kit choice, not an AI/level switch.
- Tropius/Luvdisc: Luvdisc HEARTTHROB and Charizard starter mega were
  proven on their lanes; merged-ROM live regression drove Tropius
  BANANASAUR only (same tail-call path for all 5 megas). Gift repeat-talk
  screenshot-proven for HEARTTHROBITE; BANANASAURITE repeat uses the
  identical script pattern, not captured clean.
- Decisions lane is recommendations only. Free/paid, scope, and
  difficulty picks are Git-FED's; nothing was sold, posted, or published.
- Repository release v0.5.3.7 carries this receipt; space and Drive
  updates were not part of the merge batch.
