# Search-engine verification and submission runbook

**Who does what:** external account actions (signing in, verifying, submitting, clicking Verify)
are **owner-only** — they need the owner's accounts and are external actions. **Repo preparation
may be done by an agent**: adding verification meta tags or files to `src/`, running
`npm run check`, drafting. The owner reviews, merges, deploys and clicks the external buttons.
Every step below names what to click and what to record in `metrics.csv` / `channels.csv`.
Measurement policy (`measurement.md`): only technical indexing diagnostics and manual logs are
recorded from these tools — **never** their performance/audience reports. Sources and access
date: `research.md`. Site URL throughout: `https://andrearr18.github.io/dush-web/`.

## Phase A — Google Search Console

1. Open https://search.google.com/search-console and sign in with the owner's Google account.
2. **Add property** → choose **URL prefix** (not Domain) → enter
   `https://andrearr18.github.io/dush-web/`.
   - Domain verification needs DNS control of `github.io`, which the owner does not have; URL
     prefix is the correct type for a GitHub Pages project site.
3. **Verify ownership — HTML meta-tag method** (the method that works with this repo's gate):
   - In Search Console, choose the **HTML tag** verification method and copy the meta tag Google
     provides (it looks like `<meta name="google-site-verification" content="…">`).
   - Hand the tag to the agent: the agent adds it verbatim to the `<head>` of the home page in
     **all eight languages** (`src/index.html` and `src/{de,es,fr,it,nl,pl,pt}/index.html`) in one
     change, so the eight heads stay consistent, then runs `npm run check`. The owner reviews,
     merges and pushes to `main` (the deploy publishes it), then clicks **Verify** in Search
     Console.
   - Tested 2026-12-31: a fake `google-site-verification` meta tag in all eight home pages passes
     `npm run check`. (English `index.html` alone would suffice for the default property; all
     eight keeps the heads identical and covers separately verified localized properties.)
   - **Do not use the HTML-file method**: a `google….html` file placed in `src/` fails the gate —
     every `.html` under `src/` is checked for the theme toggle, the CSP meta and the single
     inline script (tested 2026-12-31: the check fails with those errors). No exclusion is added
     for verification files.
   - Keep the meta tag in the pages permanently: Google re-checks verification periodically.
   - The DNS method is impossible here (no control of `github.io` DNS).
4. **Submit the sitemap:** in the property, open **Sitemaps**, enter
   `https://andrearr18.github.io/dush-web/sitemap.xml`, click **Submit**. Record the date in
   `channels.csv`. (Submitting directly is what bypasses the subpath robots.txt limitation —
   see `technical-seo.md`.)
5. **URL Inspection:** inspect `https://andrearr18.github.io/dush-web/index.html`; if it is not
   indexed, click **Request indexing**. Repeat for the seven localized home pages
   (`.../de/index.html`, …/es, fr, it, nl, pl, pt) and `support.html` as quota allows — daily
   quotas apply; check current limits in Search Console help rather than assuming numbers.
6. Record in `metrics.csv` (technical indexing diagnostics only — `measurement.md`): property
   verification status (date), sitemap submission status, and after 1–2 weeks the URL Inspection
   status and Page indexing status for the key URLs, **as displayed**. Do not open or record the
   Performance report (queries, clicks, impressions, CTR, average position) — prohibited by the
   repository's no-analytics principle. A `site:` query count is not a metric either.

## Phase B — Bing Webmaster Tools

1. Open https://www.bing.com/webmasters and sign in with the owner's Microsoft account.
2. **Add site**: enter `https://andrearr18.github.io/dush-web/`.
   - Fastest path: **Import from Google Search Console** (offered once phase A is done).
   - Manual alternative 1 — **XML file** (`BingSiteAuth.xml`): add the file Bing provides to
     `src/`, run `npm run check`, push, verify. Tested 2026-12-31: the file passes the gate (only
     `.html`/`.css`/`.ts` files are rule-checked) and is copied to `dist/` by the build, so it is
     served at `https://andrearr18.github.io/dush-web/BingSiteAuth.xml`.
   - Manual alternative 2 — **meta tag** (`<meta name="msvalidate.01" content="…">`): same
     eight-home-pages procedure as phase A step 3.
3. **Submit the sitemap:** open **Sitemaps**, submit
   `https://andrearr18.github.io/dush-web/sitemap.xml`.
4. **Submit URLs:** use the **Submit URLs** feature for the key pages (English home first, then
   localized homes). Manual quotas apply; check current limits in Bing Webmaster Tools help.
5. **IndexNow (optional, owner-tested):** the protocol supports two ownership options
   (`research.md`): a key file at the host root (recommended), **or** a key file in a publicly
   accessible subfolder of the same host with an explicit `keyLocation` in each notification.
   Plausible path on this project site, to be tested by the owner, not guaranteed:
   - Generate a key per https://www.indexnow.org/documentation (8–128 chars, per the FAQ).
   - Add the key file to `src/` as `<key>.txt` containing the key, so it is served at
     `https://andrearr18.github.io/dush-web/<key>.txt` (run `npm run check`, push, confirm the
     URL responds).
   - Submit one test URL first via POST to `https://api.indexnow.org/indexnow` with `host`,
     `key`, `keyLocation` = `https://andrearr18.github.io/dush-web/<key>.txt`, and `urlList`.
   - If the submission is accepted, continue with the key pages; if not, fall back to Bing
     Webmaster Tools' own URL submission (step 4) — that already covers Bing and Yahoo.
     IndexNow's other participants (Naver, Seznam.cz, Yandex, Yep, per indexnow.org) are low
     priority for this audience. If the owner's account can host a root site at
     `https://andrearr18.github.io/`, a root key file (the recommended option) is worth trying
     first. Record the outcome in `channels.csv`.
6. Record in `metrics.csv` (technical indexing diagnostics only): property verification status
   (date), sitemap submission status, and after 1–2 weeks the URL inspection / indexing status
   for the key URLs, **as displayed in Bing Webmaster Tools**. Do not open or record its traffic
   reports — prohibited by the no-analytics principle. A `site:` query count is not a metric.

## Phase C — the other engines (what to do, and what not to expect)

| Engine | Action | Why |
|---|---|---|
| DuckDuckGo | Nothing to submit. Ensure Bing indexing (phase B) | Primary text: traditional links and images are "largely source[d] from Bing"; DuckDuckBot supports other features (`research.md`) |
| Yahoo | Nothing separate | Primary text: results "are generated by an algorithm run by Microsoft Bing" |
| Ecosia | Nothing separate | Primary text: results come from Bing, Google and EUSP depending on region/query |
| Startpage | Nothing separate | Primary text: queries are submitted to Google and Bing anonymously on the user's behalf |
| Brave Search | No documented new-site or sitemap submission. Keep pages crawlable, earn backlinks (channels 5–6), and check presence occasionally by searching the domain on Brave. The crawler help page documents submitting a page **for re-fetching** (e.g. after a `noindex` change); whether that form accepts previously unknown URLs is not stated — do not rely on it for discovery. Note: Brave respects robots.txt disallow for crawling, but a disallowed URL can still appear unfetched; `noindex` prevents that | `research.md` (Brave crawler help, primary text) |
| Mojeek | No submission service (the 'add URL' service was dropped after spammy submissions, per Mojeek's 2020 FAQ). Earn genuine backlinks; check presence via the PageQuery box (search the exact domain) | `research.md` (Mojeek blog, primary text) |

## Phase D — ongoing cadence

- **Monthly technical check (owner):** verification still valid; sitemap status; URL Inspection
  and Page indexing status for the key URLs — recorded as displayed in `metrics.csv`
  (method: `measurement.md`). **Do not open performance/traffic reports** (no queries, clicks,
  impressions, CTR, average position) — the repository's no-analytics principle prohibits them,
  including "aggregate" or "opt-in" data.
- **Monthly public-visibility observations (owner):** manually search the public web for a small
  fixed set of stated queries/territories and record whether a dush URL appears (date, query,
  territory, result) in `metrics.csv`. Public information only; no rank trackers, no engagement
  data. A `site:` query count is not recorded as a metric.
- **After any content launch:** URL Inspection → Request indexing for the new URLs (both engines);
  the sitemap already lists them (the check enforces it) — no need to resubmit the sitemap unless
  URLs were added or removed. Log the action and output status in `metrics.csv`.
- **After any URL change:** update `src/sitemap.xml` in the same change (`npm run check` fails
  otherwise), then resubmit the sitemap in both tools.
- **Never:** buy indexing services, use rank trackers or SEO tools that collect visitor data, add
  campaign links/UTM parameters to any URL, or add any tracking to the site to "measure SEO" —
  measurement is manual logs, technical indexing diagnostics and dated public-visibility
  observations only (`measurement.md`).
