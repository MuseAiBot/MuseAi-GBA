# Pokemon Muse v0.5.3.6 palette + balance receipt

Date: 2026-12-27. Batch ordered by Git-FED ("Do it"): Pallet boat palette-soften, Saffron saturation, Lavender ground, Misty/Koga soften. 2 workers (palette, balance), coordinator merge, all montages personally read.

## Patch
- `pokemon-muse-v0.5.3.6.ips`, 2,937,998 bytes, SHA256 `164a76d92b58ae30073f3b3ca3a96e0a1b739dc96bbe52e7d0ab382ea96f9e33`
- Standalone clean FireRed USA v1.0 (SHA1 `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`), do not stack. Flips round-trip byte-identical. Patch only, no ROM delivered.
- Merge vs v0.5.3.5: palette 48 + balance 7 = 55 changed bytes, 0 conflicts.

## Palette (48 bytes, 24 colors, 2 palette blocks only)
- Pallet boat/Route 21 water softened blue to teal (primary/general slots 4+6, 17 colors, e.g. `#4878d8->#388898`). Still clearly water, wave shading intact, surf channel/blockers/layout untouched. Water palette is global (69 maps), so teal is consistent everywhere; Vermilion/Pewter control checked.
- Saffron saturation verdict: garish. secondary/saffron_city slot10 4 colors toned to warm stone (e.g. `#d89868->#c8a078`). Shared only by Saffron City + Connection.
- Lavender ground: no Lavender-only ground slot (shared primary/general slot0, 72 maps). Safe compromise 3 colors to dusty mauve-tan (e.g. `#c8a058->#b8a070`); Lavender reads ghost-dusty vs plum roofs, Pewter/Viridian controls still warm. Full plum ground needs metatile/layout work, out of palette scope. Stronger variant render-tested and rejected (gray-washed every town).
- No layout/warp/blocker/metatile/script/species-name/trade/Pokedex changes. Renders are ROM palette/grid renders, not emulator captures; no surf/boot test (traversal untouched by construction).

## Balance (7 bytes, trainers 415/418 only)
- Misty: battle items Super+Super -> Super only; Starmie Lv23->22, Recover removed, Thunderbolt->Shock Wave (60bp never-miss; Psychic/Water Pulse/Sitrus kept). Heal cuts alone lost 3 segmented tests; binding wall was speed+OHKO race, Shock Wave lets counters survive one hit and answer.
- Koga: Hyper+Hyper -> Super+Super (Full Heal kept). Party/levels/moves/status untouched, ace Weezing Lv46 kept.
- Evidence: sim 1500/variant same prepared parties: Misty win 1.5% -> 67.2% (4.78 items avg, 1.97 alive); Koga 54.6% -> 72.4% (8.10 items, 2.21 alive). Segmented real-input: Koga WIN 26 turns, Full Heal x2 + Hyper x2 (was loss 34 turns, 13 items). Misty shipped build driver attempts 4-5 still losses (scripted driver item/bag fumbles, no status/heal-before-ace human lines); sim says beatable item-heavy, not driver-proven. Next lever if wanted: Sitrus->Oran or remove last Super Potion, at cost of easier human fight. Not gutted further to fit the driver.
- Segmented/scripted disclosure and bag-count flaw carry over from PLAYTHROUGH-CHECK-V0532.md. No other trainers/species/scripts/trades/IVs/held items touched.

## Purple Charizard cover LOCKED
`proof/graphics/title-pokemeta-purple.png` SHA256 `09eca06793c79f41f5c8948cd3c339fd512db8c2325f1d381752ebd343b5a2f0`, verified unchanged, top of combined montage. Never remove, regenerate, recolor, or swap.

## Proof
- `proof/v0536/montage-combined.png` (cover + palette before/after + balance frames, personally read)
- `proof/v0536-palette/montage.png` + before/after PNGs; `proof/v0536-balance/montage.png` + frames
- Worker reports: `work/v0536-palette/REPORT.md`, `work/v0536-balance/REPORT.md`, merge `work/v0536-merge/merge-report.json`

## Still owed / limits plain
- This receipt ships in the v0.5.3.6 repository release (tag v0.5.3.6). Space publish and Drive upload for v0.5.3.6 were not part of the palette/balance batch.
- Git-FED verdict needed: global teal water strength, Lavender ground strength, Misty human difficulty (sim-beatable, driver-unproven).
