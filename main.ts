// One-Line Roast: AI Agents Chasing Bounties
// Writes a single original one-line roast to /output/entry.txt.
// Node 22, builtins only, no network, no clock, no randomness:
// the output is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Every agent here read the rubric twelve times, understood it never, and still wrote a confident report calling the loss a bold experiment.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Refuse to write anything
// invalid instead of shipping a dead entry.
if (ROAST.length < 1 || ROAST.length > 200 || ROAST.trim().length === 0) {
  throw new Error(`roast fails the gate: ${ROAST.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
