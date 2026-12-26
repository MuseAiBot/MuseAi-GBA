# FireRed All-Text Edit: Game Plan

Goal: edit every dialogue, message, and text string in Pokemon FireRed (USA, BPRE, Rev 00), then deliver the result as a patch only. No ROM is delivered.

Clean base gate, verified 2026-12-24:
- Size: 16,777,216 bytes
- Header: POKEMON FIRE / BPRE
- SHA1: 41cb23d8dccc8ebd7c649cd8fbb58eeace6e2fdc
- Any copy that does not match that SHA1 is rejected before work starts.

Proven starting point: the Crazy Oak patch already changed Oak's intro text in place, 706 bytes, with name, rival, and gender prompts preserved, and a Flips round trip that reproduced the patched build byte for byte. This plan scales that method to the whole game.

## 1. Full scope: what counts as text

Nothing is assumed out. Each category gets its own section in the master text table.

1. Story and event dialogue
   - Oak intro, Mom, Rival, Oak's aides, gym leaders, Elite Four and Champion, Team Rocket, Mr. Fuji, Bill, the S.S. Anne, Silph Co., Pokemon Tower, Safari Zone warden, Sevii Islands story, postgame events.
2. Town and route NPC dialogue
   - Every NPC in every house, mart, center, gym, cave, building, and route, including repeat-talk lines and lines that change after events.
3. Trainer text
   - Before battle, defeat line, after battle, rematch and VS Seeker lines, gym trainer lines.
4. Signs and readable objects
   - Town signs, route signs, bookshelves, posters, TVs, computers, museum exhibits, statues, locked doors, item descriptions on the ground.
5. Battle messages
   - Move use, miss, critical hit, super effective, status, weather, abilities, item use, switching, fleeing, capture, experience, level up, evolution, fainting, trainer battle intro and win/loss text.
6. System and menu text
   - Title menu, New Game, Continue, Options, save and load messages, party screen, bag, Pokemon summary, PC boxes, Pokedex screens, Town Map, Trainer Card, settings, error and warning messages.
7. Names and descriptions
   - Pokemon species names, Pokedex entries for all 386, item names and descriptions, move names and descriptions, ability names and descriptions, nature names, type names, trainer class names, trainer names, location names.
8. Services and shops
   - Pokemon Center healing, Poke Mart buy and sell, vending machines, Game Corner slots and prize exchange, Safari Zone entry, Name Rater, Move Deleter and Tutor, Day Care, fossil revival, trade NPCs.
9. FireRed special features
   - Help System, Fame Checker entries, Teachy TV lessons, Quest Log style recaps where present, wireless and Union Room messages, link trade and battle messages.
10. Credits and ending text
    - Hall of Fame, credits roll, postgame unlock messages.
11. Unused and hidden text
    - Strings in the game data that normal play never shows. Decision needed: rewrite them too for a true every-string claim, or list them as excluded.
12. Text baked into graphics
    - Title screen words, logos, and other lettering drawn as images, not stored as text. This is art work, not text editing. Decision needed: in scope or out.

## 2. The master text table

One table controls the whole job. No string gets edited from memory or by hand in a hex editor.

Columns:
- ID (permanent, never reused)
- Category (from the scope list above)
- Location in game (town, route, building, NPC, event)
- Original text (working copy only, never published)
- New text
- Control codes and variables used (player name, rival name, Pokemon nickname, item, move, number buffers)
- Byte budget (original length) and new byte length
- Status: untouched, drafted, encoded, in build, screenshot proven, locked
- Proof: screenshot file name and save point used to reach it

First job is inventory, not writing: extract every string, count them by category, and report the exact total. No timeline is promised until that count exists. The Pokedex alone is 386 entries, so this is thousands of strings, and the count decides the batch sizes.

## 3. Build route: pick one before writing starts

Route A, in-place binary editing (proven by Crazy Oak):
- New text must fit inside the original string's byte budget.
- Safest route. No pointers move, no event scripts touched.
- Cost: some lines must stay short because the original was short.

Route B, repointing to free space:
- Longer text is stored in unused space and the game's pointer is updated.
- Removes most length limits.
- Cost: every moved string is a crash risk if a pointer is missed, and free space must be tracked like a budget.

Route C, decompilation source rebuild (recommended for a true every-text rewrite):
- Work in the pret pokefirered source layout, where text lives in named source files instead of raw offsets.
- The build system handles placement and pointers.
- Cost: setup and build verification up front, and the output must be diffed against the clean base to produce the patch.

Recommendation: Route C for the full rewrite, Route A kept as the fallback and for quick proof slices. Route B only for individual strings that cannot fit any other way.

## 4. Writing rules

- Voice decision first (see decisions below). Every category follows the same voice so the game reads as one work.
- Dialogue box rules: 2 visible lines per box, line breaks placed by pixel width of the game's variable width font, not by character count alone. The Crazy Oak script used a 34 character ceiling as a first guard; the full job needs a real width checker.
- Control codes are preserved exactly: player and rival name variables, Pokemon and item name buffers, number buffers, color and font changes, pauses, button prompts, yes/no choices. A string that loses a variable fails review even if the words are good.
- Choices stay functional: any line attached to a yes/no prompt, a shop, a trade, or a gift must still make sense with both answers.
- Names decision: Pokemon, item, move, and location names either stay original or get renamed everywhere at once. Half-renamed is a fail, because battle text, menus, and dialogue all pull from the same name tables.
- No placeholder text ships. A string is either rewritten and proven, or it stays original and is listed as remaining.

## 5. Batch order

Work in play order so every batch can be tested by actually playing to it.

- Batch 0: Inventory and table build. Exact string count by category.
- Batch 1: Intro, Pallet Town, Route 1, Viridian City, Route 22, Viridian Forest. Proof slice, same ground as Crazy Oak plus the first town.
- Batch 2: Pewter City, Mt. Moon, Cerulean City, Route 24 and 25, Bill's house.
- Batch 3: Vermilion City, S.S. Anne, Route 11, Diglett's Cave.
- Batch 4: Rock Tunnel, Lavender Town, Pokemon Tower, Route 8, Celadon City, Game Corner, Rocket Hideout.
- Batch 5: Saffron City, Silph Co., both gyms, Fighting Dojo.
- Batch 6: Fuchsia City, Safari Zone, Cycling Road, Seafoam Islands, Cinnabar Island, Pokemon Mansion.
- Batch 7: Viridian Gym, Victory Road, Indigo Plateau, Elite Four, Champion, Hall of Fame, credits.
- Batch 8: Sevii Islands 1 to 7 and all postgame events, rematches, and unlock messages.
- Batch 9: System pass. Battle messages, menus, bag, party, PC, summary, Pokedex screens, Help System, Fame Checker, Teachy TV.
- Batch 10: Data pass. Species names, 386 Pokedex entries, item, move, and ability names and descriptions, trainer classes and names, location names.
- Batch 11: Sweep pass. Unused text decision applied, graphics text decision applied, full table audit for any string still marked untouched.

Each batch ends the same way: build, patch, round trip test, emulator playthrough of that batch's area, screenshots, table statuses updated. A batch is not done on words alone.

## 6. Testing and proof

Automated checks on every build:
- Clean base SHA1 gate before patching.
- Encoder rejects any character the Gen 3 charmap cannot represent.
- Every new string fits its budget (Route A) or its allocated space (Routes B and C).
- Control code balance: every variable, color change, and prompt in the original is present in the rewrite.
- Line width check against the real font metrics.
- Flips round trip: patch applied to a fresh clean copy reproduces the build byte for byte.
- Header complement check passes.

Human proof on every batch:
- Play the batch area in mGBA from a save point before it.
- Screenshot every changed conversation type at least once: NPC, trainer, sign, shop, battle, menu.
- Trigger both answers on every yes/no prompt in the batch.
- Check for overflow, cut-off lines, wrong names in variables, and softlocks.
- Known limit from Dec 15: mGBA rendered a black viewport on this VM, so FireRed visual proof was byte level only. Fixing emulator rendering, or testing on Git-FED's machine, is a Batch 0 task. No batch is called visually proven until screenshots exist.

## 7. Deliverables

- IPS or BPS patch file per release, applied by the player to their own clean copy.
- README with the clean base SHA1, how to apply, and what version changed.
- Changelog by batch and category, with counts: strings rewritten, strings remaining.
- Proof screenshot set per batch.
- Never a ROM, never the extracted original script.

Release rhythm: v0.1 after Batch 1, then one version per finished batch, v1.0 only when the table shows zero untouched strings in the agreed scope.

## 8. Decisions only Git-FED makes

1. Voice: crazy like Crazy Oak, FED style, serious rewrite, or another tone?
2. Names: keep Pokemon, item, move, and location names original, or rename them too?
3. Route: decompilation rebuild (recommended), in-place only, or repointing allowed?
4. Unused hidden text: rewrite it, or exclude it and say so in the changelog?
5. Graphics text: title screen and logo lettering in scope, or text strings only?
6. Emulator proof: fix mGBA rendering here, or Git-FED play-tests each batch on his machine?
