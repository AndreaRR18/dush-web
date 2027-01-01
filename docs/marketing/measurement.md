# Measurement policy — no analytics, no attribution

## The principle (binding) — public sources only

This repository is public, so only public/tracked sources are cited here (private sibling agent
files are never referenced):

- dush-web `AGENTS.md` → Promises: "No tracking, no accounts, no in-app purchases, no network…
  the site has no analytics."
- The tracked product spec `../dush-desktop/docs/macos-app-spec.md` §2.2 (path relative to the
  dush-web repository root): "Zero analytics, zero telemetry. No third-party SDKs… No profiling."

**Plan policy — explicit repo-rule interpretation of those public rules (not a quote from any
private file):** marketing measurement applies them strictly. No analytics dashboards or reports
of any kind, including "aggregate" or "opt-in" data, and no campaign links or attribution of any
kind. Reading a dashboard would mean a third party collects data about visitors/users and shares
reports with us; the public principles forbid analytics and profiling, so this plan uses none of
them in any form. Allowed measurement remains exactly the three categories below: action logs,
technical indexing diagnostics, dated public-visibility observations.

**This marketing plan applies the same principle to measurement.** Reading an analytics dashboard
means a third party (Google, Microsoft, Apple) collects data about our visitors or users and
shares reports with us — including "anonymous", "aggregate" or "opt-in" data. The principle
forbids exactly that, so **no analytics dashboards or reports are used, in any form**. This is
not a relabeling of aggregate data as acceptable; the dashboards themselves are out.

## Allowed measurement — only these three

1. **Manual logs of the owner's own actions and output status.** Date, action, and the public
   output status: page published (URL), sitemap submission accepted, listing live (URL), post
   published (URL). Recorded in `metrics.csv` / `channels.csv` / `content-calendar.csv`. These
   describe what *we* did, not what users did.
2. **Technical indexing diagnostics that do not report user behavior.** Search Console / Bing
   Webmaster Tools property verification status, sitemap submission status, URL Inspection
   status for a stated URL, and Page indexing status — crawl/index state only. No performance
   reports (no queries, clicks, impressions, CTR, average position), no traffic data.
3. **Dated manual public-visibility observations.** A human searches the public web for a stated
   query and territory (or the public App Store for a stated term and storefront) and records
   whether dush appears — with date, query, territory/storefront, and result (appears / does not
   appear / UNKNOWN). Public information only; no engagement data, no user data, no rank trackers.
   These may fill `current_rank` in `keywords.csv` (with date/query/territory in the notes).
   `search_volume` stays `UNKNOWN` and is not a target.

## Prohibited — no exceptions, no "aggregate" loophole

- Google Search Console **Performance** reports: queries, clicks, impressions, CTR, average
  position. (Verification, sitemap status, URL Inspection and Page indexing status remain allowed
  under category 2.)
- Bing Webmaster Tools traffic/performance reports. (Verification, sitemap and URL-submission
  status remain allowed.)
- App Store Connect **App Analytics, Sales and Trends, Analytics Reports API, campaign links**,
  and any download/conversion/source/usage/retention metric. Apple offers these dashboards; they
  are **rejected alternatives** — see `research.md` → "Rejected alternatives" for the recorded
  reason. Public App Store *search presence* observed manually (category 3) is the only App Store
  visibility signal used.
- Campaign links, UTM parameters or any attribution mechanism on any URL we publish or share.
  Use plain official URLs only.
- Rank trackers, SEO tools that collect visitor data, engagement metrics, review-theme
  profiling, review monitoring dashboards.
- Anything added to the site or app to "measure better": analytics scripts, cookies, pixels,
  fingerprinting, new SDKs, user-level or aggregate user data collection.

## Method

1. **Action log (owner, after each action).** One row in `metrics.csv`: date, action, output
   status, public URL if any. This is the primary record of marketing work.
2. **Monthly technical check (owner, ~10 minutes).** Verification still valid; sitemap status;
   URL Inspection / Page indexing status for the key URLs (English home + localized homes).
   Record statuses as displayed. Do not open performance reports.
3. **Dated public-visibility observations (owner, monthly or after launches).** For a small fixed
   set of public queries (from `keywords.csv`, English first) and territories, search the public
   web manually and record whether dush appears, with date/query/territory. Optionally check
   public App Store search presence for stated terms/storefronts. Record in `metrics.csv`.
4. **Baselines.** Everything without an observation is `UNKNOWN`. `search_volume` is never
   filled — it is not a target and no volume data is collected.
5. **Segments stay hypotheses.** Target segments (`segments.md`) are re-ranked only from action
   logs and public-visibility observations — never from user data, because none is collected.
6. **No invented precision.** Record only what was displayed or observed, with its date.

## What this can and cannot answer

- Can: what we published and when; whether search engines have verified/crawled/indexed our
  URLs (technical status); whether dush publicly appears for a stated query/territory on a given
  date; whether a public App Store search shows the app for a stated term.
- Cannot: how many people visited, searched, clicked, downloaded or converted; who they were;
  what any individual did; per-query traffic; engagement or retention. Any plan that needs
  those is out of bounds for this product — by principle, not by tooling choice.
