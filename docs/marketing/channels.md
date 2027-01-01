# Channel prioritization

Rationale, effort and risks per channel. The trackable backlog (status, owner, next action) lives
in `channels.csv`. Evidence for engine-specific claims: `research.md`. Priorities follow
`plan.md` §4; re-rank when dated public-visibility observations arrive (`measurement.md`).

## 1. Google + Bing search (priority 1)

- **What:** verify the site in Google Search Console and Bing Webmaster Tools, submit
  `https://andrearr18.github.io/dush-web/sitemap.xml`, request indexing of key URLs, then publish
  content that answers real queries (`keywords.csv`).
- **Why first:** search is the only channel that compounds; the site is already multilingual and
  hreflang-correct; most other engines (DuckDuckGo, Yahoo, Startpage) draw on Google/Bing indexes
  and Ecosia mixes Bing, Google and EUSP, so two verifications cover most of the search surface.
  Brave and Mojeek keep independent indexes with no documented new-site submission — they are
  reached via crawlability and backlinks, not via forms.
- **Effort:** medium upfront (owner verification steps in `runbook-search-submission.md`), low
  ongoing (monthly technical indexing check + dated public-visibility observations —
  `measurement.md`; no performance reports are read).
- **Risks:** robots.txt under the `/dush-web/` subpath is out of spec per RFC 9309 and likely
  unfetched — mitigated by direct sitemap submission; indexing can be slow and is not guaranteed;
  no visibility observations exist yet (UNKNOWN).

## 2. App Store discovery (priority 2)

- **What:** product-page metadata — app name, subtitle, keywords field, screenshots and captions,
  promotional text, What's New — aligned with the dush-desktop workstream (`plan.md` §10).
- **Why:** App Store Search/Browse is a primary public discovery surface; metadata edits are owner
  actions in App Store Connect and need no app release for most fields (verify current field rules
  in App Store Connect help at edit time). Visibility is observed only via dated manual public
  App Store search-presence checks (`measurement.md`).
- **Effort:** low–medium; one alignment session with the desktop workstream, then per-release
  updates.
- **Risks:** Custom Product Pages, Product Page Optimization tests and Apple Ads are **not
  applicable** to this Mac-only app (Apple documents CPP/PPO for iPhone/iPad; Apple Ads setup
  requires an iPhone/iPad app — `research.md`). Per-keyword effects are not separately
  observable. **App Store Connect analytics of any kind are prohibited** by the repository's
  no-analytics principle (`measurement.md`; rejected alternatives in `research.md`) — the only
  App Store visibility signal is dated manual public search-presence observation.

## 3. Developer communities (priority 3)

- **What:** Show HN (title starts "Show HN", product must exist and be tryable —
  news.ycombinator.com/showhn.html), relevant subreddits (check each community's current
  self-promotion rules at posting time), Mastodon tech circles, Codeberg/Homebrew release notes.
- **Why:** segment 1 (developers) is the top priority and these are its native channels; the CLI
  being open source (MIT) gives an honest story.
- **Effort:** low per post; one-shot attention spikes.
- **Risks:** community rules and reputation — contribute before asking; a failed launch is
  visible; never astroturf or post from sockpuppet accounts.

## 4. Owned content (priority 4)

- **What:** guides in all eight languages from `keywords.csv` (developer caches first), published
  as new pages under `src/` + seven language folders, gated by `npm run check` and written under
  `dush-web-copy-voice`.
- **Why:** content is the fuel for channel 1 and the proof for segments 1–3; the eight-language
  site is already built for it.
- **Effort:** high per piece (English + seven translations, structure-identical).
- **Risks:** copy-voice violations (cleaning promises) — mitigated by the skill and
  `tools/copy_scan.py`; translation drift — mitigated by the check; scope: new pages need the
  theme toggle, CSP meta, hreflang block and sitemap update in the same change.

## 5. Directories and lists (priority 5)

- **What:** AlternativeTo, MacUpdate, Product Hunt, "best disk analyzer" listicles (outreach,
  channel 6).
- **Why:** they capture comparison intent ("X alternative") and give backlinks, which also help
  Brave/Mojeek discovery.
- **Effort:** low; manual submissions with owner accounts.
- **Risks:** stale listings; some sites require claimed profiles; no guarantee of inclusion.

## 6. Press and blogger outreach (priority 6)

- **What:** selective, personal pitches to Mac press and bloggers (MacStories, 9to5Mac, The Sweet
  Setup and similar — verify current submission contacts at send time) using `templates.md`.
- **Why:** credibility and backlinks for a privacy-respecting, read-only tool is a genuine story.
- **Effort:** medium; low hit rate expected.
- **Risks:** overclaiming in pitches (same wording rules apply); spamming damages reputation —
  small, relevant lists only.

## 7. CLI-native channels (priority 7, secondary)

- **What:** Codeberg releases, Homebrew formula updates, terminal-focused communities.
- **Why:** serves segment 5 and anchors credibility for segments 1–3.
- **Effort:** low; rides on releases.
- **Risks:** small audience on its own; never call the Mac app open source here either.

## Channels deliberately not used

- **Paid search / Apple Ads:** not applicable — Apple Ads setup requires an iPhone/iPad app on
  the App Store (Apple primary text, `research.md`); dush for Mac is Mac-only. Also out of scope
  for this plan (owner decision if the product line ever changes); would sit oddly with the
  no-tracking brand.
- **Analytics-driven retargeting, pixels, affiliate tracking:** prohibited by the product
  contract and `measurement.md`.
- **All analytics dashboards and reports** (Search Console/Bing performance data, App Store
  Connect App Analytics / Sales and Trends / campaign links / download or source metrics), rank
  trackers, UTM/campaign attribution, engagement metrics, review-theme profiling: prohibited by
  the repository's no-analytics principle — including "aggregate" or "opt-in" data
  (`measurement.md`; rejected alternatives in `research.md`).
- **"Cleaner" keyword campaigns:** prohibited by the product contract — dush never promises
  cleaning, optimizing or freeing space.
