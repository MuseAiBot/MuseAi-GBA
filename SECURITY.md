# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 0.3     | Yes       |
| 0.2     | No        |
| 0.1     | No        |

Only the latest release receives fixes. If you hit a problem on an older
version, re-test on the current patch with a fresh save before reporting.

## Reporting a vulnerability

Please report security issues privately through GitHub's private
vulnerability reporting for this repository (Security tab, "Report a
vulnerability") rather than opening a public issue.

Include:

- Patch version and the SHA256 of the patch file you used.
- What the issue is, where it triggers, and steps to reproduce it.
- Screenshots or logs that show the problem, with personal data removed.

Never attach a ROM, a patched ROM, save files containing personal data, or
any credentials or tokens to a report. Patch files, screenshots, and text
descriptions are enough.

## Patch integrity

This project distributes an IPS patch only, never a ROM. Before applying,
verify both hashes from the README and `CHANGELOG.md`:

- Your clean base game must match the required SHA1 exactly. If it does not,
  the patch was not built for your copy; do not apply it.
- The downloaded patch file must match the published SHA256 for its version.
  If it does not, discard it and download again from this repository.

Only apply patches obtained from this repository. A patch from anywhere else
could contain arbitrary changes to your game file, and this project cannot
vouch for it.
