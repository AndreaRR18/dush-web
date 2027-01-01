# Positioning and message matrix

Positioning line: **the disk-space analyzer that only looks.**
Tagline (approved): "See what's taking up space. What to do about it is up to you."

dush competes in a category whose loudest players promise to clean, optimize and delete. dush
cannot and does not make those promises — the product contract (`AGENTS.md` → Promises) forbids
them. The positioning turns that constraint into the message: in a category of tools that act on
your files, dush is the one that only looks, and leaves every decision to you.

## Message pillars

| # | Pillar | Approved wording (examples) | Proof on the site/app |
|---|---|---|---|
| 1 | Read-only, by construction | "dush only looks. It never deletes." "It's a tape measure, not a snoop." | Promises section of every home page; the app has no delete action on files |
| 2 | Fast and exact | "Sizes match `du`." "~150,000 items in about a second" (sample figure from the app spec §11 — do not present as a universal benchmark) | CLI and app share DushCore; sample data in spec §11 |
| 3 | Private by design | "No tracking. No accounts. No in-app purchases." "Works fully offline." "Apple Intelligence runs on the Mac and gets metadata only, never file contents." | Privacy page; app privacy details on the App Store |
| 4 | Built for developers | "Developer Caches: DerivedData, simulators, DeviceSupport, `node_modules`, npm, pnpm, Yarn, Gradle, Homebrew." "Show in Finder and Copy Command only; dush runs nothing." | Developer Caches section; developer cache guide |
| 5 | Yours to decide | "What to do about it is up to you." "Safe to delete?" verdicts (app context only); every action happens in Finder, by you | "Safe to delete?" section; Delete… explains how to delete in Finder |

## Message matrix (segment × pillar)

| Segment | Lead pillar | Second | Proof to show | Call to action |
|---|---|---|---|---|
| Developers | 4 | 1, 2 | Developer Caches section, cache guide, CLI | Download for Mac / Install the CLI |
| Privacy-conscious | 3 | 1 | Privacy page, offline/no-network facts | Download for Mac |
| Power users, full disks | 2 | 1, 5 | Speed, Large files, What changed, Space history | Download for Mac |
| Creative professionals | 5 | 2 | Large files, What changed | Download for Mac |
| CLI users | 2 | 4 | CLI flags, `--json`, Homebrew install | Install the CLI (Codeberg/Homebrew) |

## Wording rules that bind all acquisition copy

From `AGENTS.md` → Promises/Voice and the `dush-web-copy-voice` skill (which owns the details;
this table is a summary, not a replacement):

- **Say:** scan, look, see, biggest, Show in Finder, Copy Path, rebuilds itself, review first.
- **Precision on the read-only promise:** say "dush never deletes **your files**" (or the approved
  line "dush only looks. It never deletes."), never "never deletes anything" — dush does remove
  its own saved data (Forget This Section, Clear Saved Data…), so an absolute "anything" claim
  would be false.
- **Never say (about dush's effect on files):** clean, optimize, boost, junk, delete, free up
  space; no trash/bin/broom/eraser imagery. In Italian never: Elimina, Cancella, Cestina,
  Pulisci, Libera spazio.
- **"Delete" words by context only:** allowed when negated ("It never deletes"), in the app's own
  "Safe to delete?" question and verdicts, when describing a third-party command, and when the
  user decides alone outside dush. Never as a label, action or sales pitch.
- **Open source:** only the CLI and DushCore are open source (MIT). Never call the Mac app open
  source; never link the private `dush-desktop` repository.
- **Facts:** numbers, versions, sizes and names come from the sibling repos — paths below are
  relative to the **dush-web repository root** (as in `AGENTS.md`), not to this folder:
  `../dush-desktop/docs/macos-app-spec.md`, `../dush-desktop/DushMac/Sources/Translations/Resources/Localizable.xcstrings`,
  `../dush/README.md`. Never invent or round one.
- **Voice:** short sentences, active voice, no jargon, no emoji, playful only where nothing is at
  stake, plain and exact about risk.
- **Eight languages:** any user-facing text ships in English and all seven translations in the
  same change; `npm run check` enforces structure, links and dates.

## Claims that must never appear (examples)

- "Free up gigabytes", "clean your Mac", "remove junk", "optimize your disk", "boost performance",
  "delete safely with one click" (dush deletes nothing), "the app is open source".
- Any search volume, ranking, download count or competitor traffic figure that has not been
  observed and recorded with its date in `metrics.csv` — and download/usage counts are never
  claimed at all, because no analytics are collected (`measurement.md`); rankings may come only
  from dated manual public-visibility checks.
