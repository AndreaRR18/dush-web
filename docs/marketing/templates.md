# Owned templates — content, outreach, launch posts

Every template enforces the product contract and the voice rules (`positioning.md` → wording
rules; full authority: `AGENTS.md` → Promises/Voice and the `dush-web-copy-voice` skill). Before
any template text goes out: no clean/optimize/boost/junk/free-up-space/delete promises; "Safe to
delete?" only in app context; no emoji; no invented numbers; open source = CLI and DushCore only
(MIT), never the Mac app; say "never deletes your files", not "never deletes anything" (dush
removes only its own saved data); privacy claims stay precise (dush reads paths/names/sizes/
metadata locally to scan — nothing is uploaded, no file is changed; never "no access to files").
Bracketed `[…]` parts are filled per use; delete instructions before sending.

**Language scope:** the eight-language same-change rule applies to website pages (`src/` + seven
folders) and localized App Store metadata. External posts (templates 2–5: Show HN, Product Hunt,
Reddit, outreach email) may be English-only or channel-appropriate; copy-voice and the product
contract still apply to them. Template 1 (content brief) is for website pages and therefore
requires all eight languages before publication.

## 1. Content brief (guides and pages)

```
Piece: [title — a question the reader asks, not a promise]
Segment: [segments.md row]   Keywords: [keywords.csv rows]
Reader's question: [one sentence]
What the piece explains: [3–5 bullets — what dush shows, what the terms mean]
What it must not say: [cleaning/deleting promises; invented sizes; competitor disparagement;
UNVERIFIED competitor claims (research.md); "no access to files" overclaims]
Proof to include: [app features, spec §11 sample figures labeled as samples (paths relative to
the dush-web repository root), privacy facts]
Call to action: [Download for Mac / Install the CLI — one, not both]
Languages: en + de + es + fr + it + nl + pl + pt in the same change (website page — publish
only when all eight exist)
Gates: dush-web-copy-voice, tools/copy_scan.py, npm run check (quoted)
```

## 2. Show HN post

Rules first: title begins with "Show HN"; the product must exist and be tryable; read
https://news.ycombinator.com/showhn.html on the day of posting.

```
Title: Show HN: dush – a read-only disk space analyzer for Mac (and a CLI)
Body:
Hi HN — I made dush, a disk space analyzer for macOS 26+ that only looks at your disk.
It never deletes, moves or modifies your files; what to do about what it finds is up to you.

- Mac app (free, Mac App Store): scans Caches & Temp, Downloads & Desktop, Large files,
  Developer Caches (DerivedData, simulators, node_modules…) and the whole disk on demand.
  Sizes match `du`. Works fully offline; no tracking, accounts or network APIs.
  "Safe to delete?" asks Apple Intelligence on the Mac — metadata only, never file contents.
- CLI (open source, MIT): `brew install andre_rori/tap/dush`, same engine as the app.

Site: https://andrearr18.github.io/dush-web/ — CLI: https://codeberg.org/Andre_Rori/dush
Happy to answer questions about the read-only design or the scanning engine.
[Do not say: clean, optimize, free up space, junk. Do not call the app open source.]
```

## 3. Product Hunt launch

```
Tagline: See what's taking up space. What to do about it is up to you.
Description: [2–3 sentences from the positioning pillars: read-only, fast, offline/private;
developer caches; eight languages. No cleaning promises.]
First comment (maker): [the story: why read-only; what the CLI shares with the app;
what "Safe to delete?" does and does not see. Plain, exact, no emoji.]
Links: site + App Store (https://apps.apple.com/app/id6831255058?mt=12) + Codeberg CLI.
```

## 4. Reddit / community post

```
[Check the specific subreddit's current self-promotion rules before posting; contribute to the
community before asking anything of it.]
Title: [a genuine question or finding, not an ad — e.g. how you found what was filling a disk]
Body: [short story + what dush showed + the read-only promise + link once, at the end.
No cleaning promises; answer comments plainly; no astroturfing, no sockpuppets.]
```

## 5. Outreach email (press / bloggers)

```
Subject: [specific to their beat — e.g. "a read-only disk analyzer for Mac, offline by design"]
Hi [name],
[I read/your piece on … — one genuine sentence.]
I make dush, a free disk space analyzer for macOS 26+ with an unusual rule: it only looks.
It never deletes or moves files, works fully offline, has no tracking or accounts, and its
AI features run on the Mac (Apple Intelligence, metadata only). Developers get a dedicated
Developer Caches view (DerivedData, simulators, node_modules); there is also an open-source
CLI (MIT) on the same engine. The site and app are in eight languages.
Site: https://andrearr18.github.io/dush-web/ — App Store: [link] — CLI: [Codeberg link]
If it fits your beat, I am happy to answer questions or provide screenshots.
[Name] — [one line about the maker, gender-neutral where the language allows]
[Send to 5–10 relevant contacts, personalized. No mass mail. No exaggerated claims.]
```

## 6. App Store copy blocks (for the dush-desktop workstream)

```
Subtitle (30 chars): [e.g. "See what takes space" — read-only, no cleaning promise]
Keywords field (Apple rules, primary text in research.md): [100 characters total; terms
separated by commas with NO spaces between terms; spaces allowed WITHIN keyword phrases
(e.g. "Real Estate"); no repeated words from the app name, subtitle or category; avoid
plurals of included words; from keywords.csv category/brand rows; no competitor
trademarks; no "clean"/"free up" terms. Audit the words of BOTH categories — Utilities
and Developer Tools — against the field: Apple indexes the primary and the optional
secondary category. PLUS the dush-desktop release gate (verified repo rule, paths relative
to the dush-web repository root): `../dush-desktop/Scripts/release.sh` enforces keywords
≤ 100 UTF-8 BYTES (heading `Keywords (max 100 bytes)` in `../dush-desktop/AppStore/metadata/`),
while name/subtitle/promotional text keep character limits (`Promotional Text (max 170)`).
A PROPOSED set must satisfy BOTH Apple's 100 characters and the gate's 100 bytes]
Promotional text: [pillar 1 + 3 sentences; update anytime in App Store Connect]
What's New (per release): [what changed, in the app's own words from Localizable.xcstrings
(path relative to the dush-web repository root); 2.2.0 features only once 2.2.0 is on the store]
Screenshot captions: [verb + object, Title Case; show the app's real screens]
Constraints (verified, research.md): Custom Product Pages and Product Page Optimization
tests are iPhone/iPad-only, and Apple Ads setup requires an iPhone/iPad app — none apply
to this Mac-only app; do not plan around them. App privacy details must match the app's
real behavior (no data collected).
```

## 7. Log entry (measurement — no analytics, `measurement.md`)

```
Date: [date]
- Actions taken (owner action log): [action + output status + public URL, e.g. page published,
  sitemap submission accepted, listing live, post URL — links to channels.csv rows]
- Technical indexing diagnostics (as displayed; no performance reports):
  GSC: verification [status], sitemap [status], URL Inspection / Page indexing status for
  [key URLs] [status]
  Bing WMT: verification [status], sitemap [status], URL submission/inspection [status]
- Dated public-visibility observations (public manual checks only; no rank trackers, no
  engagement data):
  web search '<query>' — territory '<territory>': dush URL appears [yes/no/UNKNOWN]
  App Store search '<term>' — storefront '<storefront>': dush appears [yes/no/UNKNOWN]
- Notes: [one line — what changed, what to observe next month]
Never record: clicks, impressions, CTR, queries, average position, downloads, sources, usage,
retention, campaign links or UTM data — prohibited by the repository's no-analytics principle.
```
