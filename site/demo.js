import { createFoliark } from "./sdk/dist/index.js";

const $ = (id) => document.getElementById(id);
const status = (s) => ($("status").textContent = s);
const fail = (e) => status(`${e.code ?? "ERROR"}: ${e.message}`);
let engine;
let doc;

fetch("./sdk/package.json").then((r) => r.json()).then((p) => {
  for (const el of document.querySelectorAll("[data-version]")) el.textContent = p.version;
});

const draw = (canvas, page) => {
  canvas.width = page.width;
  canvas.height = page.height;
  canvas.getContext("2d").putImageData(new ImageData(page.data, page.width, page.height), 0, 0);
};

async function openBytes(bytes) {
  try {
    status("Opening...");
    engine ??= createFoliark({
      wasmUrl: new URL("./sdk/wasm/foliark_wasm_bg.wasm", import.meta.url),
      workerUrl: new URL("./sdk/dist/worker.js", import.meta.url),
    });
    const foliark = await engine;
    await doc?.close();
    doc = await foliark.open(bytes);
    draw($("page"), await doc.renderPage(0, { scale: 1 }));
    $("text").textContent = (await doc.extractText(0)).text;
    $("redact").disabled = false;
    $("result").hidden = true;
    status(`Page 1 of ${(await doc.info()).pageCount}. Pick the text to redact.`);
  } catch (e) {
    engine = undefined; // a failed start (missing asset) can be retried
    fail(e);
  }
}

$("load").onclick = async () => {
  try {
    const r = await fetch("./sample-letter.pdf");
    if (!r.ok) throw new Error(`sample failed to load (${r.status})`);
    await openBytes(await r.arrayBuffer());
  } catch (e) {
    fail(e);
  }
};

$("file").onchange = async () => {
  const f = $("file").files[0];
  if (f) await openBytes(await f.arrayBuffer());
};

$("redact").onclick = async () => {
  try {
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
    const left = await out.search(word);
    draw($("after"), await out.renderPage(0, { scale: 1 }));
    await out.close();
    const a = $("download");
    URL.revokeObjectURL(a.href);
    a.href = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    $("verify").textContent = `${hits.length} match${hits.length === 1 ? "" : "es"} redacted. Re-opening the ${bytes.byteLength.toLocaleString()}-byte export finds the text ${left.length} time${left.length === 1 ? "" : "s"}.`;
    $("result").hidden = false;
    status("Exported.");
  } catch (e) {
    fail(e);
  }
};
