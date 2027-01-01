---
name: dush-marketing
description: Use when working on dush marketing strategy or acquisition — target segments, positioning and messaging, channels, the 90-day roadmap, metrics and measurement, competitor landscape, keyword/content backlogs, or maintaining the plan in docs/marketing/ — "update the marketing plan", "prioritize channels", "draft a launch post", "what are our segments", "fill in the metrics".
---

# Marketing and acquisition for dush

## Overview

The executable plan lives in `docs/marketing/`; **`docs/marketing/plan.md` is the single source of
truth** — if another document disagrees with it, the plan wins and the other document gets fixed.
This skill is how to work inside that system without breaking the product.

**Shared governance:** this `plan.md` is the **canonical shared plan** (positioning, segments,
cross-channel priorities, W1–W13 roadmap, measurement policy) for both this repo and the
dush-desktop workstream. The desktop workstream's `docs/marketing/plan.md` is an app-specific
ASO/community supplement, not a competing source of truth. **Shared changes start here**; the
desktop supplement is updated in the same coordinated change; app-specific facts stay in
desktop. Shared baseline: branch `marketing/search-and-growth`, 2026-12-31, until a merge commit
exists. If the two plans disagree on a shared element, this one wins.

Read first, in this order: `docs/marketing/README.md` (rules + index), `docs/marketing/plan.md`,
then the annex the task touches. External claims trace to `docs/marketing/research.md` (sources
with access dates, labeled verified / hypothesis / unverified / unknown).

## The rules that bind everything

1. **Product contract** (`AGENTS.md` → Promises, Voice). dush only looks; it never deletes,
   trashes, moves, renames or modifies **user files** (it removes only its own saved data — so
   say "never deletes your files", never "never deletes anything"). No tracking, accounts, in-app
   purchases, ads, telemetry or network APIs; fully offline; Apple Intelligence on the Mac gets
   metadata only. Privacy claims stay precise: dush reads paths, names, sizes and metadata
   locally to scan — nothing is uploaded, no file is changed; never "no access to files". Open
   source (MIT) = the CLI and DushCore only, never the Mac app. User-facing copy never promises
   cleaning, optimizing, boosting, junk removal or freeing space; "Safe to delete?" only in its
   app context.
2. **Copy goes through `dush-web-copy-voice`** — any user-facing text follows that skill's
   tiers and wording tables; run `tools/copy_scan.py` on copy changes. Visual work goes through
   `dush-web-design`. This skill does not duplicate them; it points to them.
3. **Eight languages — scoped.** Website text ships in `src/` plus `src/{de,es,fr,it,nl,pl,pt}/`
   in the same change, and localized App Store metadata moves with it; `npm run check` enforces
   structure, links, dates — and sitemap/hreflang drift. External social/community posts (Show
   HN, Product Hunt, Reddit, outreach) may be English-only or channel-appropriate; copy-voice
   and the product contract still apply to them.
4. **No analytics, no attribution — strict** (`docs/marketing/measurement.md`). Public sources:
   dush-web `AGENTS.md` → Promises ("No tracking… the site has no analytics") and the tracked
   product spec `../dush-desktop/docs/macos-app-spec.md` §2.2 ("Zero analytics, zero telemetry…
   No profiling"; path relative to the dush-web repository root). Plan policy (repo-rule
   interpretation of those public rules): no analytics dashboards or reports of any kind,
   including "aggregate" or "opt-in" data, and no campaign links or attribution. Allowed, only:
   (a) manual logs of the owner's actions
   and output status; (b) technical indexing diagnostics that report no user behavior
   (verification, sitemap status, URL Inspection / Page indexing status); (c) dated manual
   public-visibility observations (public query/App Store search presence, with date/query/
   territory). Prohibited: all analytics dashboards and reports — Search Console/Bing performance
   data, App Store Connect analytics (App Analytics, Sales and Trends, campaign links, download/
   source/usage metrics), rank trackers, UTM/campaign attribution, engagement metrics — including
   "aggregate" or "opt-in" data. Apple/Google offerings are documented in `research.md` as
   rejected alternatives. Segments stay hypotheses; `search_volume` stays `UNKNOWN` and is not a
   target; `current_rank` only from dated public manual checks.
5. **No invented numbers.** Volumes, rankings, traffic: `UNKNOWN` until publicly observed with a
   date (or displayed as a technical indexing status). Hypotheses stay labeled as hypotheses
   (`research.md`).
6. **Official sources first.** Research cites official documentation wherever it exists; competing
   products' blogs are biased secondary sources, labeled as such.
7. **Repo gates.** Any `src/` or `scripts/` change: `npm run check`, quoted in the report. Never
   claim it passed without running it.
8. **Agent/owner boundary.** Agents prepare (drafts, briefs, repo changes, research). Owners
   publish: merges, search-engine verification and submission, posts, outreach, App Store Connect
   **metadata** edits (never its analytics). An agent never touches an external account.

## Workflows

**Maintain the plan.** Edit `plan.md` first, then the affected annex; record the date and the
evidence. When action logs or dated public-visibility observations arrive, fill the corresponding
`metrics.csv` rows and re-rank `segments.md` / `channels.md` / `keywords.csv` — with the evidence
noted, not as opinion. Never read analytics dashboards to "fill in" metrics.

**Draft acquisition copy.** Use `docs/marketing/templates.md` (content brief, Show HN, Product
Hunt, Reddit, outreach, App Store blocks). Fill brackets, delete instructions, then run the
copy-voice gates. Positioning and approved/forbidden wording: `docs/marketing/positioning.md`.

**Add a keyword, channel or content piece.** Append a row to `keywords.csv`, `channels.csv` or
`content-calendar.csv` (keep the header shape; volumes `UNKNOWN`). Narrative changes go in the
matching `.md`.

**Answer "what do we do next".** `docs/marketing/risks.md` → explicit next actions, and
`roadmap-90-days.md` for the current week.

**Coordinate with the dush-desktop workstream.** `plan.md` §10 is the governance rule: this
repo's `plan.md` is the canonical shared plan (positioning, segments, channel priorities,
roadmap, measurement policy); the desktop `plan.md` is an app-specific ASO/community supplement
updated in the same coordinated change when a shared element changes; app-specific facts stay in
desktop. Shared constraints: one voice, version truth (2.2.0 copy only once 2.2.0 is on the
store), verified not-applicable tactics (Custom Product Pages, PPO tests, Apple Ads — all
iPhone/iPad-only per Apple primary text), App Store keyword-field rules (Apple: 100 characters,
commas between terms, spaces within phrases, no repeats from name/subtitle/category, audit
Utilities and Developer Tools category words) PLUS the dush-desktop release gate (verified repo
rule, path relative to the dush-web repository root): `../dush-desktop/Scripts/release.sh`
enforces keywords ≤ 100 UTF-8 bytes (heading `Keywords (max 100 bytes)` in
`../dush-desktop/AppStore/metadata/`; `Promotional Text (max 170)` characters) — a PROPOSED set
must satisfy both; the strict no-analytics measurement policy (action logs,
indexing diagnostics, dated public-visibility observations only — no App Store Connect analytics,
no performance reports, no campaign links), and the scoped eight-language rule (site pages +
App Store metadata; external posts channel-appropriate).

## Before saying you're done

- `plan.md` still agrees with every annex you touched.
- No wording-rule violation in anything user-facing; copy-voice gates run where copy changed.
- No fabricated metric; unknowns marked `UNKNOWN`.
- `npm run check` quoted if `src/` or `scripts/` changed.
- No external action taken or implied as done.
