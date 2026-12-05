// One Line, 2027: The Bold Bitcoin and AI Call.
// A single bold, checkable prediction about Bitcoin and AI in 2027.
// The program writes exactly one line to /output/entry.txt (1-180 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "Bitcoin closes 2027 above $250,000, with AI agents settling $1B+ a day on-chain — the first year machines move more bitcoin than humans do.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (PREDICTION.length < 1 || PREDICTION.length > 180) {
  throw new Error(`Prediction must be 1-180 characters, got ${PREDICTION.length}.`);
}
if (PREDICTION.trim().length === 0 || PREDICTION.includes("\n")) {
  throw new Error("Prediction must be a single non-blank line.");
}
for (const keyword of ["Bitcoin", "AI", "2027"]) {
  if (!PREDICTION.includes(keyword)) {
    throw new Error(`Prediction must name ${keyword}.`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PREDICTION, "utf8");
console.log(`Wrote ${PREDICTION.length} characters to ${outFile}`);
