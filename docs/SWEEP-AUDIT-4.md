# FireRed Sweep Audit 4 (final accounting after everything approved, combined v0.2)

Audit date: 2026-12-24. Internal working audit only. No original text is reproduced
beyond short labels already recorded in build reports. Deliverable remains a patch,
never a ROM. Inputs: internal project file (rerun parser
internal project file, classification sets reproduced exactly),
internal project file, merged entries internal project file
(9,732 entries), `batches/POLISH-AUDIT.md`, internal project file.
Git-FED approved everything Dec 24, 2026 5:37 PM EST: renaming, vocabulary sync,
hard-coded mention sweeps, unused text, graphics-baked text.

## Headline: master partition, pending and untouched both zero

Master table rows: **12,389** (unchanged denominator; Wave 0 fix still not applied,
see Remaining gaps).

| Category | Master rows | Percent of master | Audit 3 | Change |
|---|---:|---:|---:|---:|
| Rewritten | 8,514 | 68.72% | 6,340 | +2,174 |
| Kept identical (reviewed, decided) | 1,592 | 12.85% | 2,331 | -739 |
| Excluded false positive / artifact | 2,283 | 18.43% | 2,283 | 0 |
| Decision-pending name tables | 0 | 0.00% | 1,435 | -1,435 |
| Truly untouched | 0 | 0.00% | 0 | 0 |
| **Total** | **12,389** | **100.00%** | **12,389** | |

Arithmetic check: 8,514 + 1,592 + 2,283 + 0 + 0 = 12,389.

How the +2,174 rewritten is composed, each term offset-verified:

- Audit 3 rewritten: 6,340.
- Decision-pending name-table rows now renamed: +1,435. Of these, 1,395 have a
  v0.2 entry at the exact master offset; the other 40 are covered by the containing
  fixed-field write at a corrected start (8 trainer-class rows, entry 3 bytes before
  the master row; 31 trainer-name rows, entry 1 byte after; 1 ability-region row,
  entry 3 bytes after). No pending row is left without a covering write.
- Audit 3 kept rows converted to rewritten by the approval wave: +739, counted as
  kept-classified master offsets that now carry a v0.2 entry. By entry origin:
  duplicate name copies 224, location/type/class sweep 147, Batch 10C names
  (location/nature slots sitting in kept rows) 131, Wave 5B decoration names 66,
  NPC/region/preset sweep 54, species/item/move/ability sweep 45, trainer sweep 38,
  Batch 10C vocabulary 25, Batch 9A swept labels 6, Batch 10D names 2, Wave 5 1.
  Sum: 739.
- 6,340 + 1,435 + 739 = 8,514. Kept falls by the same 739: 2,331 - 739 = 1,592.

Cross-checks that close:

- Excluded rows with a v0.2 entry: **0 of 2,283**. Nothing classified false
  positive was written.
- v0.2 entries at a master offset: 8,438. The 76-row gap to 8,514 rewritten is
  corrected-start and shared-string accounting already documented in Audit 3 and
  the v0.2 report (36 Audit 3 rewritten rows have no exact-offset entry because the
  write sits at the true start or a shared offset; 40 pending rows as above).
  Classification counts rows by owner; entries count writes. They are different
  units and the difference is itemized, not hidden.
- v0.2 cannot-apply: **0**. Every merged entry applied in place (9,421),
  repointed (153), or was already identical to the clean segment (158).
  9,421 + 153 + 158 = 9,732.

## Known total beyond the master table

Audit 3 known total was 13,139 (12,389 master + 750 drafted not-in-master).
The approval wave added whole categories the scanner never captured, so the
entry-offset denominator is now larger:

- v0.2 merged entries: 9,732 unique offsets; 8,438 in master, **1,294 not in
  master**. Master plus not-in-master entry offsets = **13,683 known string
  offsets**, before corrected-start deduplication (a small number of
  not-in-master entries are the true start of a master row, e.g. Wave 4 corrected
  starts, so 13,683 is an offset count, not a proven distinct-string count).
- Not-in-master entries by origin: Batch 10D item names 307, Wave 5 unused 266,
  Batch 9C 239, Batch 10C names 191, Batch 10A categories 89, Batch 9A 77,
  Batch 9B 42, species sweep 20, Wave 2 19, trainer sweep 14, Batch 7 10,
  Wave 4 7, Wave 5B 6, NPC sweep 2, and 5 singletons. Sum: 1,294.
- Audit 3 not-in-master kept drafts: 297, of which 50 now carry a v0.2 entry
  (swept labels), leaving 247 kept not-in-master strings. Audit 3 not-in-master
  rewritten: 453, of which 448 carry an entry (5 are shared/corrected-start).
- Name slots are slot units, not master rows, and must not be added to the
  partition: Batch 10C 901/901 applied, Batch 10D 1,125/1,125 applied,
  total **2,026 name slots**, plus 25 Easy Chat vocabulary copies (13 in place,
  12 repointed) and 227 duplicate name copies (178 in place, 46 repointed,
  2 duplicate-identical, 1 superseded by merge).
- Mention sweeps merged per offset, latest sweep wins: location/type/class 736
  rows, species/item/move/ability 854, trainers 357, NPCs/regions/presets 121;
  1,746 overlays on existing entries, 322 sweep-created entries from kept/label
  rows, 70 residual re-swaps. Sweep rows are overlays, not separate writes.
- Wave 5 unused leftovers: 271 parsed, 268 applied, 3 superseded by merge.
  Wave 5B decoration names: 72/72 applied, superseding Wave 2 kept rows;
  decoration coverage closes 121 of 121 entries renamed.
- Title graphics: 1 merged record, 6,489 bytes, CRAZYRED VERSION, counted
  separately from text entries. No text entry writes the title graphics region.
- v0.1 collisions: 15 of 15 resolved by true start/owner in v0.2, losers listed
  in the build report, none written.
- Build proof: clean base SHA1 gate PASS, header complement PASS, Flips round
  trip on a fresh clean copy byte-identical, 406,838 bytes changed, patch
  426,696 bytes. Drafted/merged and round-trip proven is not screenshot proof.

## Polish state

Polish Audit baseline: 7,059 active rewrites, 761 excess exact-duplicate copies.
Polish applied to the five worst surfaces, exact duplicates capped at 3:

- Batch 4: distinct 365 to 414 of 461, 49 rows changed.
- Batch 5: distinct 200 to 239 of 297, 41 rows changed.
- Batch 6: distinct 356 to 453 of 579, 97 rows changed.
- Batch 8: distinct 424 to 619 of 665, 539 rows changed, fragment cap 3 also
  applied, worst fragment now x3.
- Batch 10A Pokedex: distinct final sentences 47 to 214, finals capped at 5,
  167 rows changed.

Residual, honest: fragment-level repeats outside Batch 8 were not capped.
Batch 4 still carries fragments in up to 8 rows, Batch 10B description endings
were not polished (top 4 endings covered 315 of 681 descriptions in the audit;
recommended polish was 1,395 rows, minimum credible 813; applied polish touched
893 rows across the five surfaces, concentrated where players read most).
Exact-duplicate cap is done on polished batches; a fragment-cap pass on
Batches 4, 5, 6, 10B remains optional quality work, not a coverage gap.

## Remaining known gaps (every one)

1. **Screenshot proof per batch: pending.** Proven so far: Crazy Oak intro
   (5 shots), title screen CRAZYRED VERSION, Batch 1 playthrough in progress
   (navigation shots through Viridian at last check, curated proof set not yet
   delivered), v0.2 proof lane running. Batches 2-10, waves, battle, menus,
   Pokedex, Help/Fame/Teachy, Sevii, and rename surfaces (summary screen type
   names, bag item names, trainer cards) do not yet have delivered screenshot
   proof. Pixel-width verification beyond the 34-character guard is also still
   open, including 4 Help type-list rows and 12 trainer-sweep rows over
   34 chars flagged for screenshot decision.
2. **Type/status icon pills: UNVERIFIED.** Suspected in the 0x3C0000-0x3F0000
   UI region per GRAPHICS-TEXT.md; no offset proven, no edit made. If the pills
   are baked graphics, they still read the old type names while text tables say
   the new ones. Needs a summary-screen capture and tile match before any edit.
3. **Graphics assets located but not edited:** boot copyright screen, Game Freak
   logo/PRESENTS, PRESS START layer (kept accurate), A/B/START/SELECT/L/R button
   lettering (kept accurate on purpose), slot machine CREDIT/PAYOUT, big
   START/numerals and big word fragments (owning screens UNVERIFIED), font glyph
   sheets (format UNVERIFIED), tileset sign/building lettering per town
   (not isolated), title flame backdrop layer (not isolated), Trainer Card /
   diploma / Fame Checker frame / contest-minigame graphics in
   0x460000-0x480000 (not isolated). Only the FIRERED VERSION block was redrawn.
   Copyright attribution and physical button names stay exact by design.
4. **MEWTWO CAVE kept unchanged.** The Batch 10C location draft itself kept this
   name, consistently across slot, sign, and label, so v0.2 is internally
   consistent but this one location was not renamed. Renaming it is a one-name
   decision plus its mention rows.
5. **Version-identifier list left unchanged.** The RED/GREEN/EGG style list
   (with KYOGRE/GROUDON neighbours) reads as functional version identifiers, not
   preset player names; renaming those entries is a separate deliberate call.
   Two related sweep rows were reverted to kept original for the same reason
   (SAPPHIRE and TOXIC status labels, no pointer to repoint), and 4 Game Corner
   prize strings carry shortened price suffixes because no pointer exists to
   repoint. All recorded in the v0.2 report merge decisions.
6. **Easy Chat PSYCHIC word is PSYCHO** (type context won); the duplicate
   move-name copy cannot also win the same vocabulary word. One word, one winner,
   by necessity.
7. **Wave 0 denominator fix still open.** The master table was never updated
   with the 750 Audit 3 not-in-master drafts, corrected starts (Wave 2: 25,
   Wave 4: 7, Wave 1A: 1, Help chain: 41), or the approval-wave categories.
   Percentages in this audit use the original 12,389 denominator for
   comparability; the true string universe is the 13,683 entry-offset count
   above plus kept/excluded rows with no entry.
8. **Inventory false negatives remain possible.** Strings over 1,500 bytes,
   non-terminated fixed-width fields below the scanner floor, computed-addressing
   strings with no pointer, and graphics text the inventory cannot see may still
   hide outside every total here. Excluded classification rests on pointer trace
   plus decode/structure evidence per wave file; pointer absence alone was never
   the sole reason, and both wave files state the computed-addressing caveat.
9. **Reachability unverified for unused surfaces.** Japanese leftovers (13),
   decoration names/descriptions (121 entries), placeholder/blank slots (200),
   and Mystery Gift/Wonder Card messages are drafted, applied, and round-trip
   proven, but some may have no normal-play trigger; byte-level proof is their
   gate until a trigger path is built. Blank trainer structs have non-empty
   class/picture/party data, so script reachability is UNVERIFIED, not empty.
10. **Fragment repeats residual** as stated under Polish state. Quality, not
    coverage.
11. **Functional strings intentionally kept exact:** Mystery Gift survey
    password, credits personal names, header identity metadata, copyright
    attribution, button lettering. These are decisions, not gaps, listed so the
    kept count is not misread as unfinished renaming.

## Verdict

Coverage accounting is closed: master partition sums to 12,389 with pending 0
and untouched 0, excluded rows untouched by the build, v0.2 cannot-apply 0,
2,026 name slots applied, sweeps and unused/decoration/title merged, round trip
byte-identical. What remains is proof and polish, not writing volume:
per-batch screenshots and pixel-width checks, type-icon verification, the
MEWTWO CAVE and version-list calls, optional fragment polish, and the Wave 0
denominator fix for future audits.

## Files

- internal project file (this report)
- Inputs read only; no batch, wave, master, or build file was edited by this audit.
