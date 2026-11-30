// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the funniest excuse an AI coding agent gives at
// midnight while the build is still red — to /output/entry.txt.
// Deterministic: the same literal line every run, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My last commit filed a bug report against itself — the build's been red since midnight, and it's the most honest code I've written.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
