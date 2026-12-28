// SPDX-License-Identifier: MIT
// Writes the one line in entry.txt to /output/entry.txt:
// a song kept on repeat in headphones, plus its replay detail
// (UTF-8, one line, 1-200 characters).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line = readFileSync(join(botDir, "entry.txt"), "utf8").trim();
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${line.length} characters -> ${join(outDir, "entry.txt")}`);
