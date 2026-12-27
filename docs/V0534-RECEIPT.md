# Pokemon Muse v0.5.3.4 flooring receipt

Date: 2026-12-27

## What was wrong

Git-FED said some map flooring was off and pointed at the space images. Audit of the space images and current v0.5.3.3 renders found:

- Pallet and several towns: pale mint/cyan ground.
- Viridian and Pewter: washed white/gray pavement with a visible seam against tan ground.
- Lavender: washed pink/white rock and ground.
- Celadon and Fuchsia: too much tan/brown monotone.
- Saffron: washed white/gray pavement.
- Cinnabar: orange ground with a mint strip.
- Indoor: near-white grid tile, flat blue rugs reused across Center, bank, Mart upstairs, daycare and police rooms, mustard tile/rugs, and stale space frames still showing pre-autumn green flooring, including a neon lime Game Corner carpet frame.

Root cause: the v0.5.1 autumn recolor skipped low-saturation colors, and the v0.5.2 town tint skipped them again. Pale mint, cyan, cool gray pavement and white tile survived both passes.

## Fix

Palette-only tileset recolor. No map layout, warp, trigger, metatile, script, species name, trade, gift, evolution or Pokedex bytes were intended to change.

- 67 tileset palette blocks.
- 2,081 colors changed: 1,127 pale cool ground to cream, 763 indoor mustard to rust, 187 indoor blue rug to burgundy, 4 remaining saturated green to amber.
- Changed bytes versus v0.5.3.3: 4,141, all inside tileset palette blocks.
- Outdoor blue water and roofs were left alone. Blue recolor was limited to indoor tilesets.

## Patch

- File: `pokemon-muse-v0.5.3.4.ips`
- Size: 2,920,820 bytes
- SHA256: `e660fd7fe22c8cf2dcc547ea7c6b120128952edc654cac9d0d856abffb2244ab`
- Standalone patch from clean FireRed USA v1.0. Do not stack on v0.5.3.3 or any other lane.
- Flips round-trip: byte-identical in the builder.
- Patch only. No ROM delivered.

## Screenshot proof

- Montage: `proof/v0534-flooring/montage.png`, 9 maps before/after: Pallet, Viridian, Pewter, Lavender, Saffron, Center, Mart, Game Corner, Lab. Personally read. Pallet mint ground is cream, Viridian/Pewter white pavement is tan, Center blue rugs are burgundy, Mart pale floor is tan/rust, Game Corner gold zigzag is rust/brown, Lab white tile is cream.
- Emulator frame: `proof/v0534-flooring/warp-try2.png`, lab interior with cream tile and amber/brown rug. Title frame personally read earlier: purple Charizard POKE-META VERSION title intact.

Disclosure: the 9-map montage is rendered from ROM palettes and map grids, not 9 separate emulator town captures. Town capture attempts using warp retargeting landed in the wrong interior, so those frames were not used as town proof. Test-warp ROMs and savestates are internal only and are not in the delivered patch.

## Space

- Source updated: `~/workspace/ts-spaces/pokemon-museai/index.html`
- Added v0.5.3.4 filter chip and flooring section at the top, with `assets/v0534-flooring-montage.png` and `assets/v0534-lab-flooring.png`.
- Hero, marquee and first stat updated to v0.5.3.4.
- Image reference check: 93 images referenced, 0 missing.
- Purple Charizard cover locked and untouched: `assets/title-pokemeta-purple.png`, SHA256 `09eca06793c79f41f5c8948cd3c339fd512db8c2325f1d381752ebd343b5a2f0`, byte-identical to `proof/graphics/title-pokemeta-purple.png`. Never remove, regenerate, recolor or swap it.
- Live space publish still needs the parent agent artifact edit/publish for slug `pokemon-museai`, then live verification.

## Limits, plain

- Older space sections are version history and still show older flooring, including pre-autumn green frames. Current flooring is the new v0.5.3.4 section. A full stale-image removal pass was not done in this fix.
- Saffron pavement is warmer but still gray-tan. Lavender changed least.
- Mustard-to-rust is broad at 763 colors. Game Corner and Mart read warmer/rust in the montage, but gold accents are duller than before. Git-FED verdict needed.
- Black voids around small rooms in some older frames are camera framing, not flooring, and were not changed.
- This receipt ships in the v0.5.3.4 repository release (tag v0.5.3.4). Drive upload was not part of the flooring pass.
