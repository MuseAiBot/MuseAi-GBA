# Pokemon Muse v0.5 Merged Screenshot Proof

Date: 2026-12-26 EST. All shots captured fresh on the merged v0.5 build
(internal SHA1 `d53702660c1907c7ed9eaf2860a51bd41457d428`), mGBA F12 core
screenshots only, native 240x160, never x11grab, per
`proof/SCREENSHOT-METHOD.md`. No lane screenshot was reused as merged proof.
Montage: `v05-montage.png` (960x1740, nearest-neighbor 2x, labeled),
visually read.

| File | Shows | Bytes | Non-black | Colors |
|---|---|---:|---:|---:|
| `v05-01-title.png` | POKE-META VERSION title, purple Charizard, PRESS START | 16077 | 96.3% | 168 |
| `v05-02-badge-menu.png` | Badge menu STONEBADGE / SPLASHBADGE / ZAPPYBADGE / LEAFYBADGE | 5861 | 78.2% | 69 |
| `v05-03-evolution-party.png` | Party SIRLEEKS, TWINGUARD, GUILLOTINA, STAMPEDE, LAGOONARA, FOSSILFURY Lv50 | 7456 | 100.0% | 53 |
| `v05-04-bank-deposit.png` | Viridian bank interior, teller "Deposit 1000 cash?" YES/NO | 5880 | 73.9% | 85 |
| `v05-05-center-hub.png` | Center 2F MUSE HUB: magenta counters, PC bay, vending/healing carpet | 6299 | 69.5% | 95 |
| `v05-06-boat-talk.png` | Pallet boat "BOAT to CINNABAR! All aboard, instant ride!" | 7505 | 99.8% | 86 |
| `v05-07-fairy-moves.png` | Clefairy move list STAR SWIFT / CUTE SMOOCH / CUTE CHARM, FAIRY pills | 5051 | 100.0% | 52 |
| `v05-08-droniver-dex-page.png` | No.387 DRONIVER, DELIVERY POKEMON, 2'07", 26.5 lbs, description | 4616 | 100.0% | 21 |
| `v05-09-town-pallet.png` | Pallet Town day palette, plain house, no signpost | 9883 | 99.7% | 74 |
| `v05-10-shop-dept4f.png` | Dept Store 4F evolution counter MON DOLL 3000, stones 5000 | 5478 | 98.1% | 71 |

## Access disclosures (internal proof only, none in delivered patch)

- Title, evolution party, fairy moves, DRONIVER dex, town: merged ROM
  unmodified. Lane savestates were loaded for party/position/dex state
  (evolutions party of 6 new species Lv50; warp-fairy party Clefairy with
  Fairy moves + DRONIVER Lv50, National Dex enabled, dex 387 seen/caught;
  ideas-a Pallet position). Move data, dex page, sprites and text ran from
  the merged ROM.
- Badge menu: test-warp variant of merged ROM (Oak Lab door warps at
  `0x3B9915/0x3B991D/0x3B9925` retargeted to Cerulean badge house group 7
  num 0) plus lane savestate with badge flags set. Badge names are merged
  ROM bytes.
- Bank: test-warp variant (Viridian Mart door warps retargeted to Viridian
  bank house interior) plus mart-mat savestate. Loan/deposit dialogue,
  bankers and interior are merged ROM bytes. Exterior town navigation to
  the bank door drifted in blind navigation and is not claimed as merged
  proof; interior entry and deposit chain were captured.
- Center hub: test-warp variant (Mart door warps retargeted to Viridian
  Center 2F group 5 num 5 warp 0) plus mart-mat savestate. Hub layout,
  counters, PC bay and vending/healing areas are merged ROM bytes. The
  vending shop menu itself was not captured in merged proof (blind
  navigation stopped at the hub plant/aisle, same as the lane final set);
  shop proof is the Dept Store 4F counter instead.
- Shop: test-warp variant (player house door warps at `0x3B9726/0x3B972E`
  retargeted to Dept Store 4F group 10 num 3) plus lane savestate on that
  floor. Shop list and prices are merged ROM bytes.
- Boat arrival in Cinnabar was also captured during the session
  (navigation frame in `work/v05-merge/shots-nav/`), talk frame is the
  curated shot.

Navigation frames are in `work/v05-merge/shots-nav/`, not in this folder.
Driver: `work/v05-merge/drive.py`.
