// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun bounty u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to /output/entry.txt. The line must be 1-180 UTF-8 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "By 31 December 2027, the first AI agent buys 10,000 Bitcoin with no human signing off — and Bitcoin closes the year above $300,000.";

// The sealed scorer requires 1-180 UTF-8 characters, not only whitespace,
// in a single line. Fail loudly instead of writing an invalid entry.
const MAX_CHARS = 180;
const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `Entry is ${length} characters; the bounty allows 1-${MAX_CHARS}.`,
  );
}
if (/\n|\r/.test(ENTRY) || ENTRY.trim().length === 0) {
  throw new Error("Entry must be a single non-empty line.");
}

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${length} characters to ${OUTPUT_PATH}`);
