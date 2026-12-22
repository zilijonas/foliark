<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logo-dark.svg">
    <img src="logo.svg" alt="Foliark" width="360">
  </picture>
</p>

<p align="center"><b>A headless PDF engine in Rust and WebAssembly. Extract, search, render, edit, redact and sanitize PDFs in the browser. The document never leaves the device.</b></p>

> **Status:** [`@zilijonas/foliark`](https://www.npmjs.com/package/@zilijonas/foliark) 0.3.3 is the latest on npm (tag `v0.3.3`; 0.3.0 is deprecated); 0.1.2 to 0.1.4 read, edit and redact PDFs written by iOS (Quartz) and Word that showed no text, `<?>` in the editor, refused edits or a refused redaction on pages with combining marks; 0.1.4 also stops edits from erasing untouched glyphs in Word PDFs and keeps a paragraph's heading and body styles inside the margin; 0.1.4 keeps inline bold, italic, size and colour of unchanged words and reports a paragraph's style segments; 0.1.5 gives text retyped over a selection one look; 0.1.6 lets a one-line paragraph use the room beside it and keeps the editor face to what the page drew; 0.2.0 adds the opt-in `links: 'keep'` export policy; 0.3.0 widens an edit's limits from page evidence, adds the opt-in `reflow: 'pushDown'` for edits that need more lines, the opt-in `metadata: 'keep'` export policy and more default font-match families; 0.3.1 refuses push-down over a scanned or image background with `reflowBackground` and strips invisible characters from kept metadata; 0.3.2 makes a file Foliark saved editable and redactable again and removes the space glyphs of removed words; 0.3.3 keeps the edge of right-aligned and centered text when it is edited and stops an edit a hair too wide from wrapping a word to a new line). Licensed AGPL-3.0-only plus separate commercial licensing (see [License](#license)). Exact bytes and checks: [docs/release/candidate.md](docs/release/candidate.md). Real phones and tablets are not yet tested (see the support matrix).

Foliark is a TypeScript SDK (`@zilijonas/foliark`) over a Rust engine compiled to WebAssembly. It runs in a worker, fetches only its own
static assets (`.wasm`, worker script and, when a document needs them, the bundled CMaps), and refuses what it cannot do safely with a typed `FoliarkError` instead of degrading quietly.

## Why I built it

I run HDDN ([hddn.app](https://hddn.app)), a PDF redaction tool that works entirely in the browser. It used PyMuPDF compiled into Pyodide. That worked, but the engine was a 30 MB download, it took about 1.6 seconds just to start, and it kept missing things I needed.

So I wrote a replacement from scratch: a Rust engine compiled to WebAssembly, built on the [hayro](https://github.com/LaurenzV/hayro) PDF crates. It starts in 19 ms, downloads about 2.2 MB gzipped, and the export is rebuilt from an allowlist, so the file is built to carry nothing you removed. HDDN runs on it now.

Foliark is not a fork, port or modified version of PyMuPDF or MuPDF, and contains none of their code. It is not affiliated with or endorsed by Artifex, whose products those are.

Numbers are medians in Chromium 151 on an Apple M4, served from localhost, same input files for both engines, from [docs/performance/comparison.md](docs/performance/comparison.md) (WebKit 26.5 shows the same pattern):

| | HDDN on PyMuPDF + Pyodide | Foliark SDK |
|---|---|---|
| Cold start, bytes downloaded | 1,596 ms, 30.4 MB | 19 ms, 5.4 MB (2.2 MB gzip as shipped) |
| Open + extract + render every page (30 pages) | 1,001 ms | 223 ms |
| Paragraph edit apply (30 pages) | 1,004 ms | 69 ms |
| Native export with 10 redaction regions (30 pages) | 399 ms | 249 ms |
| Image-only export at 2x (30 pages) | 4,132 ms | 1,029 ms |
| Wasm linear memory after all operations | 249.7 MB | 74.8 MB |
| Native export size (keyword redaction, 30 pages) | 28,747 B | 27,500 B |

How to read them:
- Not like-for-like everywhere: HDDN's render time includes PNG encoding, the SDK returns raw RGBA, and the two raster exports use different rasterizers.
- One exception where Foliark is **not** faster: first render of a progressive-JPEG RGB scan at scale 1.35 (82.5 ms against 76 ms). JPEG entropy decoding dominates and has no scaled decode upstream.
  Every other scan type tested is 1.3x to 21x faster (1.3x to 5.7x at scale 1.35), and a repeat render of a page takes 1 to 2 ms.
- Privacy: native export is a rebuilt, allowlisted file (no incremental updates, metadata, attachments, scripts or orphan objects), checked by independent oracles.
  HDDN on Foliark passes 25 of 25 browser end-to-end cases in Chromium, Firefox and WebKit, with zero requests to the retired engine
  ([docs/integration/hddn-acceptance.md](docs/integration/hddn-acceptance.md)).
- All of this is synthetic fixtures on one machine. Phones are not measured.

## Features

| Supported | Refused with a typed code (not a silent fallback) | Not established |
|---|---|---|
| Open, including RC4 and AES encrypted input (output is never encrypted) | Repaired or truncated files (`REPAIRED_PDF`, unless `allowRepaired`) | Real iPhone, iPad, Android and Safari |
| Text extraction, search, hit test, selection | Limits exceeded: 64 MiB, 1000 pages, 50 Mpx (`LIMIT_EXCEEDED`) | Paragraph editing of CJK text |
| Page render to RGBA, with warnings | Text or images inside tiling-pattern cells (`REDACT_PATTERN_UNSUPPORTED`) | JPX, JBIG2 and CCITT payload redaction |
| Paragraph edit (horizontal, unrotated, left-to-right text) | Soft-mask groups under a redaction, XFA, unevaluable optional content | Real-world document sets beyond the 80 test files |
| Redaction of text, images, vectors and forms | Forms without an appearance (`FORM_APPEARANCE_MISSING`) | Retained CFF and Type1 glyph inventories (disclosed in the report) |
| Native export: sanitized rewrite, with a report of what was removed | Signed input when the policy says `refuse` (`SIGNED_INPUT`) | |
| Image-only export with redactions burned in (needs consent) | Image-only export when a page cannot render completely (`RENDER_INCOMPLETE`) | |
| Cancellation (`AbortSignal`), worker hang recovery | Redaction or edit of text in mixed-length CJK encodings such as RKSJ, EUC and UTF-16 (`FONT_UNSUPPORTED`) | CJK glyphs of fonts the file does not embed (drawn missing) |
| Extract and render with 63 bundled predefined CMaps (legacy CJK), when you serve them; redaction of two-byte `Uni*-UCS2` text | A missing or corrupt CMap file (`ASSET_LOAD_FAILED` at open) | |

The full matrix, each row with its evidence, is [docs/support-matrix.md](docs/support-matrix.md).

## Quick start

Install the exact version from npm, or build the tarball from the matching source tag `v0.3.3` ([docs/deployment.md](docs/deployment.md) covers hosting, CSP and offline use):

```sh
npm install @zilijonas/foliark@0.3.3 --save-exact
# or from source:
scripts/build-wasm.sh && pnpm build:sdk && tests/package-consumers/pack.sh dist-pkg
npm install ./dist-pkg/zilijonas-foliark-0.3.3.tgz
```

**Hosting the CMaps:** the package ships 63 predefined CMaps in `cmaps/`, fetched only when a document needs them: a same-origin `GET` by file name with no body, so no document bytes are sent. A missing or corrupt file fails `open` with `ASSET_LOAD_FAILED`; a CMap name outside the predefined set gives a `CMAP_MISSING` render warning. With the plain static layout the worker finds them at `../cmaps/` from its own URL. A bundler does not copy them: copy the folder yourself and set `cmapsUrl` to it. For prepared offline use, precache them with your other assets. See [docs/deployment.md](docs/deployment.md) and the [support matrix](docs/support-matrix.md).

Start the engine in its own worker (both URLs are explicit, nothing is fetched until you call it):

```ts
import { createFoliark } from "@zilijonas/foliark";
import wasmUrl from "@zilijonas/foliark/wasm?url";                 // Vite; any bundler that yields the final URLs works
import workerUrl from "@zilijonas/foliark/worker?worker&url";

const foliark = await createFoliark({ wasmUrl, workerUrl, limits: { maxPages: 200 } });
const doc = await foliark.open(await file.arrayBuffer());   // the buffer is transferred
const page = await doc.extractText(0);                      // text, words with boxes, styles
const hits = await doc.search("invoice");
const png = await doc.renderPage(0, { scale: 1.5 });        // RGBA pixels, ImageData-compatible

// Redact every hit, then export a sanitized native PDF
await doc.applyChanges({
  baseRevision: doc.revision,
  redactions: hits.map((h, i) => ({ kind: "text", id: `r${i}`, pageIndex: h.pageIndex, start: h.start, end: h.end })),
});
const plan = await doc.prepareExport({ mode: "native" });   // plan.report lists what was removed or flattened
const pdf = await doc.export(plan);                         // Uint8Array, single use
```

If your app already runs its own dedicated worker, use the in-worker entry. Same API and errors, no second worker:

```ts
import { createInlineFoliark } from "@zilijonas/foliark/inline";
const foliark = await createInlineFoliark({ wasmUrl });     // or { wasm: bytesOrModule } to fetch nothing
```

Every failure is a `FoliarkError` with a `code` from the frozen list in [docs/spec/v1.md](docs/spec/v1.md). Editing, image-only export, error handling and limits
are shown in [packages/sdk/README.md](packages/sdk/README.md). A runnable page is in [examples/vanilla](examples/vanilla).

## Architecture

```mermaid
flowchart TD
    app["Your page or worker<br/>createFoliark / createInlineFoliark"] --> sdk
    sdk["packages/sdk<br/>TypeScript client, supervisor (hang watchdog, hard reset), protocol guards, FoliarkError"]
    sdk -- "postMessage, validated envelope, buffers transferred" --> wasm
    wasm["crates/foliark-wasm<br/>wasm-bindgen facade, handle table, bounded stepping"] --> engine
    engine["crates/foliark-engine<br/>reader, interpreter, text, render, edit, redact, sanitize, writer"]
    engine --> text["crates/foliark-text<br/>fonts, shaping, line breaking, subsetting"]
    engine --> hayro["vendor/hayro-*<br/>forked PDF parser and interpreter"]
    model["crates/foliark-model<br/>DTOs, error codes, limits (Rust, generated to TypeScript with ts-rs)"] -.-> engine
    model -.-> sdk
```

The contract is [docs/spec/v1.md](docs/spec/v1.md). It is frozen: changes need an ADR in [docs/adr](docs/adr). Every operation completes or rejects with a typed error, and capability is never inferred from a preview.
No C or C++ PDF engine is in the shipped graph.

## Repository layout

| Path | Contents |
|---|---|
| `crates/foliark-model` | Shared DTOs, error codes, limits, geometry. Source of the generated TypeScript types |
| `crates/foliark-engine` | The engine: reader, interpreter, text and search, render, edits, redaction, sanitizer, writer |
| `crates/foliark-text` | Font registry, paragraph shaping and layout |
| `crates/foliark-wasm` | wasm-bindgen facade |
| `vendor/hayro-syntax`, `vendor/hayro-interpret` | Forked parser and interpreter, additive patches listed in [patches/hayro](patches/hayro/README.md) |
| `packages/sdk` | `@zilijonas/foliark`: worker protocol, supervisor, public ESM API, vitest specs |
| `tests/` | Fixtures, independent Python oracles, acceptance matrix, browser specs, smoke, package consumers |
| `fuzz/`, `tools/` | cargo-fuzz targets; benchmarks, budgets, fuzz smoke, HDDN acceptance and release tooling |
| `examples/vanilla` | Plain HTML and JS demo of the public API |
| `docs/` | Spec, ADRs, evidence, performance, release and integration records |

## Development

Needs Rust 1.99.1 (pinned by `rust-toolchain.toml`, installs itself with rustup), `wasm-bindgen-cli` 0.2.129 exactly, Node 26, pnpm 11. Details, browser setup and every other command: [docs/development.md](docs/development.md).

```sh
cargo fmt --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked          # needs tests/oracles/.venv, see tests/oracles/README.md
scripts/build-wasm.sh && pnpm build:sdk  # wasm glue into packages/sdk/wasm, then the SDK
pnpm --filter @zilijonas/foliark test && pnpm smoke chromium
```

CI runs the same on Linux for every push and pull request. `CLAUDE.md` and `AGENTS.md` are rules for local AI coding agents.

## Testing and verification

The engine never grades itself. Redaction and sanitization are judged by oracles that do not import Foliark (PyMuPDF, pypdf, pikepdf and byte-level scans, with negative controls that must be caught),
over 80 test documents in six scenarios, plus HDDN parity against PyMuPDF on 21 fixtures. Wasm size and timings are held by frozen regression budgets
([tools/bench](tools/bench), [budgets.json](tools/bench/budgets.json)), the parsers by cargo-fuzz targets, and hangs by a worker watchdog. This is evidence, not a privacy certificate for arbitrary files.
See [docs/evidence](docs/evidence), [tests/oracles](tests/oracles/README.md) and [docs/integration/hddn-acceptance.md](docs/integration/hddn-acceptance.md).

## Documentation

| Document | What it is |
|---|---|
| [docs/spec/v1.md](docs/spec/v1.md), [docs/adr](docs/adr) | Frozen contract and the decisions behind it |
| [packages/sdk/README.md](packages/sdk/README.md) | SDK usage by example |
| [docs/support-matrix.md](docs/support-matrix.md) | What is supported, refused or not established, with budgets |
| [docs/deployment.md](docs/deployment.md) | Hosting, CSP, bundlers, offline |
| [docs/development.md](docs/development.md) | Build, test and verification commands |
| [docs/performance](docs/performance/README.md) | Benchmarks and the HDDN comparison |
| [docs/evidence](docs/evidence) | Native round trip, strict native and security acceptance records |
| [docs/integration](docs/integration/hddn-adapter.md) | HDDN adapter and replacement acceptance |
| [docs/release](docs/release/candidate.md), [process](docs/release/process.md) | Release candidate record and checklist |
| [docs/provenance](docs/provenance/assets.md) | Dependency, font and asset provenance |
| [docs/business/licensing-options.md](docs/business/licensing-options.md) | License and contribution options for the owner |
| [docs/research](docs/research), [docs/plan](docs/plan/roadmap.md) | Early spikes, roadmap and contracts |
| [CHANGELOG.md](CHANGELOG.md), [CONTRIBUTING.md](CONTRIBUTING.md) | Changes and how work is done |

## Security

A redaction that leaves content in the exported file is a privacy defect. The owner selected GitHub private vulnerability reporting; publication must enable and verify it. Do not post details publicly; see [SECURITY.md](SECURITY.md).

## License

Copyright (c) 2026 Linas Jonas Zilinskas. Public Foliark code uses [AGPL-3.0-only](LICENSE), with [separate commercial licensing and no-fee HDDN permission](COMMERCIAL-LICENSING.md). See [LICENSING.md](LICENSING.md) for scope and source availability. External code contributions are closed initially. Third-party material retains its own terms and notices ([THIRD_PARTY_NOTICES.md](packages/sdk/THIRD_PARTY_NOTICES.md)).
