// Typing Dots, Then Nothing — one line, at most 140 characters.
// The thought: five minutes of dots, then the message never arrives,
// which feels exactly like being fridge-doored at 1 a.m.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Five minutes of dots, then nothing — did they just fridge-door me? Open, stare at the leftovers at 1 a.m., close, take nothing.";

// Gate: UTF-8 text of 1–140 characters, one line, not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.includes("\n") || !line.trim()) {
  throw new Error(`invalid entry: ${chars} characters`);
}

// The grader mounts /output; fall back to ./output for local runs.
// Never delete the output folder — it may be a mounted volume.
let outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = "output";
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line} (${chars}/140)`);
