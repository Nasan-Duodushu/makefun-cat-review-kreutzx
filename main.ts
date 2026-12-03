// One Line Only: Your Cat's Honest Review of You — make.fun entry.
// Writes one line, the honest review a cat would give its human
// (1-120 chars), to entry.txt in the output directory.
// Deterministic, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from 12 candidates by pairwise tournament against the judge
// brief (cat reviewing its human, twist, one concrete feline detail,
// tight single line, fresh past can opener / empty bowl). The winner
// is a hypocrisy call-out: the human raids the fridge at 3am himself
// and still blames the cat's 3am zoomies. The 3am zoomies are the
// concrete feline detail, the twist is the reversal (the human is the
// noisy one at 3am), and the verdict lands on "breathtaking" —
// deadpan cat arrogance, no star-rating format, no can opener, no
// empty bowl, no dead-mice rent, all of which the field already uses.
const ENTRY =
  "He raids the fridge at 3am, then calls MY zoomies the problem. The hypocrisy is breathtaking.";

// Gate guard: the sealed scorer accepts 1-120 UTF-8 characters.
// Byte length matters too: an exact tie on win rate goes to the
// smaller text, so assert the byte count as well.
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (chars < 1 || chars > 120) {
  throw new Error(`entry length ${chars} outside gate 1-120`);
}
if (bytes > 120) {
  throw new Error(`entry byte length ${bytes} over 120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back check: the file the judge reads must be byte-identical
// to the line above — no trailing newline, no encoding surprise.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY after write");
}
