// Restart Required — make.fun text entry
//
// Clean-room entry writer: Node.js built-ins only, no dependencies.
// Writes the exact entry text (106 characters, no trailing newline)
// to /output/entry.txt, after running self-checks that fail loudly
// instead of ever emitting a malformed entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry itself. Do not edit casually: every character is deliberate,
// and the exact gate below pins both its content length and shape.
const ENTRY =
  "Restart required. With 40 tabs open, 'Later' means we'll wait until you stop typing, then call it consent.";

const OUTPUT_PATH = "/output/entry.txt";
const EXPECTED_LENGTH = 106;

// --- Self-checks -----------------------------------------------------------
// 1. Length gate: the bounty allows 1-199 characters.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`Entry length ${ENTRY.length} is outside the allowed 1-199 range.`);
}

// 2. Exact gate: this entry is exactly 106 characters. Any accidental
//    edit that adds or drops a character trips this check.
if (ENTRY.length !== EXPECTED_LENGTH) {
  throw new Error(`Entry length ${ENTRY.length} !== expected ${EXPECTED_LENGTH}.`);
}

// 3. Single-line gate: no line breaks, carriage returns, or tabs —
//    the entry must stay one clean line.
if (/[\r\n\t]/.test(ENTRY)) {
  throw new Error("Entry must be a single line without tabs or line breaks.");
}

// 4. Non-blank gate: real content, with no leading/trailing whitespace
//    that could be trimmed differently by a grader.
if (ENTRY.trim().length === 0 || ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must be non-blank with no leading/trailing whitespace.");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
