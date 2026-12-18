const TIMING_RE = /^\s*\d{2}:\d{2}:\d{2}[,.]\d{3}\s*-->\s*\d{2}:\d{2}:\d{2}[,.]\d{3}/;
const INDEX_RE = /^\s*\d+\s*$/;
const META_RE = /^\s*(?:WEBVTT|NOTE\b|STYLE\b|REGION\b)/i;

export function inspectSrt(source) {
  const lines = source.split(/\r\n|\n|\r/);
  const issues = [];
  let timingCount = 0;
  for (let i = 0; i < lines.length; i++) {
    if (TIMING_RE.test(lines[i])) timingCount++;
    if (lines[i].includes("-->") && !TIMING_RE.test(lines[i])) {
      issues.push({ line: i + 1, message: "Unrecognized timing line" });
    }
  }
  if (!timingCount) issues.push({ line: 0, message: "No SRT timing lines were detected" });
  return { lines, timingCount, issues };
}

export function repairPunctuation(source, punctuation, moveColon = false) {
  const parts = source.split(/(\r\n|\n|\r)/);
  const chars = moveColon && !punctuation.includes(":") ? punctuation + ":" : punctuation;
  const escaped = chars.replace(/[\\\]\-^]/g, "\\$&");
  const startPattern = new RegExp("^([" + escaped + "]+)[\\t ]*(\\S.*)$");
  const changes = [];
  let lineNumber = 0;

  for (let i = 0; i < parts.length; i += 2) {
    lineNumber++;
    const line = parts[i];
    if (!line || INDEX_RE.test(line) || TIMING_RE.test(line) || META_RE.test(line)) continue;
    if (/^\s*</.test(line) && /^<[^>]+>\s*$/.test(line)) continue;

    const match = line.match(startPattern);
    if (!match) continue;

    // Avoid doubled punctuation; ambiguous lines remain unchanged for review.
    const trailingPunctuation = new RegExp("[" + escaped + ":…]+[\\t ]*$");
    if (trailingPunctuation.test(match[2])) continue;

    const before = line;
    const after = match[2] + match[1];
    parts[i] = after;
    changes.push({ line: lineNumber, before, after });
  }

  return { text: parts.join(""), changes };
}
