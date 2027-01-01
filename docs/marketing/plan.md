# The dush search and acquisition plan — canonical shared plan

Status: draft for owner review, branch `marketing/search-and-growth`. Date: 2026-12-31.
**This document is the CANONICAL shared plan** for positioning, target segments, cross-channel
priority order, the integrated W1–W13 roadmap and measurement policy, shared with the
dush-desktop workstream (section 10). The desktop workstream's own `docs/marketing/plan.md` is an
app-specific ASO/community supplement, not a competing source of truth. **Shared baseline:
branch `marketing/search-and-growth`, 2026-12-31** — this stands until a merge commit exists.
Scope: dush for Mac (Mac App Store, id6831255058) and the dush CLI, via the website at
https://andrearr18.github.io/dush-web/. Nothing in this plan authorizes an agent to publish,
submit, post or edit external accounts; those are owner actions listed under "Next actions".

## 1. Executive summary

dush is a fast, read-only disk-space analyzer for macOS 26+. It shows what takes space; it never
deletes, trashes, moves, renames or modifies user files. The free Mac app works fully offline,
with no tracking, accounts, in-app purchases, ads, telemetry or network APIs. Apple Intelligence
runs on the Mac and receives metadata only. The CLI and DushCore are open source (MIT); the app
source is private. The site and app support eight languages.

The acquisition problem: in a category dominated by "cleaners" that promise to delete and free
space, dush cannot compete on those promises — the product contract forbids them. The plan
therefore competes on what dush genuinely is: the analyzer that only looks. The strongest
differentiation is with **Apple/software developers** (Developer Caches, the developer cache
guide, the CLI) and **privacy-conscious Mac users** (read-only, offline, on-device AI), followed
by **Mac power users with full disks**; creative professionals and CLI users are secondary.

The system has four load-bearing parts:

1. **Search visibility** — the site is already multilingual and hreflang-correct; this branch adds
   `src/sitemap.xml`, `src/robots.txt` and a check that keeps them in step with the pages
   (`technical-seo.md`). The owner then verifies the site in Google Search Console and Bing
   Webmaster Tools and submits the sitemap (`runbook-search-submission.md`). Most other engines
   (DuckDuckGo, Yahoo, Startpage) draw on Google/Bing indexes and Ecosia mixes Bing, Google and
   its EUSP index, so those two verifications cover most of the search surface; Brave and Mojeek
   have independent indexes with no documented new-site submission and are reached through
   crawlability and backlinks (`research.md`).
2. **Content that answers real questions** — developer-cache and disk-space guides in all eight
   languages, planned in `keywords.csv` and `content-calendar.csv`, written under the copy-voice
   rules so they explain without ever promising cleaning.
3. **App Store discovery** — product-page metadata (name, subtitle, keywords field, screenshots,
   What's New) aligned with the dush-desktop workstream. Visibility is observed only through
   dated manual **public App Store search presence** checks (stated term + storefront, recorded
   in `metrics.csv`) — App Store Connect analytics of any kind are prohibited by the repository's
   no-analytics principle (`measurement.md`). Custom Product Pages, Product Page Optimization
   tests and Apple Ads are **not applicable** to this Mac-only app (Apple documents CPP and PPO
   for iPhone/iPad, and Apple Ads setup requires an iPhone/iPad app) — they are not tactics here,
   not open questions.
4. **Community and launch channels** — Show HN, Product Hunt, relevant subreddits, directories and
   selective outreach, using the owned templates in `templates.md`.

Measurement follows the repository's no-analytics principle (`measurement.md`): only (a) manual
logs of the owner's actions and output status, (b) technical indexing diagnostics that report no
user behavior (verification, sitemap status, URL Inspection / Page indexing status), and (c)
dated manual public-visibility observations (public web/App Store search presence for a stated
query/territory). **No analytics dashboards or reports of any kind** — no Search Console/Bing
performance data, no App Store Connect analytics, no campaign links or UTM attribution, no rank
trackers — including "aggregate" or "opt-in" data. All baselines are `UNKNOWN` until observed;
this plan invents no volumes, rankings or traffic.

## 2. Target segments, prioritized

Full detail and jobs-to-be-done: `segments.md`. Priorities follow where the read-only /
offline / developer-cache differentiation is strongest:

| Priority | Segment | Why here | Primary surface |
|---|---|---|---|
| 1 | Apple/software developers (Xcode DerivedData, simulators, `node_modules`, caches) | Developer Caches section, developer cache guide, CLI, open-source engine | Search content, HN/Reddit, CLI channels |
| 2 | Privacy-conscious Mac users | Read-only, offline, no tracking, on-device AI — verifiable promises | Search content, privacy-focused communities, press |
| 3 | Mac power users with full disks | Speed, `du`-matching sizes, Large files, What changed | Search, App Store search, directories |
| 4 | Creative professionals with large media libraries | Large files view; weaker differentiation (media often on external disks) | Search content, later phase |
| 5 (secondary) | CLI / advanced users | The `dush` CLI, Homebrew, Codeberg | Codeberg, Homebrew, HN |

These are hypotheses, to be re-ranked only from action logs and dated public-visibility
observations (`metrics.csv`) — never from user data, because none is collected.

## 3. Positioning

Full matrix: `positioning.md`. One line: **the disk-space analyzer that only looks** —
"See what's taking up space. What to do about it is up to you."

Message pillars, in priority order:

1. **Read-only, by construction.** dush only looks. It never deletes. (The category's cleaners
   delete; dush's restraint is the differentiator and the contract.)
2. **Fast and exact.** Sizes match `du`; ~150,000 items in about a second (sample figures from the
   app spec, not benchmarks to advertise as measured on every machine).
3. **Private by design.** Fully offline, no tracking, no accounts, no network APIs; Apple
   Intelligence on the Mac gets metadata only, never file contents.
4. **For developers.** Developer Caches and the developer cache guide (DerivedData, simulators,
   DeviceSupport, `node_modules`, npm, pnpm, Yarn, Gradle, Homebrew): Show in Finder and Copy
   Command only; dush runs nothing.
5. **Yours to decide.** "Safe to delete?" verdicts and every action stay with the user, in Finder.

Every user-facing sentence must pass `dush-web-copy-voice`: no clean / optimize / boost / junk /
free-up-space / delete promises; "Safe to delete?" only in its app context; no emoji; plain and
exact about risk.

## 4. Channels, prioritized

Full rationale, effort and risks: `channels.md`; trackable backlog: `channels.csv`.

| Priority | Channel | Effort | Main risk |
|---|---|---|---|
| 1 | Google + Bing search (Search Console / Webmaster Tools verification, sitemap, content) | Medium upfront (owner verification), low ongoing | Subpath robots.txt limitation (RFC 9309); slow, unmeasurable until verified |
| 2 | App Store discovery (product page metadata, aligned with dush-desktop) | Low–medium | Mac apps have no Custom Product Pages; keyword effects unmeasurable per-keyword |
| 3 | Developer communities (Show HN, Reddit, Mastodon) | Low per post, one-shot | Self-promotion rules; reputation must precede the ask |
| 4 | Owned content (guides in 8 languages) | High per piece (8 languages) | Copy-voice violations; translation drift (gated by check) |
| 5 | Directories and lists (AlternativeTo, MacUpdate, Product Hunt) | Low | Manual submissions, owner accounts |
| 6 | Press / blogger outreach | Medium | Low hit rate; must not overclaim |
| 7 | CLI-native channels (Codeberg, Homebrew, terminal communities) | Low | Secondary segment |

## 5. Technical SEO state and fixes

Audit and detail: `technical-seo.md`. Summary:

- **Done on this branch (P0):** `src/sitemap.xml` (24 URLs: 3 pages × 8 languages),
  `src/robots.txt` (points at the sitemap), and `scripts/check.ts` rules that fail when the
  sitemap, the hreflang blocks or the file tree drift apart — including duplicate hreflang
  entries and any `Disallow` that covers the site path (`/dush-web/`), not only `/`. Verified:
  `npm run check` passes, and fault-injection tests proved the rules catch an extra sitemap URL,
  a wrong hreflang target, a duplicate hreflang entry, and `Disallow: /` as well as
  `Disallow: /dush-web/` (while `Disallow: /other/` correctly passes).
- **Known limitation:** the site lives under the GitHub Pages project path `/dush-web/`. Per
  RFC 9309 crawlers fetch `robots.txt` only at the host root, so
  `https://andrearr18.github.io/dush-web/robots.txt` will likely not be fetched by compliant
  crawlers. Mitigation: submit the sitemap URL directly in Search Console and Bing Webmaster
  Tools (submission does not depend on robots.txt). A custom domain would remove the limitation
  (owner decision, long-term).
- **Follow-ups (not on this branch):** P1 canonical tags on all 24 pages; P1 owner verification
  and sitemap submission per the runbook; P2 `SoftwareApplication` JSON-LD (blocked today by the
  one-inline-script CSP rule — needs a deliberate `check.ts` change); P2 Open Graph / social
  cards; P3 custom-domain evaluation. No site copy, translations, design, CSP or deployment
  configuration was changed on this branch.

## 6. Roadmap

The 90-day phased roadmap with weekly actions: `roadmap-90-days.md`. Phases: (1) weeks 1–2
foundation and owner verifications; (2) weeks 3–4 technical follow-ups and first content briefs;
(3) weeks 5–8 content publishing and first community launches; (4) weeks 9–12 measure and
iterate, first outreach wave; (5) week 13 retrospective and next-quarter decision.

## 7. Measurement

Plan: `measurement.md`; backlog: `metrics.csv`. Public sources: dush-web `AGENTS.md` → Promises
("No tracking… the site has no analytics") and the tracked product spec
`../dush-desktop/docs/macos-app-spec.md` §2.2 ("Zero analytics, zero telemetry… No profiling";
path relative to the dush-web repository root). **Plan policy (repo-rule interpretation of those
public rules):** no analytics dashboards or reports of any kind — including "aggregate" or
"opt-in" data — and no campaign links or attribution. **Allowed, only:**
(a) manual logs of the owner's actions and output status (published page, submission accepted,
listing live, post URL); (b) technical indexing diagnostics that report no user behavior
(Search Console / Bing verification, sitemap status, URL Inspection and Page indexing status);
(c) dated manual public-visibility observations (whether a URL appears for a stated public
query/territory; public App Store search presence for a stated term/storefront), recorded without
engagement or user data. **Prohibited:** all analytics dashboards and reports — Search Console /
Bing performance data (queries, clicks, impressions, CTR, average position), App Store Connect
App Analytics / Sales and Trends / campaign links / any download or source metric, rank trackers,
engagement metrics, UTM/campaign attribution, and anything added to site or app to measure.
Apple's analytics offerings are recorded in `research.md` as rejected alternatives with the
principle reason. Segments stay hypotheses; `search_volume` stays `UNKNOWN` and is not a target;
`current_rank` may be filled only by dated public manual checks.

## 8. Risks

Register with mitigations: `risks.md`. The top five: robots.txt subpath limitation; IndexNow
subfolder key file + `keyLocation` untested on this host (protocol-supported, owner-tested);
JSON-LD blocked by the CSP/one-inline-script rule; copy-voice violations in acquisition copy;
fabricated-looking metrics (policy: `UNKNOWN`).

## 9. Explicit next actions (owner)

Numbered, in order; full checklist with detail in `risks.md`:

1. Review this branch; merge to `main` when ready (the push to `main` deploys — owner action).
2. Run `runbook-search-submission.md` phase A (Google Search Console, **HTML meta-tag method** —
   the HTML-file method fails this repo's gate, tested) with your Google account.
3. Run phase B (Bing Webmaster Tools) with your Microsoft account; then test IndexNow with a
   subfolder key file plus explicit `keyLocation` (runbook phase B step 5; root key file
   recommended if your account can host one), falling back to Bing's URL submission if it fails.
4. Decide the P1 canonical-tags follow-up (24 pages, needs `dush-web-copy-voice` + check).
5. Align App Store product-page metadata with the dush-desktop workstream (section 10).
6. After the first months of action logs and dated public-visibility observations, fill in
   `metrics.csv` rows with what was actually observed (date/query/territory); leave everything
   else `UNKNOWN`. No dashboards are read.
7. Decide the custom-domain question (removes the robots.txt limitation; long-term).

## 10. Shared governance with the dush-desktop workstream

**Ownership and sync rule.** This document (`docs/marketing/plan.md` in dush-web) is the
**canonical shared plan** for positioning, target segments, cross-channel priority order, the
integrated W1–W13 roadmap and measurement policy. The dush-desktop workstream's own
`docs/marketing/plan.md` is an **app-specific ASO/community supplement**, not a competing source
of truth. **Shared changes start here**: when a shared element (positioning, segments, channel
priorities, roadmap, measurement policy) changes, it is edited in this file first, and the
desktop supplement is updated in the same coordinated change. **App-specific facts stay in
desktop** (app binary details, App Store Connect field values, screenshot sets, release notes).
If the two documents ever disagree on a shared element, this file wins and the desktop supplement
is corrected. **Shared baseline: branch `marketing/search-and-growth`, 2026-12-31**, standing
until a merge commit exists; record the merge commit hash here when it lands.

Shared constraints both workstreams must honor:

- **One voice.** App Store copy (name, subtitle, keywords field, promotional text, What's New,
  screenshot captions) follows the same product contract and `dush-web-copy-voice` rules as the
  site. No cleaning/optimizing/deleting promises anywhere; "Safe to delete?" only in app context;
  say "never deletes your files", not "never deletes anything" (dush removes only its own saved
  data). Privacy claims stay precise: dush reads paths, names, sizes and metadata locally to
  scan — the promise is that nothing is uploaded and no file is changed, never "no access to
  files".
- **Version truth.** Copy about 2.2.0 features (search by meaning, Space history) is published
  only once 2.2.0 is on the store; the app's privacy policy goes live before or with it
  (`AGENTS.md`, platform table).
- **Not applicable to this Mac-only app (verified, `research.md`):** Custom Product Pages and
  Product Page Optimization tests (Apple documents both for iPhone/iPad; PPO treatments show on
  iOS 15/iPadOS 15+), and Apple Ads (setup requires an iPhone/iPad app on the App Store). Do not
  plan Mac tactics around them — this is a verified exclusion, not an open question.
- **App Store keyword field rules (Apple primary text, `research.md`):** 100 characters total;
  terms separated by commas with no spaces between terms; spaces allowed within keyword phrases;
  no repeated words from the app name, subtitle or category; avoid plurals of included words.
  Both the primary and the optional secondary category are indexed by Apple's search algorithm —
  for dush, audit the words of **Utilities** and **Developer Tools** against the keywords field.
  **The dush-desktop release gate is stricter for keywords (verified repository rule, not an
  Apple rule):** `../dush-desktop/Scripts/release.sh` (`check_metadata()`) enforces **UTF-8 bytes
  ≤ 100** for the keywords field — metadata heading `Keywords (max 100 bytes)` in
  `../dush-desktop/AppStore/metadata/` — while name/subtitle/promotional text keep character
  limits (`Name (max 30)`, `Subtitle (max 30)`, `Promotional Text (max 170)`). A PROPOSED keyword
  set must satisfy **both** Apple's 100 characters and the gate's 100 bytes; for non-ASCII text
  the byte limit binds first.
- **Measurement policy (shared).** The repository's no-analytics principle applies to both
  workstreams' marketing measurement (`measurement.md`): manual action/output logs, technical
  indexing diagnostics (verification, sitemap, URL Inspection / Page indexing status) and dated
  manual public-visibility observations only. **No App Store Connect analytics of any kind**
  (App Analytics, Sales and Trends, campaign links, download/source/usage metrics), no Search
  Console/Bing performance reports, no campaign links or UTM attribution, no rank trackers —
  including "aggregate" or "opt-in" data. Apple's analytics offerings are documented in
  `research.md` as rejected alternatives with the principle reason. Public App Store search
  presence observed manually is the only App Store visibility signal.
- **Shared message pillars** (section 3) are the reference for both app-store and web copy; when
  one changes, the other workstream is told in the same change (sync rule above).
- **Eight languages — scope.** The same-change rule applies to **website pages** (`src/` + seven
  folders) and **localized App Store metadata**: they move together, neither ships ahead of the
  other for the same feature. External social/community posts (Show HN, Product Hunt, Reddit,
  outreach email) may be English-only or channel-appropriate; they still follow copy-voice and
  the product contract.
