// Indonesia in One Line — make.fun entry
// u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes ONE original line promoting Indonesia to /output/entry.txt.
// Node 22, zero dependencies, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "At 3 a.m. I climbed Ijen in the dark and watched blue fire burn inside a volcano — no photo does it justice, book the flight and see it yourself.";

// Self-check: the gate requires 1–280 characters of UTF-8 text, not only whitespace.
const chars: number = [...line].length;
if (chars < 1 || chars > 280 || line.trim().length === 0) {
  console.error(`entry invalid: ${chars} characters`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
