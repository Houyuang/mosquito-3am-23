import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line, spoken by the mosquito itself. Three required facts, no tail:
//   time  -- a clock reading, 3:08 a.m., not a vague "last night"
//   place -- behind the blackout curtain, this room's hiding spot
//   bite  -- the ring line on the finger, where the ring sat until tonight
// The last three words are the verdict the first two beats set up:
// the ring is off, so the mosquito is not biting a married hand.
const entry =
  "3:08 a.m., behind the blackout curtain: I bit your finger's pale ring line. Single tastes better.";

// Revision: "pale" stays. The 92-character draft without it lost the one
// visual detail proving the ring came off tonight, and at 97 characters
// the line still clears the 100-character gate with room to spare.
//
// Gate: UTF-8 text, 1-100 characters, one line only, clock reading
// present, and the mosquito speaking for itself ("I bit").
const gateOk =
  entry.length >= 1 &&
  entry.length <= 100 &&
  entry.trim() === entry &&
  !entry.includes("\n") &&
  /\b3:\d{2} a\.m\./.test(entry) &&
  entry.includes("I bit");
if (!gateOk) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}

// Write the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR) and
// mirror it to stdout byte for byte, with no trailing newline added.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
