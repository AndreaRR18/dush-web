# Technical SEO audit and prioritized fixes

Audit date: 2026-12-31, against the site as it stands on branch `marketing/search-and-growth`.
Site: https://andrearr18.github.io/dush-web/ — a static GitHub Pages **project** site served
under the subpath `/dush-web/`. 24 HTML pages: `index.html`, `support.html`, `privacy.html` in
English plus `src/{de,es,fr,it,nl,pl,pt}/`. Sources for external claims: `research.md`.

## Current state (verified by reading the repo)

| Item | State | Evidence |
|---|---|---|
| Titles | Present on all pages, localized | `<title>` in every page |
| Meta descriptions | Present on all pages, localized | `<meta name="description">` in every page |
| hreflang | Present on all 24 pages: absolute URLs, 8 languages + `x-default`, matching the file tree | `<!-- hreflang:start -->` blocks; now also enforced by `scripts/check.ts` |
| Sitemap | **Added on this branch**: `src/sitemap.xml`, 24 URLs, no `xhtml:link` alternates (HTML hreflang already covers localization; Google documents the methods as equivalent — using both gives no additional benefit), no `lastmod` (only the privacy pages carry a `<time>` date; an absent `lastmod` is better than an inaccurate one) | `src/sitemap.xml`; Google sitemap docs |
| robots.txt | **Added on this branch**: `src/robots.txt`, `User-agent: *`, `Allow: /`, `Sitemap:` line with the full subpath URL | `src/robots.txt` |
| Drift protection | **Added on this branch**: `checkSeoFiles()` in `scripts/check.ts` fails when the sitemap, any page's hreflang block, or the file tree disagree, and when robots.txt loses its `Sitemap:` line or blocks the whole site | `scripts/check.ts` |
| Canonical tags | **Absent** on all pages | grep: no `rel="canonical"` |
| Structured data | **Absent** | grep: no `application/ld+json` |
| Open Graph / social cards | **Absent** | grep: no `og:` properties |
| External requests | None: no CDN, fonts, analytics or embeds; CSP `default-src 'none'` meta on every page; `referrer no-referrer` | `scripts/check.ts` enforces this |
| JavaScript | Not required to read any page; TS only adds behavior | `AGENTS.md` code style |
| Duplicate URL forms | Both `/dush-web/` and `/dush-web/index.html` serve the same home page (and likewise for other pages); without canonical tags search engines choose | GitHub Pages behavior; **hypothesis** about engine handling — no observation data exists |

## Known limitations

1. **robots.txt under a subpath.** Per RFC 9309, crawlers fetch `robots.txt` only at the host
   root. `https://andrearr18.github.io/dush-web/robots.txt` is therefore likely never fetched by
   compliant crawlers, and its `Sitemap:` line with it. **Mitigation (in the runbook):** submit
   the sitemap URL directly in Google Search Console and Bing Webmaster Tools — sitemap submission
   does not depend on robots.txt. The file stays in the repo: it is correct the day the site moves
   to a custom domain or a root-hosted site, and harmless meanwhile. Whether the owner's account
   also serves a root site at `https://andrearr18.github.io/` (where a root robots.txt could
   live) is **UNKNOWN**.
2. **IndexNow key file.** The protocol supports two ownership options (`research.md`, primary
   text): a key file at the host root (recommended), or a key file in a publicly accessible
   subfolder of the same host with an explicit `keyLocation` in each notification. On this
   project site the subfolder path — `https://andrearr18.github.io/dush-web/<key>.txt` plus
   `keyLocation` — is plausible but **owner-tested, not guaranteed**; if it fails, Bing Webmaster
   Tools' own URL submission covers Bing and Yahoo, and IndexNow's other participants (Naver,
   Seznam.cz, Yandex, Yep) are low priority for this audience. See runbook phase B step 5.
3. **JSON-LD vs the CSP rule.** The site allows exactly one inline script (the stored-theme
   script, hash-pinned in the CSP meta). A `SoftwareApplication` JSON-LD block would be a second
   inline script: it requires a deliberate change to `scripts/check.ts` (policy hash handling for a
   typed `application/ld+json` block) and to every page's CSP meta. That is a design decision, not
   a quick edit — hence P2, not done on this branch.

## Prioritized fixes

| Priority | Fix | Where | Notes |
|---|---|---|---|
| P0 — **done on this branch** | `src/sitemap.xml` + `src/robots.txt` + drift validation in `scripts/check.ts` | `src/`, `scripts/check.ts` | `npm run check` passes; the new rule was proven to catch an extra sitemap URL and a wrong hreflang target |
| P1 | Owner verification in Google Search Console + Bing Webmaster Tools, sitemap submission, URL Inspection requests for key pages | external (owner) | `runbook-search-submission.md`. Tested 2026-12-31 against the gate: Google **meta-tag** method passes (tag added to all eight home-page heads); the HTML-file method (`google….html` in `src/`) **fails** the gate (every `.html` is checked for theme toggle/CSP/inline script) — do not use it, no exclusion added; Bing's `BingSiteAuth.xml` **passes** the gate and deploys via the build |
| P1 | Canonical tags on all 24 pages: one self-referencing absolute `<link rel="canonical">` per page, matching its hreflang URL | all HTML pages | Needs `dush-web-copy-voice` (head changes in 8 languages) and a check extension; also resolves the duplicate-URL-forms question — decide whether the canonical form is `…/index.html` (matches today's hreflang) or the directory form `…/` (requires changing hreflang + sitemap together) |
| P2 | `SoftwareApplication` JSON-LD on the home pages (name, operatingSystem macOS 26+, applicationCategory, offers price 0, inLanguage) | home pages + `check.ts` + CSP metas | Blocked by limitation 3; design the check change first; Google docs: `research.md` |
| P2 | Open Graph / Twitter card meta on all pages (absolute image URL under the same site) | all HTML pages | Self-hosted image only; no external loads; check treats meta content as inert, but verify |
| P3 | Custom domain evaluation | owner decision | Removes limitation 1 (robots.txt at root) and the duplicate-form question becomes a redirect decision; long-term |
| P3 | `lastmod` in the sitemap | `src/sitemap.xml` | Only if all pages gain reliable `<time>` dates; today only privacy pages have them |

## What was deliberately not changed on this branch

Site copy, translations, design, CSP, deployment configuration, and every HTML file. The only
`src/` additions are `robots.txt` and `sitemap.xml`; the only script change is the additive
`checkSeoFiles()` rule. Canonical tags, structured data and social cards are documented above as
follow-ups because they touch all 24 pages and (for JSON-LD) the CSP gate.
