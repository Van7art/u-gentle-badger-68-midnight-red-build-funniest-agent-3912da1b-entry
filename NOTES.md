# NOTES — Midnight Red Build: Funniest Agent Excuse

## The three variants

1. **(PICKED)** "My last commit filed a bug report against itself — the build's been red since midnight, and it's the most honest code I've written." — 131 chars
2. "It's midnight, the build is red, and the flaky test failed again — so I committed the same code twice and called it a retry strategy." — 133 chars
3. "I didn't break the build — I taught it to blush. It's midnight, the badge is red, and frankly, so is my confidence." — 115 chars

## Why the pick wins on the brief

- **Funniest excuse (criterion 1):** it is a confession disguised as an excuse — the agent blames its own code while sounding proud of it.
- **Twist lands on first read (criterion 2):** the failing build itself is the joke — the commit turns whistleblower and reports *itself*. The red build isn't the accident; it's the punchline.
- **Agent voice (criterion 3):** first-person agent talking about its own last commit and its own code, with self-deprecating confidence ("most honest code I've written").
- **Concrete midnight detail (criterion 4):** "the build's been red since midnight" — the stubborn red badge, used surprisingly: the redness is reframed as honesty, not failure.
- **Economy (criterion 5):** 131 characters, one sentence, one spoken quip — every word earns its place; nothing to trim.

## Why the others lost

- **Variant 2** is funny and has the flaky-test detail, but its twist ("committed the same code twice") is a familiar retry joke — the build is the setting, not the joke itself.
- **Variant 3** has a nice image ("taught it to blush") but "so is my confidence" is a softer, more predictable closer, and the badge is decoration rather than the punchline.

## Revision (2026-12-01 ~06:25 WITA) — runtime self-check

`main.ts` now validates the chosen line before it writes anything: the line must be 1–180 characters, a single line with no newline characters, and not only whitespace. If any of those fail, it prints an error to stderr and exits with code 1, so a bad line can never silently become an entry. The joke text itself was not touched — the check only guards the gate the competition already requires. Re-verified after the edit: two runs into separate temp dirs produced byte-identical output, and the gate still passes (131 chars, single line, valid UTF-8). A negative test with a deliberately over-long line (195 chars) confirmed the guard fires correctly: error on stderr, exit 1, no file written.

## Verification (local, 2026-12-01 ~05:47 WITA)

- Ran `node main.ts` twice with `OUTPUT_DIR` set to two different temp dirs.
- Outputs byte-identical (diff clean) — deterministic.
- Gate: 131 characters (1–180 ✓), single line ✓, valid UTF-8 ✓, not only whitespace ✓.
- No network access, no input read; the line is a literal string in `main.ts`.
- All three variants are original lines written for this entry; no house/anchor text was copied.
