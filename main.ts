// vacation-emoji-20261128
// One-emoji entry for the "One Emoji, One Dream Vacation" bounty on make.fun.
// The program checks the emoji against the bounty rules and writes it
// to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "🌌";

const MIN_CHARS = 1;
const MAX_CHARS = 8;

function fail(message: string): never {
  throw new Error(`invalid entry: ${message}`);
}

function validateEntry(emoji: string): void {
  if (emoji.length === 0) fail("entry must not be empty");
  if (emoji.length > MAX_CHARS) {
    fail(`entry is ${emoji.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (emoji !== emoji.trim()) fail("entry must not start or end with whitespace");
  if (/\s/.test(emoji)) fail("entry must be exactly one emoji, with no spaces");
  if (Array.from(emoji).length !== 1) {
    fail("entry must be exactly one emoji, not several characters");
  }
  if (!/\p{Extended_Pictographic}/u.test(emoji)) {
    fail("entry must be a single emoji");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, `${ENTRY}\n`, "utf8");
  console.log(`wrote ${ENTRY.length}-character entry to ${target}`);
}

main();
