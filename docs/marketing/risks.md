# Risk register and explicit next actions

## Risks

| # | Risk | Likelihood / impact | Mitigation |
|---|---|---|---|
| R1 | robots.txt under `/dush-web/` is never fetched (RFC 9309 host-root rule), so its `Sitemap:` line does nothing | High / medium | Submit the sitemap directly in Search Console + Bing Webmaster Tools (runbook); keep the file for a future custom domain; P3 domain evaluation |
| R2 | IndexNow subfolder key file + `keyLocation` is protocol-supported but untested on this host; a participant may not honor it | Medium / low | Owner tests one URL first (runbook phase B step 5); root key file recommended if the account can host one; fall back to Bing WMT URL submission (covers Bing/Yahoo) |
| R3 | JSON-LD structured data is blocked by the one-inline-script CSP rule; a rushed edit breaks the gate | Medium / medium | Treat as P2 design change to `check.ts` + CSP metas, never a quick copy-paste; `technical-seo.md` limitation 3 |
| R4 | Acquisition copy drifts into cleaning/deleting promises (the category's default voice) | Medium / high | `positioning.md` wording rules; `dush-web-copy-voice` skill + `tools/copy_scan.py` on every copy change; owner review before publish |
| R5 | Translation drift when content ships in 8 languages | Medium / high | Same-change rule; `npm run check` compares structure, links, dates; sitemap check catches URL drift |
| R6 | Numbers get invented under pressure (volumes, rankings, "results") | Medium / high | UNKNOWN policy in `README.md` + `measurement.md`; every figure needs a dated public observation or displayed technical status — no dashboard readings exist to cite |
| R7 | Pressure to reintroduce analytics dashboards "for measurement" (Search Console performance, App Store Connect, campaign links) | Medium / high | The repository principle prohibits them outright, including "aggregate"/"opt-in" data (`measurement.md`; rejected alternatives in `research.md`); measurement is action logs + indexing diagnostics + dated public-visibility observations only |
| R12 | Wrong verification method breaks the repo gate: a `google….html` file in `src/` fails `npm run check` (every `.html` is checked for theme toggle/CSP/inline script — tested 2026-12-31) | Medium / medium | Use Google's HTML meta-tag method (tested: passes in all eight home-page heads) or Bing's `BingSiteAuth.xml` (tested: passes); no check exclusion for verification files |
| R8 | Community launches backfire (rules violations, reputation) | Low–medium / medium | Read current rules at posting time; contribute first; templates require honesty; owner posts personally |
| R9 | Scope creep: marketing work edits site copy/design/CSP/deploy without need | Medium / medium | This branch changed only `src/robots.txt`, `src/sitemap.xml`, `scripts/check.ts` (additive), `docs/marketing/`, `.agents/skills/`, AGENTS.md skill table; follow-ups are prioritized in `technical-seo.md` |
| R10 | Platform dependency: GitHub Pages subpath limits and App Store rule changes | Low / medium | Quarterly re-check of `research.md` sources; custom-domain option keeps the exit open |
| R11 | The plan presents hypotheses as facts (segments, competitors) | Medium / high | Labels in `research.md`; re-rank only from action logs and dated public-visibility observations; `plan.md` §2 marked as hypotheses |

## Explicit next actions (owner)

1. **Review and merge** branch `marketing/search-and-growth` (push to `main` deploys; the deploy
   runs `npm run check` first).
2. **Run the runbook phase A** — Google Search Console verification (**HTML meta-tag method**;
   the HTML-file method fails the gate, tested), sitemap submission, URL Inspection requests.
   Record dates in `channels.csv`.
3. **Run phase B** — Bing Webmaster Tools (import from GSC if offered; `BingSiteAuth.xml`
   passes the gate, tested), sitemap, URL submission.
4. **Test IndexNow** with a subfolder key file plus explicit `keyLocation` (runbook phase B
   step 5; root key file recommended if hostable); fall back to Bing URL submission if it fails.
5. **Decide canonical tags (P1)** — including the `…/index.html` vs directory-form question;
   if yes, agent implements on all 24 pages in one gated change.
6. **Align App Store metadata** with the dush-desktop workstream (`plan.md` §10, `templates.md` §6).
7. **Start the measurement routine** per `measurement.md`: action-log rows in `metrics.csv` for
   every action, then monthly technical indexing checks and dated public-visibility observations.
   No dashboards are read; keep everything unobserved `UNKNOWN`.
8. **Execute the roadmap** (`roadmap-90-days.md`) week by week; owner does every external action.
9. **Decide the custom-domain question** (P3) when convenient — it removes R1.
10. **At W13**, run the retrospective and re-rank segments/channels/keywords from the recorded
    action logs and public observations.

## Agent boundaries (standing)

- Agents prepare: drafts, briefs, repo changes, check runs, research updates.
- Owners publish: merges, verification, submissions, posts, outreach, App Store Connect metadata
  edits (never its analytics).
- No agent action in this system touches an external account, and no measurement adds anything
  to the site or the app.
