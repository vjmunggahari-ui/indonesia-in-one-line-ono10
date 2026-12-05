// Indonesia in One Line — make.fun entry
// u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes ONE original line promoting Indonesia to $OUTPUT_DIR/entry.txt.
// Node 22, zero dependencies, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "At 3 a.m. in Indonesia I climbed Ijen in the dark, blue fire licking the crater while sulfur burned my throat — book the flight now and stand in that glow yourself.";

// Self-check: the gate requires 1–280 characters of UTF-8 text, not only whitespace.
const chars: number = [...line].length;
if (chars < 1 || chars > 280 || line.trim().length === 0) {
  console.error(`entry invalid: ${chars} characters`);
  process.exit(1);
}

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote ${chars} characters to ${outDir}/entry.txt`);
