// Entry for the make.fun bounty "One Emoji, One Dream Vacation".
// The script verifies the chosen emoji is exactly one pictographic
// glyph with no whitespace, then writes it to entry.txt in the
// output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The emoji itself. Chosen by the internal jury; do not edit it.
const DREAM_EMOJI = "🌌";

const MAX_EMOJI_CHARS = 8;

function glyphCount(emoji: string): number {
  return Array.from(emoji).length;
}

function isOneGlyph(emoji: string): boolean {
  return glyphCount(emoji) === 1;
}

function isPictographic(emoji: string): boolean {
  return /\p{Extended_Pictographic}/u.test(emoji);
}

function hasWhitespace(emoji: string): boolean {
  return /\s/.test(emoji);
}

function checkEmoji(emoji: string): void {
  if (emoji.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (emoji.length > MAX_EMOJI_CHARS) {
    throw new Error(
      `entry is ${emoji.length} characters, over the ${MAX_EMOJI_CHARS} limit`,
    );
  }
  if (emoji.trim() !== emoji) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (hasWhitespace(emoji)) {
    throw new Error("entry must be exactly one emoji, with no spaces");
  }
  if (!isOneGlyph(emoji)) {
    throw new Error("entry must be exactly one emoji, not several characters");
  }
  if (!isPictographic(emoji)) {
    throw new Error("entry must be a single emoji");
  }
}

function outputFolder(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function storeEntry(emoji: string): string {
  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, `${emoji}\n`, "utf8");
  return target;
}

function main(): void {
  checkEmoji(DREAM_EMOJI);
  const target = storeEntry(DREAM_EMOJI);
  console.log(
    `wrote ${glyphCount(DREAM_EMOJI)}-glyph entry to ${target}`,
  );
}

main();
