# Competitor and alternative landscape

Evidence grades: **official** = fetched from the product's own site/project page (primary text
quoted in `research.md`); **secondary** = comparison articles, many published by competing
products' own blogs (biased — hypotheses about how the category presents itself, not measured
fact). All sources and access date: `research.md`. No traffic, ranking, download or revenue
figures exist for any competitor: **UNKNOWN**.

**Rule for comparative copy:** only claims verified against official sources at the time of use
may appear in marketing or comparison content. Anything labeled UNVERIFIED or HYPOTHESIS in
`research.md` is forbidden in comparative copy.

## Direct alternatives (disk-space analyzers for macOS)

| Product | Model | What official sources support | Grade | dush difference |
|---|---|---|---|---|
| DaisyDisk | Paid Mac app (price UNVERIFIED — not confirmed on the fetched official page) | Official site: "Only you decide what to delete. System files are automatically safeguarded"; comparison table: "Files deleted permanently" | official (deletion behavior); UNVERIFIED (price, "not via Trash" detail) | dush is free, read-only, offline; it never deletes your files at all; list/map views plus developer caches |
| GrandPerspective | Free, open source | SourceForge (official project hosting): license GPLv2; "GrandPerspective 3.8.3 released 1 week ago" — actively maintained. The "paid App Store variant" claim is UNVERIFIED | official (license, maintenance); UNVERIFIED (App Store variant) | dush adds the read-only guarantee, developer-cache guide, on-device AI verdicts, eight languages, CLI on the same engine |
| OmniDiskSweeper | Price UNVERIFIED on the fetched official page | Official page: "shows you the files on your drive, largest to smallest, and lets you quickly Trash or open them" | official (Trash behavior); UNVERIFIED (price) | dush never moves or trashes anything; developer caches; eight languages |
| Disk Inventory X | Legacy free visualizer | Official site: "I have decided not to resume development of Disk Inventory X"; community successors listed (incl. an Apple Silicon fork) | official | dush is actively developed (2.2.0 in preparation) |
| CleanMyMac & similar "cleaners" | Paid suites | Their own marketing promises cleaning/optimizing | secondary (their own claims) | Different category promise; dush deliberately does not compete on cleaning — it competes on looking |
| Apple Storage settings | Built into macOS | macOS shows storage categories and recommendations | official (exists; re-check exact path on a Mac before citing) | dush goes deeper: per-folder scans, developer caches, history, exports |
| `du` / `ncdu` | Unix CLIs | Standard disk-usage reporting; `ncdu` adds an ncurses UI | official (existence) | dush CLI matches `du` sizes, adds live sections, Apple Intelligence requests, `--json`; native Mac app on the same engine |

## Indirect alternatives (the "do it yourself" path)

- Finder + Get Info, Activity Monitor, Terminal `du` commands: free, already installed, but slow
  and manual for large disks. Content can acknowledge this path honestly ("you can do this with
  `du`; dush makes it fast and visual") — never disparage it.
- Manual cache deletion guides (blogs): they tell users what to delete; dush's content may explain
  what a cache is and that it rebuilds itself, while leaving the decision and the action to the
  user, in Finder.

## Strategic reading (initial-review hypotheses — not usable in marketing without further evidence)

1. The category's search demand appears dominated by "clean/free up space" intent, which dush
   cannot serve — by contract. dush's winnable intent is **analysis/understanding**: "what is
   taking up space", "why is my disk full", "what is DerivedData", "how big is node_modules",
   "disk analyzer that doesn't delete". Hypothesis until Search Console data says otherwise.
2. Several direct competitors delete or trash files (DaisyDisk and OmniDiskSweeper verified from
   official sources); "the analyzer that only looks" is a real, verifiable difference — but it
   must be stated as fact about dush, not as fear marketing about competitors.
3. **Initial-review hypothesis, not a superiority claim:** in the products reviewed so far, none
   was found combining read-only analysis + developer-cache guidance + a native CLI on a shared
   open-source engine + eight languages. This review covered a handful of products via their
   official pages; it is not exhaustive and must not be used in marketing copy ("the only app
   that…", "no competitor…") without further evidence.
4. Competitor comparison pages rank for "X alternative" queries; an honest "dush compared with…"
   page is a follow-up content candidate (`keywords.csv`), written under the wording rules and
   the comparative-copy rule above (no disparagement, no invented figures, no UNVERIFIED claims).
