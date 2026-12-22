# Foliark nonbinding agreement drafts and gates (NEW-142)

**DRAFT. NOT LEGAL ADVICE. NOT AN OFFER. NOT BINDING.** These are working skeletons for counsel and the owner. Nothing here is in force, none may be sent to a third party until counsel has reviewed it and the owner has approved the send, and it does not change the `AGPL-3.0-only` public licence. Bracketed items are blanks the owner or counsel must fill.

---
## Draft A: Evaluation letter (DRAFT)
1. Licensor: Linas Jonas Zilinskas ("Licensor"). Evaluator: [legal entity].
2. Licensor permits Evaluator to use Foliark version [x.y.z] internally for evaluation from [date] to [date], non-production, no redistribution, no customer data of third parties.
3. No support, no warranty, provided "as is". Either party may end the evaluation at any time.
4. After the period, Evaluator stops using the software or complies with AGPL-3.0-only or signs a separate commercial licence. No obligation to buy.
5. Third-party components remain under their own notices (Foxit fonts, hayro, listed crates).
6. [Governing law, jurisdiction: counsel.]

## Draft B: Commercial licence, single product (DRAFT)
1. **Parties:** Linas Jonas Zilinskas ("Licensor"); [Licensee legal entity].
2. **Grant:** non-exclusive, non-transferable, [term] licence to use, embed and distribute Foliark [version range], including compiled JavaScript/WASM, inside the Licensee product [name] (closed source permitted), to end users of that product. Rights are limited to code in which Licensor holds the copyright.
3. **Excluded:** standalone resale or sublicensing of the SDK, other products, competing SDK use, use in violation of law or sanctions, any right not expressly granted. [Tier C / sublicensing: owner decision.]
4. **Third-party material:** Foxit Base-14 fonts, the hayro fork and other crates stay under their own licences; Licensee keeps `NOTICE`, `THIRD_PARTY_NOTICES.md`, `LICENSE_FOXIT` with every redistribution. This agreement grants no third-party rights.
5. **Fees:** [amount, currency, billing, taxes: owner/counsel]. No fee is set by this draft.
6. **Support and maintenance:** acknowledgement of reports within [2] business days; fixes for current and previous minor releases during the term; releases published during the term included; no custom work. No uptime, resolution-time or availability commitment [unless owner adds one].
7. **Versions after term:** [owner decision: licence ends / continues for versions received before expiry].
8. **No warranty:** software provided "as is"; Licensor does not warrant that redaction, sanitising or editing output meets any legal, regulatory or compliance requirement; Licensee remains responsible for verifying output for its use case. [Counsel: wording and any liability cap.]
9. **Liability, indemnity, IP infringement:** [counsel only].
10. **Confidentiality and security reports:** private channel per `SECURITY.md`; no document content shared with Licensor unless Licensee chooses.
11. **Term, termination:** [term]; breach and notice [counsel]; on termination Licensee stops distributing new copies; existing end-user copies [counsel].
12. **HDDN carve-out:** nothing in this agreement affects the separate permission granted for the HDDN application on 2026-10-22.
13. **AGPL:** nothing alters the public AGPL-3.0-only licence for others; Licensee's alternative is compliance with it.
14. **Entire agreement, governing law, signatures:** [counsel; owner signs].

## Draft C: Order form (DRAFT)
Licensee, product, tier, term start/end, version range, fee, support level, signatory fields: all blank. References Draft B.

---
## Scope gates
- In scope of this card: drafts, workflow, recommendation. **Out of scope:** sending anything, prices, signing, changing `LICENSING.md`/`COMMERCIAL-LICENSING.md`, publishing a pricing page.

## Claims gate (what may and may not be said publicly or to a buyer)
| Allowed (evidenced) | Not allowed |
|---|---|
| AGPL-3.0-only with separate commercial licence available by written agreement | "enterprise ready", "certified", "compliant with GDPR/HIPAA/..." |
| Typed refusals, no silent fallback; outputs checked by independent oracles | "guaranteed/unrecoverable redaction", "safer than" named competitors (untested) |
| One documented production consumer (owner's own HDDN) | customer counts, logos, "trusted by" |
| Offline Rust/WASM, no runtime npm dependencies | support SLA, uptime, 24/7, exclusivity |
| Support matrix limits as written | mobile/Safari claims beyond `docs/support-matrix.md` |
Competitor statements need a dated primary source; EmbedPDF redaction is destructive per its docs (NEW-140 correction).

## Legal-review gate (counsel before any send)
Licence grant wording and AGPL interaction; warranty disclaimer enforceability; liability cap and indemnity; governing law and jurisdiction; export/sanctions; tax and invoicing; data protection (no customer documents expected, confirm); third-party licence flow-down (Foxit BSD-style, hayro Apache/MIT); whether the owner contracts personally or via an entity; consumer vs business buyer.

## Owner signature gate
Owner must personally: approve price scenario and any figure; approve each outbound send; approve and sign every agreement; decide perpetual vs term-only, Tier C, reference discounts, any SLA. Agents never sign or accept red-lines.

## Evidence status
Maturity: 0.3.3, 1 owner-run production consumer, 0 external customers; no inbound inquiry on record. Re-measure 2027-01-21 (NEW-140). Do not claim commercial readiness until counsel review and owner decisions above are recorded.
