# Foliark commercial inquiry-to-support workflow (NEW-142)

Status: **internal process proposal.** Describes how the owner (or an agent acting for the owner) would handle a commercial inquiry. No message has been sent and none may be sent by following this document alone: every outbound step below is an owner gate. Not legal advice.

```mermaid
flowchart LR
  I[Inquiry] --> F[Fit check] --> Q[Quote] --> A[Agreement] --> D[Delivery] --> S[Support]
  F -.refuse.-> X[Decline or point to AGPL]
  Q -.expire.-> X
  A -.not signed.-> X
```

Intake channel today: GitHub (`COMMERCIAL-LICENSING.md`). Private material never goes in public issues; move to a private channel the owner chooses.

## 1. Inquiry
- Record: date, requester organisation, contact, intended product, distribution model, timeline. No document content or customer data.
- Reply (owner only): acknowledge within 2 business days; offer the fit questions. Never state a price at this step.
- Failure boundary: anonymous, sanctioned, or abusive requests, or requests to see private documents: no reply or decline; log the reason.

## 2. Fit check (owner decides)
Checklist, all must pass:
1. Can the buyer comply with AGPL-3.0-only instead? If yes, say so and point to the public licence (this is the honest default, not a lost sale).
2. Use is inside the supported matrix (`docs/support-matrix.md`); unsupported items (RTL/CJK edit, JPX/JBIG2/CCITT redaction, forms without appearance, signed input under refuse policy) are disclosed in writing.
3. Buyer needs a headless SDK, not a viewer/OCR/signature suite.
4. Tier A, B or C (see `terms-recommendation.md`); C or any excluded item needs an explicit owner decision.
5. Buyer does not expect a redaction/compliance guarantee, uptime SLA or exclusivity.
6. Not the HDDN permission: nothing is offered under it.
Failure boundary: any "no" to 2, 3 or 5 ends the process with a written decline or a reduced-scope proposal. Never promise a feature to close a deal.

## 3. Quote (needs owner-approved price scenario)
- Inputs: tier, number of products, distribution model, term, support level.
- Output: one page quote marked "non-binding, valid 30 days" (validity is a suggestion), attaching the draft terms. Figures come only from an owner decision; until then the process stops here.
- Failure boundary: quote expires unsigned = closed; a changed scope = new quote. No discounts, bundles or reference-customer deals without owner approval.

## 4. Agreement
- Start from `agreement-drafts.md`; counsel reviews any version sent out; owner signs. Buyer red-lines are logged, not accepted by agents.
- Required clauses stay: non-exclusive, named product/entity/term, notices for Foxit fonts / hayro / third-party crates, no warranty on output, support scope, no change to the public AGPL licence.
- Failure boundary: unsigned, unreviewed or modified-by-buyer agreements are not in force; no delivery or support starts before signature on both sides. Liability caps, indemnity, governing law: counsel only.

## 5. Delivery
- Deliver the released npm version (`@zilijonas/foliark`, tagged `v<version>`) plus the commercial licence file; no private fork unless the owner agrees in writing. Include `NOTICE`, `THIRD_PARTY_NOTICES.md`, `LICENSE_FOXIT`.
- Verify before handoff: the package hash matches `docs/release/candidate.md`; clean typed install works (as in NEW-141).
- Record: licensee, version, date, term end, in the owner's private contract log (not in the public repo).
- Failure boundary: a defect found on delivery goes through the normal release process; no unreleased patch is handed over ad hoc.

## 6. Support
- Intake: private channel; security reports per `SECURITY.md`.
- Scope and targets as in `terms-recommendation.md`: acknowledge in 2 business days, current and previous minor, no output warranty.
- Out of scope: custom work, consulting, legal advice, unsupported matrix items; offer a separate quote if wanted.
- Renewal: owner reminder 60 days before term end (suggestion). Non-renewal: licence ends per agreement; AGPL remains available.
- Failure boundaries: a reported privacy defect (recoverable content in an export) is treated as critical per `AGENTS.md` hard rules and fixed through a normal release, with no promise on timing; a dispute or breach goes to the owner and counsel, never to an agent.

## Gates summary
Every outward send, quote figure, signature and legal term is an owner or counsel gate. Agents may draft and log; they may not send, quote a price, sign or promise.
