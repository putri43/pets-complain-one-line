// Pets Complain: One Line, One Laugh — make.fun entry.
//
// Writes one line in a cat's voice, airing a grievance about its human
// (100 characters, under the 140 cap), to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt in the grader).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Hard gate from the competition rules: the entry must be 1-140 UTF-8
// characters. Refuse to write anything invalid rather than risk a 0.
// Returns the line unchanged when it passes, so callers keep one
// canonical validation path instead of inlining the range check.
function assertWithinGate(line, min = 1, max = 140) {
  const reason =
    line.trim().length === 0
      ? "blank after trimming"
      : line.length < min
        ? `too short (${line.length} chars, minimum ${min})`
        : line.length > max
          ? `too long (${line.length} chars, maximum ${max})`
          : null;
  if (reason !== null) {
    throw new Error(`entry line rejected by ${min}-${max} char gate: ${reason}`);
  }
  return line;
}

const LINE = assertWithinGate(
  "I knocked your glass off the table to test gravity. It works. You're welcome for the science lesson.",
);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
