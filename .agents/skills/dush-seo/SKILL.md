---
name: dush-seo
description: Use when working on the dush website's search visibility — metadata, title/description, sitemap.xml, robots.txt, hreflang, canonical tags, structured data (SoftwareApplication JSON-LD), keyword and content work for search, or search-engine verification/submission guidance — "add a sitemap", "check hreflang", "submit to Google", "add structured data", "why is the site not indexed".
---

# Search visibility for the dush website

## Overview

The site is a static, multilingual GitHub Pages **project** site at
`https://andrearr18.github.io/dush-web/` (subpath `/dush-web/`): 3 pages × 8 languages = 24 HTML
pages. Search strategy and priorities live in `docs/marketing/` — **`plan.md` there is the
canonical shared plan** (shared with the dush-desktop workstream; shared changes start there and
the desktop ASO/community supplement is updated in the same coordinated change; baseline: branch
`marketing/search-and-growth`, 2026-12-31, until a merge commit exists). This skill is how to
touch the technical surface without breaking the site's rules. Research and engine-specific
facts: `docs/marketing/research.md` (official sources, access dates, primary-text quotes).

## The rules that bind everything

1. **Site rules first** (`AGENTS.md`): no external loads, no root-relative paths, CSP meta with
   the pinned inline-script hash on every page, `referrer no-referrer`, exactly one inline script.
   `npm run check` enforces all of it — run it and quote it after any change.
2. **Absolute URLs carry the subpath.** hreflang, canonical, sitemap `loc` and the robots.txt
   `Sitemap:` line all use `https://andrearr18.github.io/dush-web/…`. Derive the base from the
   home page's own `hreflang="en"` link (that is what `scripts/check.ts` → `siteBase()` does);
   never hardcode a different root.
3. **Drift is a check failure.** `checkSeoFiles()` in `scripts/check.ts` fails when `src/sitemap.xml`
   stops listing exactly the file tree's URLs, when any page's hreflang block disagrees with the
   sitemap **or repeats an hreflang entry**, or when `src/robots.txt` loses its `Sitemap:` line or
   has a `Disallow` whose path covers the site (`/dush-web/`, not only `/`). A new page or
   language means updating the sitemap in the same change.
4. **hreflang stays in HTML.** All 24 pages carry absolute hreflang links (8 languages +
   `x-default`). Google documents HTML links and sitemap alternates as equivalent methods with no
   added benefit for using both — so the sitemap lists plain page URLs, no `xhtml:link`
   alternates. Do not "add" sitemap hreflang.
5. **No `lastmod` today.** Only the privacy pages carry a `<time>` date; an absent `lastmod` is
   better than an inaccurate one. Revisit only if all pages gain reliable dates.
6. **Structured data is a design change, not an edit.** A `SoftwareApplication` JSON-LD block is a
   second inline script: it requires changing `scripts/check.ts` (CSP hash handling for a typed
   `application/ld+json` block) and every page's CSP meta. Plan it as such (see
   `docs/marketing/technical-seo.md` P2); never paste JSON-LD into a page and hope.
7. **Subpath limitations are real.** Per RFC 9309, crawlers fetch robots.txt only at the host
   root, so `/dush-web/robots.txt` is likely unfetched — the mitigation is direct sitemap
   submission in Search Console / Bing Webmaster Tools (`docs/marketing/runbook-search-submission.md`),
   not tricks. IndexNow supports two ownership options (primary text, `research.md`): a key file
   at the host root (recommended), or a key file in a publicly accessible subfolder of the same
   host with an explicit `keyLocation` in each notification. On this project site the subfolder
   path (`/dush-web/<key>.txt` + `keyLocation`) is plausible but owner-tested, not guaranteed —
   never promise it works; the runbook has the test-and-fallback procedure.
7b. **Verification methods must pass the gate** (tested 2026-12-31): Google's **HTML meta-tag**
   method passes when the tag is added to all eight home-page heads in one change; the HTML-file
   method (`google….html` in `src/`) **fails** `npm run check` because every `.html` is checked
   for the theme toggle, CSP meta and single inline script — do not add an exclusion, use the
   meta-tag method. Bing's `BingSiteAuth.xml` passes the gate and deploys via the build; Bing's
   meta-tag method works like Google's.
8. **Engines differ — verify, don't assume** (`research.md`, primary text fetched 2026-12-31):
   Google and Bing have verification + submission paths; DuckDuckGo/Yahoo/Ecosia/Startpage ride
   on Google/Bing indexes (quotes in `research.md`); Brave keeps an independent index — it
   respects robots.txt disallow for crawling but can still return a disallowed URL unfetched, and
   `noindex` prevents that; its help page documents re-fetch submission but no new-site/sitemap
   submission (whether the form accepts unknown URLs is UNVERIFIED). Mojeek has no submission
   service (dropped after spammy submissions). Backlinks and crawlability are the levers for
   both. Never invent search volumes, rankings or indexing guarantees; downgrade any claim the
   primary text does not explicitly support.
9. **Copy and design go through their own skills.** Any metadata text (titles, descriptions) is
   copy: `dush-web-copy-voice`, eight languages in the same change. Visual social cards:
   `dush-web-design`. Strategy and keywords: `dush-marketing` + `docs/marketing/keywords.csv`.
10. **Agent/owner boundary.** Verification, submission and indexing requests are owner actions in
    the owner's accounts; the runbook tells the owner exactly what to click. An agent prepares
    files and never touches external accounts.

## Workflows

**Add or change a page.** Update the page in `src/` + seven language folders (copy-voice), update
`src/sitemap.xml` in the same change, run `npm run check`. The check fails until sitemap, hreflang
and file tree agree.

**Change metadata (title/description).** All 8 language versions in the same change, absolute
URLs untouched, `npm run check` quoted; wording per `dush-web-copy-voice`.

**Prepare canonical tags or JSON-LD (follow-ups).** Read `docs/marketing/technical-seo.md`
(P1/P2) first: canonical means 24 head edits + a decision on `…/index.html` vs directory form;
JSON-LD means a `check.ts`/CSP design change. Both need owner sign-off before implementation.

**Guide the owner through submission.** Use `docs/marketing/runbook-search-submission.md`
phases A–D verbatim; record dates and **technical indexing diagnostics only** (verification,
sitemap status, URL Inspection / Page indexing status) in `docs/marketing/channels.csv` /
`metrics.csv` — never performance/traffic reports (`docs/marketing/measurement.md`: the
repository's no-analytics principle prohibits them, including "aggregate"/"opt-in" data).

**Research an engine or SEO claim.** Official documentation first; record URL + access date in
`docs/marketing/research.md` with a verified / hypothesis / unknown label.

## Before saying you're done

- `npm run check` passes, quoted (it now covers sitemap/hreflang/robots drift).
- No root-relative or wrong-root absolute URL introduced anywhere.
- No invented volume/ranking/indexing claim; sources recorded in `research.md`.
- No external account touched; owner steps left as clear runbook actions.
