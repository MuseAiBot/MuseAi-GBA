# Contributing to MuseAi-GBA

Thanks for helping improve Pokemon Muse (PokeMuse / PK-Ai). This project ships
an IPS patch and documentation only.

## Hard rules

- **Never upload a ROM.** No base game ROM, patched ROM, or ROM dump of any
  kind, in commits, issues, pull requests, or attachments. Patch files,
  screenshots, text tables, and documentation only.
- **Never commit secrets.** No tokens, keys, passwords, or personal data.
- Do not ask where to download the base game, and do not link to ROM
  downloads. Contributors supply their own lawfully obtained copy.
- Gameplay, maps, stats, and mechanics are out of scope. This is a text and
  lettering overhaul; changes that alter gameplay will not be merged without
  maintainer approval first.

## Reporting a text bug

Open an issue with:

1. Patch version (for example v0.3) and the patch file SHA256 if you can.
2. Confirmation that your clean base matches the required SHA1 in the README,
   and that you started a new game on this patch version.
3. Where it happens: location, NPC or menu, and what you did to reach it.
4. A screenshot showing the problem text, plus the exact text if it is hard
   to read.
5. What you expected to see instead, especially for stale old names that a
   rename sweep missed.

Reports of leftover original names, overflowing text boxes, broken control
codes, or garbled characters are the most valuable.

## Suggesting text or renames

- Keep the established crazy voice and the existing renamed vocabulary. New
  names must stay consistent everywhere the old name appears, including
  dialogue mentions, signs, and descriptions.
- Mind the byte budget: most strings must fit the original space unless the
  string is repointed to free space. Shorter is safer.
- One topic per issue or pull request, so each change can be reviewed and
  reverted on its own.

## Pull requests

1. Fork the repository and branch from the default branch.
2. Keep changes limited to the patch, docs, or images your change needs. Do
   not reformat or rewrite unrelated files.
3. Update `CHANGELOG.md` under `[Unreleased]` for any user-visible change.
4. Describe how you verified the change: clean base SHA1 used, patcher used
   (for example Flips), fresh-copy round trip result, and screenshots for
   visible text or graphics changes.
5. Confirm the title screen still reads POKE-META VERSION and that a new game
   starts cleanly.

By contributing, you agree that your contributions are licensed under the
MIT License in `LICENSE`, as it applies to the original material in this
repository.
