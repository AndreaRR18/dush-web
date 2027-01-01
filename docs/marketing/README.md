# docs/marketing/ — the dush search and acquisition system

This folder holds the executable SEO and acquisition plan for **dush for Mac** (and the dush CLI),
plus the shared messaging the sibling dush-desktop workstream aligns with. Everything here is a
working document: edit it as facts change, and keep `plan.md` the single source of truth.

**Path convention:** unless a path starts with `../` or `../../` (relative to this folder), paths
in these documents are relative to the **dush-web repository root** (e.g. `src/`, `scripts/`,
`AGENTS.md`). Sibling-repo paths like `../dush-desktop/…` are relative to the repository root, as
in `AGENTS.md`.

**Shared governance:** `plan.md` here is the **canonical shared plan** (positioning, segments,
cross-channel priorities, W1–W13 roadmap, measurement policy) for both this repo and the
dush-desktop workstream. The desktop workstream's `docs/marketing/plan.md` is an app-specific
ASO/community supplement. Shared changes start in `plan.md` here; the desktop supplement is
updated in the same coordinated change; app-specific facts stay in desktop. Shared baseline:
branch `marketing/search-and-growth`, 2026-12-31, until a merge commit exists.

## Read this first

1. **`plan.md`** — the plan. Executive summary, priorities, decisions, next actions. If a document
   here disagrees with `plan.md`, `plan.md` wins; fix the other document.
2. **`../../AGENTS.md`** (repository root) — the product promises, the voice, the eight-language
   workflow and the gates. Nothing in this folder may weaken them.
3. **`research.md`** — every external claim in this folder traces to a source listed there, with
   its access date (2026-12-31). Verified facts, hypotheses, unverified claims and unknowns are
   labeled as such.

## The rules that bind every document here

- **Product contract.** dush is a fast, read-only disk-space analyzer for macOS 26+. It shows what
  takes space; it never deletes, trashes, moves, renames or modifies user files. The free Mac app
  works fully offline, with no tracking, accounts, in-app purchases, ads, telemetry or network
  APIs. Apple Intelligence runs on the Mac and receives metadata only, never file contents. The
  app source is private; only the CLI and DushCore are open source (MIT). User-facing copy never
  promises cleaning, optimizing, boosting, junk removal or freeing space; "Safe to delete?" appears
  only in its proper app context. Full wording rules: `AGENTS.md` → Promises, Voice, and the
  `dush-web-copy-voice` skill.
- **Eight languages — scoped.** Website text ships in `src/` (English) and the seven folders
  `src/{de,es,fr,it,nl,pl,pt}/` in the same change, following `dush-web-copy-voice`; localized
  App Store metadata moves with it. External social/community posts (Show HN, Product Hunt,
  Reddit, outreach email) may be English-only or channel-appropriate — the same-change rule does
  not apply to them, but copy-voice and the product contract do.
- **No analytics, no attribution — strict.** Public sources: dush-web `AGENTS.md` → Promises
  ("No tracking… the site has no analytics") and the tracked product spec
  `../dush-desktop/docs/macos-app-spec.md` §2.2 ("Zero analytics, zero telemetry… No profiling";
  path relative to the dush-web repository root). **Plan policy (repo-rule interpretation of
  those public rules):** no analytics dashboards or reports of any kind — including "aggregate"
  or "opt-in" data — and no campaign links or attribution. Allowed measurement is only: manual
  logs of the owner's actions/output status, technical indexing diagnostics that report no user
  behavior (verification, sitemap status, URL Inspection / Page indexing status), and dated
  manual public-visibility observations (public query/App Store search presence). Prohibited:
  all analytics dashboards and reports (Search Console/Bing performance data, App Store Connect
  analytics), rank trackers, UTM attribution, engagement metrics. See `measurement.md`.
- **No invented numbers.** Search volumes, rankings, competitor traffic and baselines are
  `UNKNOWN` until measured. Never fabricate them; mark them `UNKNOWN` in the CSV backlogs.
- **Official sources first.** Research cites official documentation wherever it exists
  (`research.md`). Marketing blogs of competing products are labeled as biased secondary sources.
- **Repository gates.** Any change to `src/` or `scripts/` must pass `npm run check` (quoted in
  the change report). The check now also keeps `src/sitemap.xml`, the hreflang blocks and
  `src/robots.txt` in step with the pages.
- **No external action from an agent.** Verification of properties, submissions to search
  engines, App Store Connect **metadata** edits (never its analytics), posts and outreach are
  owner actions; the runbooks here tell the owner exactly what to click. Agents prepare, owners
  publish.

## Documents

| File | What it is |
|---|---|
| `plan.md` | **Single source of truth.** Executive summary, prioritized segments, positioning, channels, roadmap summary, risks, explicit next actions, dush-desktop alignment |
| `research.md` | Research log: every source with URL and access date, labeled verified / hypothesis / unknown |
| `segments.md` | Prioritized target segments and jobs-to-be-done, with the evidence for each priority |
| `positioning.md` | Positioning statement and the message matrix (segment × message × proof × approved/forbidden wording) |
| `competitors.md` | Competitor and alternative landscape, with evidence grades |
| `keywords.csv` | Keyword / intent / content backlog (trackable; volumes `UNKNOWN`) |
| `channels.md` | Channel prioritization with rationale, effort and risks |
| `channels.csv` | Trackable channel backlog (status, owner, next action) |
| `content-calendar.csv` | Content calendar template (piece, languages, channel, dates, status) |
| `technical-seo.md` | Technical SEO audit of the site as it stands, and prioritized fixes (P0 done, P1–P3 follow-ups) |
| `runbook-search-submission.md` | Step-by-step verification and submission runbook: Google Search Console, Bing Webmaster Tools, IndexNow, and what each other engine does or does not accept |
| `roadmap-90-days.md` | The 90-day phased roadmap with weekly actions |
| `measurement.md` | Strict no-analytics measurement policy: action logs, indexing diagnostics, public-visibility observations |
| `metrics.csv` | Metrics backlog template (action logs / indexing diagnostics / public observations; everything else `UNKNOWN`) |
| `templates.md` | Owned templates: content briefs, outreach email, Show HN, Product Hunt, Reddit, App Store copy |
| `risks.md` | Risk register and the explicit next-action checklist |

## Maintenance

- When a fact changes (a source updates, a baseline gets measured, a channel produces data),
  update the file that owns it and note the date in `research.md` or the CSV row.
- When the site gains a page or a language, `npm run check` fails until `src/sitemap.xml` lists
  the new URLs — update the sitemap in the same change.
- When the plan changes direction, edit `plan.md` first, then the affected annexes.
