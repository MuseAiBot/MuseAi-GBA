# Combined v0.3 Spot Screenshot Proof

Date: 2026-12-24 evening EST. Patch only, no ROM delivered.

## Build under test

- Patch: internal project file
  SHA256 `add20604440505885d73e8d2f67236ba7e8a2de11a919301f2c690eb61e1ce17`
- Applied internally with Flips to a fresh copy of the clean base
  clean FireRed (USA) base.
  Clean base SHA1 gate PASS: `41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc`
  Patched internal SHA1: `5c0b06fd032e49ebfa6d10f70590e47713c33f8d`,
  byte-identical (`cmp` clean) to the internal build.
- Capture: mGBA 0.10.5 SDL, Xvfb display :95, F12 core screenshot per
  internal project file, never x11grab. Driver internal project file
  (adapted from internal project file), blind key timing, every curated
  shot visually read and pixel-checked.
- Navigation: one fresh new-game playthrough, no savestate loads, no
  cheats. Title, Help/Controls, Oak intro, player name A, rival name
  AAAAAA (blind A-taps filled the rival name field; disclosed, it does
  not affect any target screen), bedroom, downstairs, outside in PANIC
  TOWN, north grass Oak stop, led to lab, starter BULBAZILLA chosen,
  nickname entry opened and confirmed empty so the species name stands,
  rival picked his starter, then Start menu, party, CHECKUP summary
  pages. 79 navigation frames (`nav-*.png`) are kept beside the
  curated set.

## Curated screenshots, transcription, and what each proves

All 6 curated shots are native 240x160, pixel-checked non-black
(71.88 to 100.00 percent non-black, 42 to 166 colors; table below).
The 5 tasked targets are shots 1 to 5; shot 0 is a bonus title frame
from the same playthrough.

0. `v03-00-title.png` - "Pokemon / CRAZYRED / VERSION / PRESS START /
   (c)2004 GAME FREAK inc."
   Bonus: title graphics rename still merged in v0.3, copyright intact.
1. `v03-01-oak-intro.png` - "HELLO THERE! DR. CHAOS here! /
   Yes, THE Chaos!"
   Proves the v0.2 residual 1 fix: the Oak intro now says DR. CHAOS,
   not PROF. OAK. No overflow.
2. `v03-02-summary-info.png` - "MON SCOOP / Lv5 BULBAZILLA /
   No 001 / NAME BULBAZILLA / TYPE [LEAFY] [TOXIC] / OT A /
   IDNo 61237 / ITEM NONE / TRAINER MEMO / NAP nature. /
   Met in PANIC TOWN at Lv 5."
   Proves the v0.2 residual 2 fix on the summary page: the type pills
   are renamed graphics, LEAFY and TOXIC, not GRASS and POISON.
   Species, nature, and location renames also render. No clipping;
   both pills fit their boxes.
3. `v03-03-summary-moves.png` - "MOVE LIST / Lv5 BULBAZILLA /
   [BORING] RUDE TACKLE PP35/35 / [BORING] SCARY GROWL PP40/40 /
   - PP-- / - PP--"
   Proves the type pill fix on the moves page: both move type pills
   read BORING, not NORMAL. Move renames render, no clipping.
4. `v03-04-summary-skills.png` - "MON SKILLS / Lv5 BULBAZILLA /
   HP 20/20 / ATTACK 10 / DEFENSE 12 / SP.ATK 11 / SP.DEF 10 /
   SPEED 9 / EXP. POINTS 135 / NEXT Lv. 44 /
   ABILITY LEAF RAGE / Leafy surges at low HP!"
   Proves the v0.2 residual 3 fix: the ability description now says
   "Leafy surges at low HP!", not "Grass surges". Ability rename
   LEAF RAGE renders. No overflow.
5. `v03-05-lab-mon-balls.png` - "They hide in these / MON BALLS."
   Lab dialogue during the starter speech (Oak, rival, and player at
   the starter table). Proves the v0.2 residual 4 fix: lab dialogue
   now says MON BALLS, not POKE BALLS. The fuller sequence was also
   read in game: "Three POKEMON sit here." (nav-lab1), "Haha!"
   (nav-lab-box1), then this box, then "When I was young, I was a
   serious TRAIN..." (nav-lab-box3, typing) and "A got the
   BULBAZILLA from DR. CHAOS!" (nav-starter-got1).

## Pixel check

| File | Size | Bytes | Non-black | Colors |
|---|---|---:|---:|---:|
| v03-00-title.png | 240x160 | 15429 | 27600/38400 (71.88%) | 166 |
| v03-01-oak-intro.png | 240x160 | 4422 | 38207/38400 (99.50%) | 42 |
| v03-02-summary-info.png | 240x160 | 5686 | 38400/38400 (100.00%) | 45 |
| v03-03-summary-moves.png | 240x160 | 4572 | 38400/38400 (100.00%) | 42 |
| v03-04-summary-skills.png | 240x160 | 6217 | 38400/38400 (100.00%) | 50 |
| v03-05-lab-mon-balls.png | 240x160 | 7152 | 32151/38400 (83.73%) | 80 |

Black pixels are text glyphs, letterbox, and sprite outlines. No
curated shot is a black transition frame; one navigation frame
(nav-bed-align2) was a legitimate all-black stair-warp transition and
is not in the curated set.

## Overflow, clipping, and residuals

- No text overflow or clipping in any curated shot. The renamed type
  pills (LEAFY, TOXIC, BORING) fit their pill boxes; BULBAZILLA and
  the longest dialogue lines fit.
- All 4 v0.2 residuals are fixed on screen in v0.3: DR. CHAOS intro,
  renamed type pills on summary and moves pages, "Leafy surges"
  ability description, MON BALLS lab dialogue.
- No new residual was spotted on the screens visited. Honest limits:
  this is a spot proof of the 5 tasked screens plus title, not a
  full-game pass. Slot-machine TOKENS/JACKPOT graphics, description
  ending polish beyond the ability line, and later-game screens were
  not visited in this run. The rival name AAAAAA and the starter's
  NAP nature / IDNo 61237 are playthrough artifacts, not patch text.
- Menu text read in game this run: CONTROLS, NAME TIME?, RIVAL's
  NAME?, BULBAZILLA's name?, PANIC TOWN banner, CHAOS: FREEZE!,
  POKEMON, BAG, A, SAVE, TWEAKS, BAIL, CHECKUP, ITEM, CANCEL,
  MON SCOOP, MON SKILLS, MOVE LIST, TRAINER MEMO.
