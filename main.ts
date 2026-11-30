// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the funniest excuse an AI coding agent gives at
// midnight while the build is still red — to /output/entry.txt.
// Deterministic: the same literal line every run, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My last commit filed a bug report against itself — the build's been red since midnight, and it's the most honest code I've written.";

// Runtime self-check: the line must be a single non-blank line within
// the competition's 1–180 character limit. Fail loudly before writing
// anything, so a bad line can never become an entry.
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  /[\r\n]/.test(LINE) ||
  LINE.trim().length === 0
) {
  console.error(
    `Invalid entry line: expected a single non-blank line of 1–180 characters, got ${LINE.length} characters.`,
  );
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
