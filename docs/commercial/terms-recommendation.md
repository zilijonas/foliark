# Foliark commercial terms: recommendation (NEW-142)

Status: **recommendation for the owner, not an offer.** Nothing here is approved, priced or binding. Evidence date 2026-12-22. Not legal advice; every contract artefact needs legal review and the owner's signature (see `agreement-drafts.md`).

## Fixed starting points (already owner-approved, NEW-72/73)
- Public licence stays `AGPL-3.0-only`. No change proposed.
- Commercial use that cannot meet the AGPL needs a **separate written agreement** from the copyright holder (`COMMERCIAL-LICENSING.md`). No prices, support promise, warranty or general grant exist today.
- No outside code contributions, so the owner holds the copyright and can relicense.
- HDDN: perpetual, royalty-free, closed-source permission for the owner's own application only. It is not extended to anyone else and is preserved untouched by anything below.

## Maturity (what a buyer can rely on)
0.3.3 on npm, 1 documented production consumer (the owner's HDDN), 0 external customers, 0 stars, ~136 npm downloads/week (install events, not demand). Strength: typed refusals, no silent fallback, independent oracles, offline Rust/WASM. Limits are listed in `docs/support-matrix.md` (no RTL/CJK edit, no JPX/JBIG2/CCITT redaction, real-device evidence only via HDDN 0.1.4 reports). **No redaction-compliance or fitness guarantee may be claimed.**

## Target buyer (hypothesis, to be tested by inquiries)
Small and mid-size software vendors that ship a **closed-source** product (web, desktop wrapper or mobile webview) and need in-browser or on-device PDF redaction/sanitising without sending documents to a server: legal-tech, health/finance/insurance document tools, public-sector vendors. Why they buy a licence: they cannot publish their application source under the AGPL. Why Foliark over incumbents: headless, offline, verifiable privacy contract. Segments come from competitor pages (NEW-140), not from observed demand.

Not a target: buyers who need a viewer UI, OCR, signatures or forms (Nutrient/Apryse sell those), and anyone who can comply with the AGPL (they should use the AGPL build free).

## Eligible for a manual quote (no self-serve checkout)
| Tier (working name) | Fits | Notes |
|---|---|---|
| A. Evaluation | one team, time-boxed, non-production | free or nominal; no support; owner discretion; terminates automatically |
| B. Single product | one closed-source product, one legal entity | the default quote |
| C. Multi-product / OEM | several products or redistribution to end customers beyond one product | quote only; needs owner decision on sublicensing |

Ineligible without a new owner decision: resale of Foliark as a standalone SDK, exclusive rights, source-code escrow, uncapped liability, any warranty on redaction results, rights over the owner's HDDN permission, field-of-use that is illegal or sanctioned.

## Pricing assumptions (scenarios, **not prices**)
Market anchors: Apryse entry packages "from $1,500/yr", Nutrient and Artifex quote-only (annual subscription; Artifex also per-copy OEM). Foliark has far lower reach and no third-party references, so it cannot price at incumbent level. Scenario ranges for the owner to choose between, all unapproved:
- **Low (traction-first):** flat annual fee per product, a small fraction of the Apryse entry point, in exchange for a named reference and feedback.
- **Mid:** flat annual fee per product at or below the Apryse entry point; support priced in.
- **High (premium/assurance):** adds a named contact and a fixed response target; only after more production evidence.
Quote variables: number of products, distribution model (SaaS-hosted vs shipped to end users), term (1 or 3 years), support level. Structure preference: annual term licence over perpetual, because it funds maintenance and matches market practice. The owner sets actual figures; none may be quoted before that decision.

## Support, maintenance and upgrade rights (proposed defaults)
- **Scope:** integration questions and defect reports on the supported matrix for the current minor version and the previous one. Not included: custom features, bespoke fixes, consulting, legal/compliance advice, unsupported matrix items.
- **Response targets:** best-effort business-day acknowledgement (suggest 2 business days) by default. A numeric SLA, uptime or resolution-time promise is **not** recommended: one maintainer, no on-call, and `SECURITY.md` states no advisory SLA. If a buyer insists, it is an owner-decision add-on.
- **Maintenance:** security and correctness fixes for the supported minors during the term. Security reports follow `SECURITY.md` (private reporting enabled).
- **Upgrades:** all releases published during the term are included; on expiry the licensee may keep the last version received **only if** the owner chooses perpetual-for-received-versions (open decision, default: term-limited).
- **No warranty** on output correctness; typed refusals are a design feature, not a guarantee.

## AGPL vs commercial split
| | AGPL-3.0-only (public) | Commercial (written agreement) |
|---|---|---|
| Cost | free | quoted |
| Closed-source embed | not permitted (copyleft incl. network use) | permitted per agreement |
| Source offer / notices | required | notices still required (below) |
| Support | none promised | per agreement |
| Warranty | none | none by default |
| Applies to | everyone | named licensee, named product(s), term |
The commercial licence is non-exclusive and covers only code the owner holds copyright in.

## Attribution and dependency notices (must survive in every commercial delivery)
- 14 Foxit Base-14 fonts: BSD-style notice (`LICENSE_FOXIT`); the licensee must keep it with any redistribution of the fonts.
- hayro 0.8 fork (Apache-2.0/MIT): retain licence headers and `patches/hayro/README.md` provenance.
- ~94 permissive Rust crates: `THIRD_PARTY_NOTICES.md` and `NOTICE` ship in the package and must be redistributed.
- The commercial licence cannot relicense third-party code; it must say so.

## Preserved HDDN rights
HDDN permission (2026-10-22) is unaffected: no commercial agreement may reference, limit, or fold it in; do not describe HDDN as a paying customer.

## Open owner decisions (nothing proceeds without them)
1. Price scenario and currency; whether any figure is ever published. 2. Perpetual-for-received-versions or term-only. 3. Tier C / sublicensing. 4. Reference-customer discount. 5. Governing law and counsel. 6. Which public claims (see `agreement-drafts.md` §Claims).
