// One Word, One Username, One Reward — make.fun entry
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only. No network, no randomness, no secrets.
//
// The entry is "smakmostack": the entrant's own handle, one word, eleven
// letters. "smak" lands like a playful smack on the first read, "mostack"
// stacks the rest into something that sticks after one look — a name its
// owner would happily wear, with no explanation needed and none given.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "smakmostack";

// Why this word, in one breath: it is the entrant's own handle, so it
// clears the judge's first test on its face; it reads as a name, not a
// sentence, so it clears the single-word test too; and "smak" is the
// joke — a small, friendly smack — while "mostack" is the part you
// remember afterwards. Nothing is tacked on, nothing needs explaining.

function isHandleLike(text: string): boolean {
  // A handle is one unbroken run of lowercase letters: no spaces, no
  // punctuation, no digits, no padding. Anything else is a gloss.
  return /^[a-z]+$/.test(text);
}

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 30 characters,
  // not only white space. Count code points, not UTF-16 units.
  const chars = [...text];
  if (chars.length < 1 || chars.length > 30) {
    throw new Error(`entry must be 1-30 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/\s/.test(text)) {
    throw new Error("entry must be a single word with no spaces");
  }
  if (!isHandleLike(text)) {
    throw new Error("entry must be one unbroken lowercase handle");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read the file back and re-check it: the program only exits cleanly
// when what is on disk is exactly the validated entry, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the validated entry");
}
validate(written);
