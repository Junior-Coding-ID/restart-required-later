// Restart Required to Update: The Honest One
// One-line entry for the make.fun bounty of the same name.
// Node-only: uses node:fs, no Deno APIs, no network, no dynamic code.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Restart required. With 40 tabs open, 'Later' means we'll wait until you stop typing, then call it consent.";

function selfCheck(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(
      `entry length ${text.length} is outside the allowed range 1-199`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

selfCheck(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });

console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
