# Pokemon Muse v0.5.3 Merge Receipt

Date: 2026-12-26 EST. Patch only, no ROM delivered.

## Patch
- File: `deliver/pokemon-muse-v0.5.3.ips`
- Bytes: 2,908,742
- SHA256: `984a039449ead9e6ba5035c2ad8cf4260a784bc46be985fa7e825092e20d1fea`
- Standalone: clean FireRed USA v1.0 (SHA1 gate
  `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc` passed) straight to v0.5.3.
  Do not stack on v0.5.2 or any lane patch.
- Flips create from clean, apply-back to clean byte-identical round-trip.
- Merged internal SHA1 `cb1cc84ee3895ecfd430728ca9e91264f3ea84af`,
  16,777,216 bytes. Changed vs v0.5.2: 2,112,945 bytes; vs clean:
  3,741,773 bytes. Patch is large because regional variant tiles are
  1.95M changed bytes of mostly incompressible sprite data.

## Lanes folded in (changed bytes vs v0.5.2)
- Dialogue (urban classes, 155 names, town/gym culture, police quest)
  via maptext patch, which already contains dialogue shortened:
  maptext total 21,131. Claim dialogue `0xA40000`, maptext `0xAC0000`.
- Art 103,036: backs/shiny/party icons 25/25, 20 item icons,
  trainer MUST sprites. Claim `0xA60000-0xA793E8`.
- Balance 1,779: trainer curve +12% cap 92. No free-space claim.
- Megas 14,737: 3 starters battle-only, KEY STONE manual trigger.
  Claim `0xA80000-0xA839DC`.
- Mart/daycare 8,425: all 12 marts upstairs volunteer center
  (deleter/relearner/tutor), daycare woman in Cerulean house.
  Claim `0xB00000-0xB020F4`.
- Regional 1,953,603: Pallet/Fuchsia/Cinnabar variants, 25% roll,
  palette + headband, no new species slots. Claim `0xB10000-0xCEFFDC`.
- Story delta vs dialogue lane 10,474: Black Rocket, professor
  recording, police evidence-not-enough, Mewtwo scapegoat.
  Claim `0xAE0000-0xAE275C`.

## Conflict accounting (measured, not assumed)
Pairwise byte overlap of every lane against v0.5.2: the ONLY overlaps
are dialogue/maptext/story, because maptext and story both contain the
dialogue lane. Art, balance, megas, mart, regional are byte-disjoint
from each other and from dialogue/maptext/story: 0 conflicts overwritten.
Merge order: v0.5.2 + art + balance + megas + mart + regional + maptext
(dialogue shortened) + story-delta-vs-dialogue. Story wins 107 bytes
where it and maptext both rewrote the same phone NEWS/TV text
(`0x18d441-0x18d4ce`): story NEWS shows in long form, not shortened.
Everywhere else maptext shortening stands.

## Black market: NOT in v0.5.3, not merge-ready
`pokemon-muse-v0.5.3-blackmarket-lane.ips` (1,712,714 bytes, built
00:54 EST, proof captures still running, no receipt yet) claims
`0xB20000-0xB21928`, which sits INSIDE the regional claim
`0xB10000-0xCEFFDC`. Measured: 6,252 of its 6,285 changed bytes
collide with regional variant data. Folding it in as-is would corrupt
regional sprites. It is byte-disjoint from every other lane.
Fix: rebuild black market with free_start in a measured free run of
the merged ROM, e.g. `0xA84000` (free run `0xA839DC-0xAC0000`,
247,332 bytes) or `0xEB0000` (free run `0xEB0B20-0xF00000`), then
re-merge as v0.5.3.1. Do not ship the current blackmarket lane
stacked on v0.5.3.

## Proof
- Montage personally read: `proof/v053-merge/montage.png` — merged
  Pallet boat, merged menu (DEX APP/POKEMON/BAG APP/SAVE/SETTINGS/
  LOG OUT), autumn Town Map PANIC/JACMEL, mart upstairs volunteer
  center, regional TENTAKOOL caught with SIRLEEKS back sprite, story
  phone BLACK NEWS, art item icons, daycare madame in town.
- Fresh F12 core screenshots on the merged ROM itself:
  `proof/v053-merge/merged-03-state.png`, `merged-04-menu.png`
  (mart proof savestate loaded on merged build, disclosed; no
  test-warp bytes in the patch). Other montage cells are the lane
  proofs, whose bytes are identical in the merge by construction.
- Builder: `work/v053-merge/merge.py`, stats
  `work/v053-merge/merge-stats.json`, overlap analysis
  `work/v053-merge/analyze.py`.

## Limits plain
- Black market excluded for the collision above; 5 markets, one-time
  hard-to-find Pokemon purchases are built in that lane but unmerged.
- Mega stones still not obtainable in normal play (KEY STONE manual).
- Regional move/type display not proven in caught summary (lane
  receipt); variant is palette + headband, 3 towns only.
- Story quest panels builder-verified, not each screenshot-proven;
  phone NEWS is screenshot-proven. Story NEWS/TV text not shortened.
- Balance is simulation-proven, not human playthrough.
- Regional variant backs derive from v0.5.2 backs, not the new art
  backs. Space v0.5.3 update done (`docs/SPACE-V053-RECEIPT.md`); this repo
  release is the repo update. Drive v0.5.3 backup still owed.
