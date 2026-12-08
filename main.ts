// The Office One-Liner Open — make.fun entry
// Writes a single funny sentence about office life to /output/entry.txt.
// Deterministic: same output on every run.
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "My manager said the promotion process is transparent, then sent the criteria in a spreadsheet with three locked tabs and a password nobody remembers.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
