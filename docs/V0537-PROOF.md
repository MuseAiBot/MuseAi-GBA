# Pokemon Muse v0.5.3.7 Proof Index

Patch only, no ROM. `pokemon-muse-v0.5.3.7.ips`, 2,961,582 bytes,
SHA256 `33b25fb1b6b373f67ba61812b34705973476fea16cfebd42c469df78aa4e5f1d`.
Standalone clean FireRed (USA) v1.0, do not stack on v0.5.3.6 or any
lane patch. Start a new game. Full accounting:
`docs/V0537-RECEIPT.md`. Decisions (recommendations only, picks
are Git-FED's): `docs/V0537-DECISIONS.md`.

Images in this set, personally read before upload:

- `images/cover-purple-charizard.png` - the locked purple Charizard
  cover: POKE-META VERSION title screen, purple Charizard on green,
  red, and pink. SHA256 `09eca06793c79f41f5c8948cd3c339fd512db8c2325f1d381752ebd343b5a2f0`, byte-identical to the locked
  source. Used as the README and Pages cover. Never remove,
  regenerate, recolor, or swap it.
- `images/v0537-combined-montage.png` - locked cover and merged
  boot title, KEY STONE description ("MEGA a MON with its stone,
  or shift EEVEE forms!"), Lavender ghost-plum and stronger teal
  water palette renders, Misty win plus party after plus
  Difficulty Desk Easy prompt, BANANASAUR and HEARTTHROB megas
  and gift frames, Eevee forms sheet, merged Eevee to Vaporeon
  to Eevee shift frames, party after (Eevee 128/130), BANANASAUR
  mega regression through the merged handler, summary No.133
  EEVEEPOP normal. Disclosure: palette panels are ROM renders,
  not emulator captures; Lavender has no emulator walk this
  round. Test states were disclosed edited savestates; no test
  edits are in the patch.

Limits: only Eevee to Vaporeon to Eevee proven live end to end
merged; the other four Eevee shifts share the code path but were
not each driven live. HP box numbers lag while shifted (display
only); ending or switching out while shifted can leave party HP
above max until healed or shifted back. Manual KEY STONE costs
the item turn, switching out loses the form, stones one each.
Balance segmented, not a continuous playthrough. Decisions are
recommendations; free/paid, scope, and difficulty picks are
Git-FED's.
