# 90-day roadmap — weekly actions

Starts when the owner merges branch `marketing/search-and-growth` and begins phase 1. Weeks are
relative (W1 = first week after merge). "Owner" steps need the owner's accounts or judgment;
"agent" steps are repo work gated by `npm run check` (quoted in the change report) and, for any
copy, by `dush-web-copy-voice` + `tools/copy_scan.py`. Nothing here authorizes an agent to post,
submit or publish externally.

## Phase 1 — Foundation (W1–W2)

- **W1**
  - Owner: review and merge the branch (push to `main` deploys the sitemap and robots.txt).
  - Owner: run `runbook-search-submission.md` phase A (Google Search Console verification via the
    **HTML meta-tag method** — the HTML-file method fails the repo gate, tested — plus sitemap +
    first URL Inspection requests).
  - Owner: run phase B (Bing Webmaster Tools; import from GSC if offered; `BingSiteAuth.xml`
    passes the gate, tested).
  - Owner + dush-desktop workstream: alignment session on App Store metadata against
    `positioning.md` (name, subtitle, keywords field per Apple's rules — 100 characters, commas
    between terms, spaces within phrases, no repeats from name/subtitle/category, audit Utilities
    and Developer Tools category words — AND the dush-desktop release gate
    `../dush-desktop/Scripts/release.sh`: keywords ≤ 100 UTF-8 bytes, heading
    `Keywords (max 100 bytes)`; `Promotional Text (max 170)` characters — a proposed set must
    satisfy both; screenshot captions); record decisions in `channels.csv`.
- **W2**
  - Owner: test the IndexNow subfolder key file + `keyLocation` path (runbook phase B step 5);
    record the outcome in `channels.csv`.
  - Owner: start the measurement routine per `measurement.md` — action log rows in `metrics.csv`
    for every action taken so far, plus the first dated public-visibility observations (public web
    searches for stated queries/territories; public App Store search presence for stated terms).
    No analytics dashboards are read — App Store Connect analytics and search-engine performance
    reports are prohibited by the repository principle.
  - Agent: draft content brief #1 (developer-caches guide) from `keywords.csv` using
    `templates.md`; owner reviews.
  - Agent: prepare the P1 canonical-tags proposal (decision input for `technical-seo.md` P1:
    `…/index.html` vs directory form) — no edits yet.

## Phase 2 — Technical follow-ups and first content (W3–W4)

- **W3**
  - Owner: decide canonical tags (P1). If yes, agent implements on all 24 pages in one change
    (English + seven translations, head only), extends `check.ts` if needed, runs `npm run check`.
  - Agent: write content #1 in English; owner reviews against the wording rules.
- **W4**
  - Agent: translate content #1 into the seven languages in the same change; run
    `tools/copy_scan.py` and `npm run check`; owner publishes (merge).
  - Owner: after publish, URL Inspection → Request indexing for the new URLs (both engines).
  - Agent: draft content brief #2 (what-is-taking-up-space guide).

## Phase 3 — Publishing and first launches (W5–W8)

- **W5**
  - Agent: content #2 English draft; owner review.
  - Owner: App Store metadata edits decided in W1 (keywords field, subtitle, promotional text) —
    record dates in `channels.csv`.
- **W6**
  - Agent: content #2 translations + checks; owner publishes; request indexing.
  - Owner: directory submissions (AlternativeTo, MacUpdate) from `channels.csv`.
- **W7**
  - Owner: Show HN post (draft from `templates.md`; verify current rules at
    news.ycombinator.com/showhn.html before posting). Agent prepares the draft only.
  - Owner: first Reddit/community posts where rules allow (check each community's rules first).
- **W8**
  - Owner: Product Hunt launch (draft from `templates.md`; pick the date).
  - Agent: update `keywords.csv` statuses (published/backlog) and `content-calendar.csv`.

## Phase 4 — Measure and iterate (W9–W12)

- **W9**
  - Owner: first monthly routine per `measurement.md` — technical indexing check (verification,
    sitemap status, URL Inspection / Page indexing status for key URLs, as displayed) plus dated
    public-visibility observations (public web queries/territories; public App Store search
    presence); record in `metrics.csv`. No performance reports, no App Store Connect analytics.
  - Agent: compare the recorded public observations against `keywords.csv`; propose re-ranking
    (mark proposals, do not present as conclusions).
- **W10**
  - Owner: outreach wave 1 — 5–10 personalized pitches from `templates.md` to relevant Mac press
    and bloggers (verify current contact/submission pages at send time).
  - Agent: draft content brief #3 based on W9 public observations (only if observations exist;
    otherwise keep UNKNOWN).
- **W11**
  - Owner: dated public App Store search-presence observation (stated terms/storefronts — does
    dush for Mac appear?) recorded in `metrics.csv`; no App Store Connect analytics are read.
  - Agent: if canonical tags shipped in W3, verify in URL Inspection that Google sees the
    canonical (technical indexing diagnostic, no user data).
- **W12**
  - Agent: draft the compared-with page brief (only if W9–W11 public observations justify it) — a SITE page,
    so it publishes only with all eight languages in the same change, and only with
    official-source-verified competitor claims (`research.md`).
  - Owner: decide whether to proceed with JSON-LD (P2) — requires the `check.ts`/CSP design change
    described in `technical-seo.md`.

## Phase 5 — Retrospective (W13)

- Owner + agent: 90-day retrospective against `metrics.csv` (action logs, indexing diagnostics,
  public-visibility observations) and `channels.csv`.
- Re-rank segments (`segments.md`), channels (`channels.md`) and keywords (`keywords.csv`) based
  on the recorded observations; record every change with its date and evidence in `plan.md`.
  Segments remain hypotheses — no user data exists to "validate" them.
- Decide the next quarter's roadmap; update `plan.md` first, then the annexes.
- Open questions to answer with public observations: for which stated queries does a dush URL
  publicly appear; whether localized pages appear for their language's queries; whether public
  App Store search presence changes after content launches.

## Standing rules for every week

- Every repo change: `npm run check` quoted; copy changes also `tools/copy_scan.py`.
- Every external action: owner only; record date + output status in `channels.csv` / `metrics.csv`.
- Every number: publicly observed (with date/query/territory) or UNKNOWN. No analytics dashboards,
  no estimates presented as data (`measurement.md`).
