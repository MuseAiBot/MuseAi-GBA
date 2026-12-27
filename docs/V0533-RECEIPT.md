# Pokemon Muse v0.5.3.3 Regional Fix Receipt

Date: 2026-12-27 (proof run completed ~03:42 EST)

## Patch

- File: `deliver/pokemon-muse-v0.5.3.3.ips`
- Size: 2,917,540 bytes
- SHA256: `3e4b4fb0e081ee167cc933b75de38ff123d9361cdfbd9799502723cb6d6088da`
- Standalone: apply to clean FireRed USA v1.0 only, do not stack on v0.5.3.2.
- Clean gate: 16,777,216 bytes, SHA1 `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc` (verified before build and before independent verify).
- Internal result SHA1: `7e8804e8b59adae1ac64313bcb501296f31673a7`, 16,777,216 bytes. Internal ROM stays in `work/v0533-regional-fix/`, never delivered.
- Builder: `work/v0533-regional-fix/build_v0533.py` (applies v0.5.3.2 internally, emits standalone IPS, Flips round-trip asserted byte-identical).
- Independent verification: Flips apply clean -> v0.5.3.3.ips reproduced internal SHA1 `7e8804e8...` exactly. IPS parse: 53,825 records (16,967 RLE), payload 3,908,068 bytes, trailing 0, record range 0x170-0xF61DDC, 0 overlapping records.

## Diff vs v0.5.3.2

488 changed bytes:

| Range | Bytes | What |
|---|---|---|
| 0x3DD9C-0x3DD9E | 3 | create hook target word repointed to create_wrap |
| 0x40B14-0x40B1B | 8 | GiveMonToPlayer entry hook to give_stub |
| 0x82A00-0x82A01 | 2 | generate hook word repointed to original trampoline (bypass old generate-time apply) |
| 0x1360D4-0x1360DB | 8 | BufferMonInfo entry hook to summary_stub |
| 0xCEFFDC-0xCF01AF | 467 of 468 | new stub code (1 byte matched existing 0xFF) |

New code claim: 0xCEFFDC-0xCF01B0, 468 bytes, inside a measured 0xFF run of 65,572 bytes (0xCEFFDC-0xD00000) in the v0.5.3.2 internal ROM. No collision with prior claims (regional ended at 0xCEFFDC).

Stub symbols: tramp_summary 0xCEFFDC, tramp_give 0xCEFFE8, summary_stub 0xCEFFF4, give_stub 0xCF0040, create_wrap 0xCF0052, apply_move 0xCF0078, a_table 0xCF015C.

Build note: the stub must be linked at its ROM address (`ld.lld-23 -Ttext=0x08CEFFDC`) before objcopy. An earlier unlinked build left symbol literals unresolved (summary call target 0x1, give branch to self) and softlocked the nickname prompt and summary screen in testing. That build was never shipped; the linked build is the one proven below.

## Root cause, plain words

1. Summary type: the summary screen never looked at the individual mon. `BufferMonInfo` copied both displayed types straight from species data (`gSpeciesInfo[species].types`), so a Pallet variant Tentakool showed ZAPPY/SPLASH and PIXIE never appeared.
2. Regional move: on v0.5.3.2 the move was applied at wild-generate time and was present in the wild battle (verified by parsing the enemy party mid-battle: STAR SWIFT in the moveset), but the previously caught regional Tentakool summary showed only VENOM STING/SCREECH WAVE/SQUEEZE WRAP. The exact overwrite step between battle and caught summary was not pinpointed; the fix does not depend on it, because the move is now applied at creation and again idempotently when the mon is given to the player, so no later step can leave it missing.
3. Battle type and effectiveness already worked on v0.5.3.2. The type-calc hook writes the regional type into the battle struct type2, and the effectiveness table is not at 0x24F050 in this build: it was already relocated to 0xF00000 (12 pointers to 0x08F00000, none to 0x0824F050), 123 entries, and already contains the PIXIE entries from the earlier fairy lane, including Dragon -> PIXIE (16, 9, 0) immunity, PIXIE attacking (9,1,20), (9,16,20), (9,17,20), (9,3,5), (9,8,5), and PIXIE defending (1,9,5), (6,9,5), (17,9,5), (16,9,0), (3,9,20), (8,9,20). BLAZE (10) and WINGED (2) are the standard Fire/Flying ids with existing entries. No effectiveness table entries were changed in v0.5.3.3.

## Fix

- Summary: hook `BufferMonInfo` (0x1360D4). After the original function runs, if the mon is not an egg and its personality high half is 0xA501-0xA503, displayed type2 is set to the regional type from the existing table at 0xB10100 (PIXIE 9 / BLAZE 10 / WINGED 2), unless type1 already equals it. Species type2 is hidden for variants; that is the display rule.
- Move at creation: the existing create hook (0x3DD98) now points to create_wrap, which calls the existing regional_create (0x08CEFC0D, nature stack arg preserved), then apply_move.
- Move at give: hook `GiveMonToPlayer` (0x40B14) to run apply_move before the original function, covering catch and gift paths.
- apply_move is idempotent: marker check, skip if the regional move is already in any slot, else first empty slot, else slot 1. PP is read from move data (0x08250C04 + move*12 + 4). Substructs are decrypted with pid^otId, checksum recomputed, re-encrypted.
- The old generate-time apply is bypassed: the generate hook word (0x829FC) points at its original trampoline 0xCEFBF8, so the move is not duplicated into a second slot.

## Proof (shipped v0.5.3.3 internal ROM, mGBA F12 core screenshots)

Montage: `proof/v0533-regional/montage.png`, personally read. Cells:

1. `v0533-1-enc.png`: non-variant wild REMOZOOM Lv18, "Wild REMOZO..." text. The 25% roll can fail.
2. `v0533-9-battlemenu.png`: variant REMOZOOM Lv17 battle menu, "What will SIRLEEKS do".
3. `v0533-drakecursor.png`: move list with DRAKE CLAW selected, PP 15/15, TYPE/DRAKE.
4. `v0533-drake-1.png`: "No effect on Wild RE..." after DRAKE CLAW. PIXIE immunity in battle.
5. `v0533-catch-5.png`: "Got it! REMOZOOM wa..." caught with BOSS BALL.
6. `v0533-summary-info.png`: summary info, Lv17 REMOZOOM, TYPE METAL / PIXIE, memo "Met in PANIC / JACKEL at lv 17".
7. `v0533-summary-moves.png`: move list SQUIRT GUN PP25/25, IRON SHELL PP15/15, MUD WATER PP10/10, STAR SWIFT (PIXIE) PP19/20.

Run facts (proof log `work/v0533-regional-fix/proof-v0533.log`):

- Real 25% roll, not forced. Encounters 1-8 non-variant, encounter 9 variant.
- Variant: REMOZOOM species 223, pid 0xA5014C15, moves (55, 334, 330, 129 STAR SWIFT), PP [25, 15, 10, 20] in the wild. STAR SWIFT took the empty slot 4.
- After DRAKE CLAW: enemy battler types (8 METAL, 9 PIXIE), enemy HP 41 full, lead HP 142. Enemy used STAR SWIFT once (PP 20 -> 19).
- Caught, nickname declined, party count 6, slot 6 pid 0xA5014C15 moves (55, 334, 330, 129) PP [25, 15, 10, 19]. Move persisted to the caught mon.
- Summary info TYPE METAL/PIXIE and moves page STAR SWIFT PP19/20 as above. The summary-info shot was retaken by paging Left from the saved summary state because the first info shot caught the black transition frame; same mon, same session state.

Capture disclosures:

- Internal proof savestate (slot 1, from the regional lane) loaded on the internal ROM. Party was edited in the earlier lane: 5 mons with room to catch, lead SIRLEEKS Lv50 with DRAKE CLAW in slot 4, LAGOONMARA with HONEY SCENT used to trigger encounters, BOSS BALL x99 used for the catch.
- The regional roll itself was not forced and no test-warp bytes are in the patch. Encounters were triggered with HONEY SCENT in the Pallet-area proof location.
- No ROM is delivered or uploaded. Patch only.

## Limits, plain

- Only Pallet / PIXIE / STAR SWIFT is screenshot-proven end to end this pass. Fuchsia BLAZE/FLAME PUNCH and Cinnabar WINGED/WING WHACK share the same code paths and tables but were not screenshot-proven here.
- Summary display replaces type2 for variants; the species second type is not shown for a variant. Party icons, dex habitat/category/area map, and battle party-switch type display are not regional.
- AI type calculations that read species data directly are not regional; battle effectiveness through the battle struct is.
- Variant palette shift can be subtle on dark sprites. Only the 3 existing towns roll variants.
- Move slot rule: first empty slot, otherwise slot 1 is replaced.
- The exact v0.5.3.2 step that dropped the move between wild battle and caught summary was not pinpointed; creation-time plus give-time application makes the result independent of that step, and the caught result is proven above.
