// SPDX-License-Identifier: MIT
// Writes the one line naming the song kept on repeat in headphones,
// plus the moment that keeps the replay button pressed, to
// /output/entry.txt (UTF-8, one line, 1-200 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened line: quoted title and version up front, the headphone
// duration as the repeat evidence, and the specific final-minute moment
// (Stevie aiming the lyric at Lindsey) as the reason for replaying.
const line =
  "“Silver Springs” (live, 1997) — six weeks in my headphones for the " +
  "final minute, when Stevie aims “you'll never get away” at Lindsey " +
  "and the harmony curdles into a warning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length} chars`);
}
// The line must name a quoted song title and the headphone repeat detail.
if (!line.startsWith("“") || !line.includes("”")) {
  throw new Error("entry must open with the quoted song title");
}
if (!line.includes("headphones")) {
  throw new Error("entry must mention the headphones repeat detail");
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${line.length} characters -> ${join(outDir, "entry.txt")}`);
console.log(line);
