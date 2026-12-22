# Commercial site and sales handoff (NEW-143)

Site: https://zilijonas.github.io/foliark/ (GitHub Pages from `site/`, workflow `.github/workflows/pages.yml`). Static files, no build step. The engine served is the published npm package `@zilijonas/foliark@0.3.3`, fetched by exact version and checked against the sha256 in `docs/release/candidate.md` before deploy; `/sdk/package.json` shows the served version, and the demo page prints it.

## Updating the served version
Change `SDK_VERSION` and `SDK_SHA256` in `pages.yml` and the `v0.3.3` strings in `site/*.html` together (the workflow fails if they disagree), then push to `main`.

## Inquiry handoff
The licensing page links to the GitHub issue form `.github/ISSUE_TEMPLATE/commercial-inquiry.yml` (public, nonbinding, label `commercial-inquiry`). No form handler, no stored data. When one arrives, the owner follows `quotation-workflow.md`: read, fit check, move to a private channel, quote only from an owner-approved scenario. Agents may draft replies but never send, quote or sign.

## Not done / limits
- No analytics: GitHub Pages offers none. Aggregate traffic is visible to the owner in the repository's Insights. Adding a cookieless counter needs an account/token decision.
- No custom domain (a domain is a spend decision).
- Real phones are untested; the site was checked at a 390 px viewport in Chromium only.
- No prices and no offer anywhere on the site.

## Rollback
Disable Pages (Settings > Pages) or revert the merge commit and push; the previous deployment is replaced by the next workflow run.
