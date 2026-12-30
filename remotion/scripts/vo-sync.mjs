// Builds src/vo.json from the narration files in public/vo/.
// File naming: NN-<line-id>.(wav|mp3|m4a|aiff) — the line id must match an entry in ../video/voiceover.json
// (or voiceover.ar.json next to this project). Each line is placed at its start time `t`.
// Usage: node scripts/vo-sync.mjs            (also measures durations with ffprobe and flags lines that overrun their window)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.join(here, "..");
const scriptPath = fs.existsSync(path.join(root, "voiceover.ar.json")) ? path.join(root, "voiceover.ar.json") : path.join(root, "../video/voiceover.json");
const script = JSON.parse(fs.readFileSync(scriptPath, "utf8"));
const dir = path.join(root, "public/vo");
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => /\.(wav|mp3|m4a|aiff|aac|ogg)$/i.test(n)) : [];
const FP = fs.existsSync("/opt/homebrew/bin/ffprobe") ? "/opt/homebrew/bin/ffprobe" : "ffprobe";
const dur = (p) => {
  try {
    return parseFloat(execFileSync(FP, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).toString().trim());
  } catch {
    return null;
  }
};
const out = [];
for (const L of script.lines) {
  const file = files.find((n) => n.replace(/^\d+-/, "").replace(/\.[^.]+$/, "") === L.id);
  if (!file) {
    console.log(`  missing  ${L.id}`);
    continue;
  }
  const d = dur(path.join(dir, file));
  const win = L.end - L.t;
  const flag = d != null && d > win + 0.15 ? `  OVER by ${(d - win).toFixed(1)}s` : "";
  console.log(`  ${String(L.t).padStart(6)}s  ${file}  ${d?.toFixed(1) ?? "?"}s / ${win.toFixed(1)}s${flag}`);
  out.push({ id: L.id, t: L.t, end: L.end, src: `vo/${file}`, duration: d, text: L.text });
}
fs.writeFileSync(path.join(root, "src/vo.json"), JSON.stringify(out, null, 1));
console.log(`\nwrote src/vo.json with ${out.length} of ${script.lines.length} lines from ${path.relative(root, scriptPath)}`);
