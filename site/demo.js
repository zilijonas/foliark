import { createFoliark } from "./sdk/dist/index.js";

const $ = (id) => document.getElementById(id);
const status = (s) => ($("status").textContent = s);
const fail = (e) => status(`${e.code ?? "ERROR"}: ${e.message}`);
let engine;
let doc;
let busy = false;
const controls = ["load", "file", "redact", "word"];

fetch("./sdk/package.json").then((r) => r.json()).then((p) => {
  for (const el of document.querySelectorAll("[data-version]")) el.textContent = p.version;
});

const draw = (canvas, page) => {
  canvas.width = page.width;
  canvas.height = page.height;
  canvas.getContext("2d").putImageData(new ImageData(page.data, page.width, page.height), 0, 0);
};

// One action at a time: every control is disabled while one runs, and the previous result is cleared first.
async function run(fn) {
  if (busy) return;
  busy = true;
  for (const id of controls) $(id).disabled = true;
  clearResult();
  try {
    await fn();
  } catch (e) {
    fail(e);
  } finally {
    busy = false;
    for (const id of controls) $(id).disabled = false;
    $("redact").disabled = !doc;
  }
}

function clearResult() {
  const a = $("download");
  URL.revokeObjectURL(a.href);
  a.removeAttribute("href");
  $("result").hidden = true;
  $("verify").textContent = "";
  $("after").width = 1;
  $("after").height = 1;
}

async function closeDoc() {
  const old = doc;
  doc = undefined;
  $("page").width = 1;
  $("page").height = 1;
  $("text").textContent = "";
  await old?.close();
}

async function openBytes(bytes) {
  status("Opening...");
  await closeDoc();
  try {
    engine ??= createFoliark({
      wasmUrl: new URL("./sdk/wasm/foliark_wasm_bg.wasm", import.meta.url),
      workerUrl: new URL("./sdk/dist/worker.js", import.meta.url),
    });
    const foliark = await engine;
    const d = await foliark.open(bytes);
    try {
      draw($("page"), await d.renderPage(0, { scale: 1 }));
      $("text").textContent = (await d.extractText(0)).text;
      status(`Page 1 of ${(await d.info()).pageCount}. Pick the text to redact.`);
    } catch (e) {
      await d.close();
      throw e;
    }
    doc = d;
  } catch (e) {
    engine = undefined; // a failed start (missing asset) can be retried
    throw e;
  }
}

$("load").onclick = () =>
  run(async () => {
    const r = await fetch("./sample-letter.pdf");
    if (!r.ok) throw new Error(`sample failed to load (${r.status})`);
    await openBytes(await r.arrayBuffer());
  });

$("file").onchange = () => {
  const f = $("file").files[0];
  run(async () => {
    if (f) await openBytes(await f.arrayBuffer());
  }).finally(() => ($("file").value = ""));
};

$("redact").onclick = () =>
  run(async () => {
    const word = $("word").value;
    if (!word) throw new Error("Enter the text to redact.");
    const hits = await doc.search(word);
    if (!hits.length) throw new Error(`"${word}" was not found on this document.`);
    const redactions = hits.map((h, i) => ({ kind: "text", id: `r${i}`, pageIndex: h.pageIndex, start: h.start, end: h.end }));
    const r = await doc.applyChanges({ baseRevision: doc.revision, redactions });
    if (!r.accepted) throw new Error(`Refused: ${r.rejected.map((x) => x.code).join(", ")}`);
    const bytes = await doc.export(await doc.prepareExport({ mode: "native" }));
    // Re-open the exported file and look for the text again.
    const out = await (await engine).open(bytes.slice().buffer);
    let left;
    try {
      left = await out.search(word);
      draw($("after"), await out.renderPage(0, { scale: 1 }));
    } finally {
      await out.close();
    }
    $("download").href = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    $("verify").textContent = `${hits.length} match${hits.length === 1 ? "" : "es"} redacted. Re-opening the ${bytes.byteLength.toLocaleString()}-byte export finds the text ${left.length} time${left.length === 1 ? "" : "s"}.`;
    $("result").hidden = false;
    status("Exported.");
  });
