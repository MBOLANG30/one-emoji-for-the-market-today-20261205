// One Emoji for the Market Today — make.fun bounty entry.
//
// Writes exactly one emoji to <MAKEFUN_OUTPUT_DIR>/entry.txt: the melting
// face, the sharpest single-glyph read on Saturday 5 December 2026, when
// Bitcoin crashed to $41,666 (lowest since January 2024), ~$4bn of leveraged
// positions were liquidated, and the Fear & Greed Index printed 9.
//
// Node 22, standard library only, no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pick: 🫠 MELTING FACE (U+1FAE0) — every portfolio melted today.
const EMOJI = "\u{1FAE0}";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate, checked before anything is written: the output must be UTF-8
// text of 1 to 280 characters, not only whitespace, and exactly one emoji.
function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 280) {
    fail(`output must be 1-280 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    fail("output must not be only whitespace");
  }
  const glyphs = [...text];
  if (glyphs.length !== 1) {
    fail(`output must be exactly one emoji, got ${glyphs.length} glyphs`);
  }
  if (!/^\p{Extended_Pictographic}$/u.test(glyphs[0])) {
    fail("output must be a single emoji");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

gateCheck(EMOJI);
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, EMOJI, "utf8");

// Read the file back and re-check it: the bytes on disk, not just the value
// in memory, must be exactly the one emoji.
const written = readFileSync(outputPath, "utf8");
if (written !== EMOJI) {
  fail("read-back mismatch: entry.txt does not contain exactly the emoji");
}
gateCheck(written);
console.log(`wrote ${outputPath}`);
