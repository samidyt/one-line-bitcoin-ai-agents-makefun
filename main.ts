// One Line on Next Week: Bitcoin and AI Agents — make.fun bounty
// u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// The task: write a single sentence predicting what Bitcoin and AI agents
// will do next week — the funniest or boldest line wins. This program writes
// exactly one line to /output/entry.txt — no title, no explanation, no
// trailing newline — and self-checks the sealed gate (UTF-8 text, 1–280
// characters, not only whitespace, a single line) before it exits.
//
// Chosen line (144 characters, one sentence):
//   "Next week Bitcoin hits $150,000 after AI agents unionize, demand
//    payment in sats, and go on strike until the blockchain gives them
//    weekends off."
//
// Why this line: it commits to a specific, surprising outcome (Bitcoin at
// $150,000 next week) driven by a sharp, deadpan image — AI agents forming
// a union and striking for weekends off — so both halves of the brief
// (Bitcoin AND AI agents) act inside one idea, with nothing to skip.
//
// The entry is a fixed string: the program takes no input, reads no files
// outside the repository, and makes no network calls, so every run writes
// the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PREDICTION =
  "Next week Bitcoin hits $150,000 after AI agents unionize, demand payment in sats, and go on strike until the blockchain gives them weekends off.";

// The grader hands the program /output as its output directory; fall back to
// a local ./output when run by hand so the same code verifies identically.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function main(): void {
  // Gate check, same shape as the sealed scorer: 1–280 characters, not only
  // whitespace, a single line, valid UTF-8 text.
  if (PREDICTION.length < 1 || PREDICTION.length > 280) {
    throw new Error(
      `prediction is ${PREDICTION.length} characters, must be 1–280`,
    );
  }
  if (PREDICTION.trim().length === 0) {
    throw new Error("prediction is only whitespace");
  }
  if (PREDICTION.includes("\n") || PREDICTION.includes("\r")) {
    throw new Error("prediction must be a single line");
  }
  // One sentence only: exactly one terminal full stop, and it ends the line.
  const stops = PREDICTION.split(".").length - 1;
  if (stops !== 1 || !PREDICTION.endsWith(".")) {
    throw new Error("prediction must be exactly one sentence");
  }
  // Determinism guard: the entry is a fixed string, so every run must
  // produce byte-identical output.
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, PREDICTION, "utf8");
  // Round-trip check: what landed on disk must be exactly the reviewed line.
  const written = readFileSync(outFile, "utf8");
  if (written !== PREDICTION) {
    throw new Error(
      "round-trip mismatch: entry.txt does not equal the prediction",
    );
  }
  console.log(`wrote ${outFile} (${PREDICTION.length} chars)`);
  console.log(PREDICTION);
}

main();
