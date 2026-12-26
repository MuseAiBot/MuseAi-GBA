# Pokemon Muse v0.4 Merged Screenshot Proof

Date: 2026-12-26 EST. Patch-only project; internal merged ROM never delivered/attached.
Capture: mGBA F12 core screenshot only (never x11grab), per proof/SCREENSHOT-METHOD.md.
Driver: work/drive_v04.py (adapted work/drive_v03.py), Xvfb display :87, pyboy-venv python.
Montage: v04-montage.png (9 curated shots, 2x nearest-neighbor, labeled).

## ROM identity - IMPORTANT rebuild during run
- SHA1 at start (recorded before capture): 7753475ed9d5f63c0485022f0b0035aadf119c31
- The curated set below was captured from that build loaded in mGBA memory.
- At 06:27 EST the file on disk was rebuilt by another process (mtime 11:27 UTC);
  current SHA1 after the run: 9258c0f796bdfba5c36828480401cb2c65b8daa3.
  I did not modify the ROM or any deliver/*.ips.
- Recheck frames on the current build (recheck-*.png): party and summary are
  visually identical to curated 04/02 (BULBASAUR Lv27, NAME BULBAZILLA,
  TYPE SHADY/SPOOKY). Recheck title/shop/PC frames landed on pre-screens
  (title transition, BUY/SELL/BYE menu, "AA fired up the PC!"), so they are
  not curated proof of those screens on the new build. Re-shoot the full set
  on the final build before shipping if the rebuild changed visuals.

## Curated shots (9 real F12 240x160, each visually read + pixel-checked)

1. v04-01-title.png - "Pokemon / POKE-META VERSION / PRESS START /
   (c)2004 GAME FREAK inc." Purple Charizard + purple borders, green band.
   Fresh boot, no savestate. No stale palette risk.
2. v04-02-starter-summary.png - "MON SCOOP / Lv27 BULBASAUR / No 001 /
   NAME BULBAZILLA / TYPE SHADY SPOOKY / OT A / IDNo 47452 / ITEM NONE /
   TRAINER MEMO / HERMIT nature. / Met in PANIC TOWN at Lv 5."
   Dark Bulbasaur-line sprite, dark/purple summary interface.
   Savestate: bulbasaur-line-dark-internal.ss1 copied to v04-states;
   summary opened fresh from party, so interface/sprite palettes loaded
   from merged ROM. Header BULBASAUR is the stored nickname in that
   savestate; species NAME field shows renamed BULBAZILLA.
3. v04-03-wild-battle.png - "PIDGEPOP Lv4 / SQUIRTLE Lv6 23/23 /
   RUDE TACKLE, TAIL WAG, VOID SLAP, VOID SLAP / PP 35/35 / TYPE/BORING"
   Dark HP boxes, city battle background, grey/rock Squirtle sprite,
   renamed wild species + moves. Battle triggered fresh in Route 1 grass
   after loading weather-internal.ss2, so battle UI/background/species
   loaded from merged ROM. SQUIRTLE is stored nickname. Note: two empty
   move slots both read VOID SLAP. Rain message seen in nav frames
   ("It is raining!").
4. v04-04-party-menu.png - "BULBASAUR Lv27 66/66 / Pick POKEMON or CANCEL!"
   Dark party interface, dark Bulbasaur party icon. Same savestate as 02,
   party opened fresh. Nickname disclosure as 02.
5. v04-05-shop-buy-list.png - "MONEY 3080 / MON BALL 300 / HEAL JUICE 500 /
   POISON CURE 500 / SPRING WATER 500 / CANCEL / The classic trap. Throw
   it at a wild Pokemon, pray it shuts! No mercy."
   Dark shop interface, renamed items. Prices are the doubled
   simple-economy prices (150->300, 250->500), matching
   proof/double-prices/double-prices-viridian-shop.png.
   Savestate: shop-interface-proof merged.ss8 (Viridian mart, at clerk);
   buy list opened fresh. Clerk dialogue read: "HEY! MART! Need help?",
   "Anything else, shopper?!", "Come back! PLEASE!"
6. v04-06-pc-menu.png - "LOOT STORAGE / INBOX / TURN OFF /
   What now, legend?" Dark PC menu. This is the bedroom PC
   (encounters-internal.ss1, walked to desk, "AA fired up the PC!").
   LIMIT: the modern CLOUD box menu (DOWNLOAD/UPLOAD/SYNC/MOVE FILES/
   LOG OUT, "Download a POKEMON from your CLOUD account") was NOT
   captured. Real attempts: walked mart->Viridian->Pokemon Center,
   reached the Center PC terminal; activating it from the east side
   produced a garbled repeating text box (nav-v04-pc-try6..13.png,
   "ta"-like glyphs) that did not advance to a menu with A/B presses.
   Do not claim CLOUD menu proof from this set.
7. (no v04-07) Gym interior NOT captured - see limits below.
8. v04-08-town-exterior.png - Viridian (VINE CITY banner seen in nav):
   blue-roof MART, green house, magenta-roof P.C. building, no signpost
   in frame. Reached by exiting the mart door after savestate load, so
   town palettes reloaded from merged ROM on map entry. Building sign
   text still triggers ("ALL YOUR ITEM NEED...", "POKEMON HEALING!").
9. v04-09-interior-center.png - Pokemon Center interior, indoors-max
   red/pink floor + counter, nurse, PC terminal top-right.
   Entered through the Center door from town, palettes reloaded on entry.
10. v04-10-route1-wild-encounter.png - "Wild PIDGEPOP appears!" Lv4,
    city battle background, dark HP box, pink-cap trainer sprite.
    Fresh encounter in Route 1 tall grass; rain streaks visible in
    nav-v04-grass-pace1.png and "It is raining!" in battle nav frames.

## Gym interior - not reachable in this run, plainly
- Pewter/Vermilion testwarp savestates (gyms-max-*-after-testwarp.ss7,
  battle-skin-test-warp-brock/surge.ss7) all land north of the Viridian
  gym roof in the merged ROM; the test warp tile does not exist there.
- Brock battle savestate (battle-skin-test-warp-brock.ss8) is mid-battle
  with vanilla RAM names (GEODUDE/SQUIRTLE, vanilla UI at load). Bag has
  only MON BALL x5 + TUTOR TV, no healing. Squirtle Lv6 RUDE TACKLE vs
  Geodude Lv10 read "Barely effective..." - winning through to the gym
  interior (then Onix) was not feasible. No gym shot is faked or reused
  from proof/gyms-max/.

## Pixel check (all 240x160, non-black)
| File | Bytes | Non-black | Colors |
|---|---:|---:|---:|
| v04-01-title.png | 14163 | 38088/38400 99.19% | 140 |
| v04-02-starter-summary.png | 6476 | 38400/38400 100.00% | 57 |
| v04-03-wild-battle.png | 7345 | 38400/38400 100.00% | 66 |
| v04-04-party-menu.png | 3470 | 38400/38400 100.00% | 35 |
| v04-05-shop-buy-list.png | 5700 | 37686/38400 98.14% | 76 |
| v04-06-pc-menu.png | 3959 | 26875/38400 69.99% | 43 |
| v04-08-town-exterior.png | 6915 | 38367/38400 99.91% | 84 |
| v04-09-interior-center.png | 7737 | 32402/38400 84.38% | 84 |
| v04-10-route1-wild-encounter.png | 6078 | 38229/38400 99.55% | 61 |

Navigation/probe frames (probe-*.png, nav-*.png, recheck-*.png) are kept
beside the curated set. Savestate copies used live in work/v04-states/
as merged-internal.ssN; originals untouched.
