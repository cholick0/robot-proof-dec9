// Funniest "I'm Not a Robot" Proof Wins — make.fun bounty entry
// Writes one sentence (<=25 words) proving its writer is human to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate: UTF-8, 1-250 characters, not whitespace-only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 revision: tightens the proof frame to "I'm human:" and sharpens the
// sting — the writer mistook their own image for "the friendly person".
const LINE =
  "I'm human: I waved back at a security camera, then realised the friendly person on the monitor was me.";

// Gate + judge-brief validation before writing.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 250) {
  throw new Error(`gate: length ${chars.length} outside 1-250`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate: whitespace-only entry");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("gate: entry must be a single line");
}
const words = LINE.split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`judge brief: ${words.length} words exceeds 25`);
}
// Single sentence: exactly one sentence-ending mark, at the end.
const enders = LINE.match(/[.!?]/g) ?? [];
if (enders.length !== 1 || !LINE.endsWith(".")) {
  throw new Error("judge brief: entry must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Create the folder if missing; never delete or recreate it (grader mounts it).
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back must be byte-identical to what we intended to write.
const back = readFileSync(outPath);
if (!back.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical");
}
console.log(`wrote ${chars.length} chars, ${words.length} words to ${outPath}`);
