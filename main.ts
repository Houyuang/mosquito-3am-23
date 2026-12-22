// mosquito-3am-23 — one line from the mosquito that found you at 3 a.m.
// Node standard library only. Writes /output/entry.txt and mirrors it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

// The brief requires all three in one line: the time, the place in the
// room, and the spot on the body it bit — then the punch, last.
const when = "3:08 a.m.";
const where = "behind the blackout curtain";
const bite = "I bit your finger's pale ring line.";
const punch = "Single tastes better.";
const line = `${when}, ${where}: ${bite} ${punch}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
process.stdout.write(line);
