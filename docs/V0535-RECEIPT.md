# Pokemon Muse v0.5.3.5 layout flooring receipt

Date: 2026-12-27. Batch ordered by Git-FED: layout flooring defects + Fuchsia/Cinnabar regional proof. 5 workers, coordinator merge personally read all montages.

## Patch
- `pokemon-muse-v0.5.3.5.ips`, 2,937,970 bytes, SHA256 `9e8688f9c42aa018d00aa9ffda9d3dd0f99f0ea40cbb7b55c409403929068181`
- Standalone clean FireRed USA v1.0 (SHA1 `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`), do not stack. Flips round-trip byte-identical. Patch only, no ROM delivered.
- Merge vs v0.5.3.4: A 106 + B 7,193 + D 160 = 7,459 changed bytes, 0 conflicts.

## Fixed
- Ghost Town/Lavender floating brick: 53 doorstep-pad cells replaced with parity ground, collision/elevation/behavior identical, no warp/trigger/object cells touched. Tradeoff: entrances lose orange cue; one small brick row remains in render.
- Black voids: border metatile black→warm wood (143 layouts), SS Anne black→rust (8), in-grid void tiles 6,585/128 layouts, collision+elevation preserved, 1 event void tile skipped. Black pixels player house 2F 13,056→0, SS Anne 26,112→0, Mart 16,190→1,086, Pewter Gym 10,648→2,968.
- Weather seams (4 header bytes): Route1 RAIN→SUNNY_CLOUDS (Pallet clear kept; Route 1 loses early rain), Saffron THUNDERSTORM→RAIN, Saffron connection SUNNY→RAIN, Five Island Water Labyrinth DOWNPOUR→RAIN.
- Saffron pavement gray-tan→amber/burgundy; Lavender tower/roofs→deep plum/ghost violet (ground is shared tan, unchanged); Game Corner gold accents restored exact pre-v0.5.3.4 (23 colors), Mart shelf gold restored (4), flooring not reverted. 81 colors/160 bytes, 4 secondary palette blocks only.
- Stale space montages: source cleaned in the layout pass, NOT published in that pass. 17 figures/assets removed, merge+phone montages recomposed (6 stale cells cut/swapped incl. green Town Map→autumn), 6 kept as labeled version history. After: 75 assets/75 refs, 0 missing/orphans, desktop+mobile 0 broken/0 errors/0 overflow.
- Fuchsia + Cinnabar regional proof (real 25% roll, mGBA F12): Fuchsia REMOZOOM summary METAL/BLAZE, BLAZE FLAME PUNCH PP15/15, ROCK SHOTS super effective only via BLAZE. Cinnabar TENTAKOOL summary ZAPPY/WINGED, WINGED WING WHACK PP35/35, MUD IN EYES no effect only via WINGED. Non-variant encounters also shown. Savestate edits disclosed in `work/v0535-regional/RECEIPT.md`; ROM/roll untouched.

## Not fixed / limits plain
- Pallet boat blue water rectangle NOT edited: it is the Route 21 surf channel (x7-10) + boat stand tile; narrowing breaks surf/boat, within-water swaps render as floating cliff ledges (rejected, in montage-a). Real reshape changes walkable land→water blockers and needs Git-FED explicit approval + surf/boat emulator test. Palette-softening blue is the other route.
- Montages A/B/D are ROM palette/grid renders, not emulator town captures; regional montage is real F12. Merged patch not emulator boot-checked in a small room this pass.
- Saffron saturation and Lavender uniform ground need Git-FED verdict. This receipt ships in the v0.5.3.5 repository release (tag v0.5.3.5). Space publish and Drive upload for v0.5.3.5 were not part of the layout pass.
- Remaining older space frames kept as labeled history (no current replacements in proof/); re-shoot interiors on v0.5.3.5 is next cleanup.

## Purple Charizard cover LOCKED
`proof/graphics/title-pokemeta-purple.png` and space asset byte-identical SHA256 `09eca06793c79f41f5c8948cd3c339fd512db8c2325f1d381752ebd343b5a2f0`. Never remove, regenerate, recolor, or swap.

## Proof
- `proof/v0535-layout/montage-combined.png`, `montage-a.png`, `montage-b.png`, `montage-d.png`
- `proof/v0535-regional/montage.png`
- `proof/v0535-space/` desktop/mobile first screens + CLEANUP-AUDIT.md
- Worker reports: `work/v0535-layout-a/REPORT-A.md`, `work/v0535-layout-b/RECEIPT-B.md`, `work/v0535-layout-d/RECEIPT-D.md`, `work/v0535-regional/RECEIPT.md`, `work/v0535-merge/merge-report.json`
