# Target segments and jobs-to-be-done

Priorities are hypotheses about where dush's differentiation is strongest, to be re-ranked only
from action logs and dated public-visibility observations (`metrics.csv`, `measurement.md`) —
never from user data, because none is collected. Evidence references: `research.md`.

## Segment 1 — Apple/software developers (priority 1)

- **Who:** iOS/macOS developers, web/Node developers on Mac, anyone whose disk fills with build
  artifacts. Pain: Xcode DerivedData, simulator runtimes and DeviceSupport files, `node_modules`,
  npm/pnpm/Yarn/Gradle/Homebrew caches.
- **Job to be done:** "Show me what is actually taking space on my Mac — especially developer
  caches — quickly and exactly, without touching anything, so I can decide myself what to do."
- **Why dush wins here:** the app has a dedicated Developer Caches section and a developer cache
  guide (DerivedData, simulators, DeviceSupport, `node_modules`, npm, pnpm, Yarn, Gradle,
  Homebrew) with Show in Finder and Copy Command only — dush runs nothing. The CLI is open source
  (MIT) and installable via Homebrew; sizes match `du`. **Initial-review hypothesis, not a
  usable superiority claim:** in the products reviewed so far (`competitors.md`), none was found
  combining read-only analysis with a developer-cache guide; this review is not exhaustive and
  must not be used in marketing copy without further evidence.
- **Where to reach them:** search content (developer-cache guides), Show HN, Reddit developer and
  Mac communities, Codeberg/Homebrew, Mastodon tech circles.
- **Message emphasis:** pillars 1, 2, 4 (`positioning.md`).

## Segment 2 — Privacy-conscious Mac users (priority 2)

- **Who:** users who avoid "cleaner" apps because they want no tracker, no account, no cloud, no
  upload of their file names.
- **Job to be done:** "Let me see what takes space on my Mac without uploading those details or
  changing any files."
- **Precision note (prevents overclaiming):** dush does read file paths, names, sizes and
  metadata on the Mac to scan — that is how it works. The promise is narrower and true: nothing
  is uploaded, nothing leaves the Mac, and no file is changed. Never write "no access to my
  files" or similar.
- **Why dush wins here:** read-only by construction; fully offline; no tracking, accounts, in-app
  purchases, ads, telemetry or network APIs; Apple Intelligence runs on the Mac and receives
  metadata only, never file contents; protected folders are answered locally. These are
  verifiable product facts, not marketing claims — the privacy policy page documents them.
- **Where to reach them:** search content (privacy-angle guides), privacy-focused communities and
  press, word of mouth.
- **Message emphasis:** pillars 1, 3 (`positioning.md`).
- **Caution:** do not overclaim ("anonymous", "zero knowledge" about things the product does not
  state). Say exactly what the app does.

## Segment 3 — Mac power users with full disks (priority 3)

- **Who:** experienced Mac users whose startup disk is full or nearly full; they already know
  tools like `du` or Activity Monitor and want answers in seconds.
- **Job to be done:** "What is eating my disk? Answer in seconds, with sizes I can trust."
- **Why dush wins here:** speed (~150,000 items in about a second, sample figure from the app
  spec), sizes match `du`, Large files view (every file over 100 MB with age), What changed
  compares scans, Space history (2.2.0) shows what grows back.
- **Where to reach them:** search (problem-intent queries), App Store search, directories and
  "best of" lists, Mac press.
- **Message emphasis:** pillars 1, 2, 5.

## Segment 4 — Creative professionals with large media libraries (priority 4)

- **Who:** photographers, video editors, musicians with large project and media folders.
- **Job to be done:** "Find my biggest files and see what changed since last week."
- **Why weaker:** media libraries often live on external disks; dush's strongest surfaces
  (developer caches, on-device AI verdicts) matter less here. Large files and What changed still
  apply.
- **Where to reach them:** search content in a later phase; do not spend launch effort here first.
- **Message emphasis:** pillars 2, 5.

## Segment 5 — CLI / advanced users (secondary)

- **Who:** terminal-first users who prefer a command to a GUI.
- **Job to be done:** "Give me a fast, scriptable, `du`-compatible answer in my terminal."
- **Why secondary:** real but smaller; the CLI is also the credibility anchor for segments 1–3
  (open source, MIT, same engine as the app).
- **Where to reach them:** Codeberg, Homebrew, HN, terminal newsletters/communities.
- **Message emphasis:** pillars 2, 4; open-source (MIT) applies to the CLI and DushCore only —
  never call the Mac app open source.

## Validation method

Segments stay **hypotheses**. Each segment gets rows in `keywords.csv` (public queries that would
reveal it). Re-ranking uses only the allowed signals (`measurement.md`): the owner's action logs
and dated manual public-visibility observations (whether a dush URL publicly appears for a stated
query/territory; public App Store search presence). No user data is collected, so no segment is
ever "validated from user data" — record the date and the public observation as evidence in
`plan.md` §2.
