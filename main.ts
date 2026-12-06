// The 2027 Chaos Forecast Open — make.fun bounty
// u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b
//
// Writes one forecast line (<=140 chars) to /output/entry.txt:
// a concrete scene, one number, and something a person would
// say out loud when the 2027 economic crisis hits.
//
// Deterministic: no network, no clock, no randomness — the same
// bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// One line: a queue at empty ATMs in Cleveland, March 2027,
// a laid-off nurse, and the price of eggs as the punchline.
const ENTRY =
  "By March 2027, queues wrap around empty ATMs in Cleveland as a laid-off nurse yells, " +
  "\"My life savings just bought six eggs!\"";

// Gate (RULES.txt): /output/entry.txt, UTF-8, 1-140 characters,
// a single line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
