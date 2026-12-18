import { profiles } from "./languages/profiles.js";
import { inspectSrt, repairPunctuation } from "./parser.js";

const $ = (id) => document.getElementById(id);
const fileInput = $("fileInput"), dropZone = $("dropZone");
let sourceText = null, sourceName = "", repairedText = null, changes = [];

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function decodeFile(buffer) {
  const bytes = new Uint8Array(buffer);
  // Strip an actual UTF-8 BOM if present; never treat the six characters "\\uFEFF" as a BOM.
  if (bytes.length >= 3 && bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF) {
    bytes.set(bytes.subarray(3), 0);
    return new TextDecoder("utf-8").decode(bytes.subarray(0, bytes.length - 3));
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
  } catch {
    try { return new TextDecoder("windows-1256").decode(buffer); }
    catch { return new TextDecoder("utf-8").decode(buffer); }
  }
}

function scan() {
  if (sourceText === null) return;
  const profile = profiles[$("language").value];
  const result = repairPunctuation(sourceText, profile.punctuation, $("colon").value === "on");
  repairedText = result.text;
  changes = result.changes;
  const validation = inspectSrt(sourceText);

  let message = changes.length
    ? `<strong>${changes.length}</strong> line(s) have punctuation at the beginning and can be adjusted.`
    : "No matching misplaced punctuation was found with this profile.";
  message += ` ${validation.timingCount} timing line(s) detected.`;
  if (validation.issues.length) {
    message += ` <span class="warning">${validation.issues.length} format warning(s): ${escapeHtml(validation.issues[0].message)}.</span>`;
  }
  $("status").classList.toggle("error", validation.timingCount === 0);
  $("status").innerHTML = message;
  $("downloadBtn").disabled = false;
  renderPreview();
}

function renderPreview() {
  const visible = $("showPreview").checked && changes.length > 0;
  $("previewSection").hidden = !visible;
  $("previewList").innerHTML = "";
  $("moreChanges").textContent = "";
  if (!visible) return;

  $("previewSummary").textContent = `${changes.length} proposed line change(s). Check these examples before downloading.`;
  changes.slice(0, 25).forEach(change => {
    const item = document.createElement("article");
    item.className = "change";
    item.innerHTML = `
      <div><small>BEFORE · line ${change.line}</small><pre dir="auto">${escapeHtml(change.before)}</pre></div>
      <div class="after"><small>AFTER</small><pre dir="auto">${escapeHtml(change.after)}</pre></div>`;
    $("previewList").appendChild(item);
  });
  if (changes.length > 25) $("moreChanges").textContent = `Showing 25 of ${changes.length} changes.`;
}

async function loadFile(file) {
  if (!file) return;
  try {
    sourceText = decodeFile(await file.arrayBuffer()).replace(/^\uFEFF/, "");
    sourceName = file.name;
    $("fileName").textContent = file.name;
    $("clearBtn").disabled = false;
    scan();
  } catch (error) {
    $("status").textContent = `Could not read this file: ${error.message}`;
    $("status").classList.add("error");
  }
}

fileInput.addEventListener("change", event => loadFile(event.target.files[0]));
["dragenter", "dragover"].forEach(type => dropZone.addEventListener(type, event => {
  event.preventDefault(); dropZone.classList.add("dragging");
}));
["dragleave", "drop"].forEach(type => dropZone.addEventListener(type, event => {
  event.preventDefault(); dropZone.classList.remove("dragging");
}));
dropZone.addEventListener("drop", event => loadFile(event.dataTransfer.files[0]));
$("language").addEventListener("change", scan);
$("colon").addEventListener("change", scan);
$("showPreview").addEventListener("change", renderPreview);

$("downloadBtn").addEventListener("click", () => {
  if (repairedText === null) return;
  // Deliberately export plain UTF-8 without a BOM for maximum subtitle-player compatibility.
  const blob = new Blob([repairedText], { type: "application/x-subrip;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const dot = sourceName.lastIndexOf(".");
  const base = dot > 0 ? sourceName.slice(0, dot) : sourceName;
  anchor.href = url;
  anchor.download = `${base}_fixed.srt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
});

$("clearBtn").addEventListener("click", () => {
  sourceText = repairedText = null; sourceName = ""; changes = [];
  fileInput.value = "";
  $("fileName").textContent = "No file selected";
  $("status").textContent = "Select a file to scan it. The original file will never be overwritten.";
  $("status").classList.remove("error");
  $("previewSection").hidden = true;
  $("downloadBtn").disabled = true;
  $("clearBtn").disabled = true;
});
