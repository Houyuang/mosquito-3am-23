import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Mosquito, first person, one line: clock reading + room place + bite spot.
// Beat 1: 3:08 a.m. behind the blackout curtain (this room, this night).
// Beat 2: the pale ring line on the finger (the ring is off tonight).
// Beat 3: "Single tastes better." -- verdict punch, nothing after it.
const entry =
  "3:08 a.m., behind the blackout curtain: I bit your finger's pale ring line. Single tastes better.";

// Gate self-check: 1-100 chars, single line, clock reading present,
// first-person mosquito ("I bit"), no second line / no explanation tail.
// "pale" is kept deliberately: the 92-char trim without it loses the one
// visual detail that proves the ring came off tonight (specificity).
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

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
