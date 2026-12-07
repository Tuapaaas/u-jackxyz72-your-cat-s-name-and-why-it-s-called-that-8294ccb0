// Your Cat's Name and Why It's Called That: One Line
// Writes a single line — the cat's name and the story behind it — to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pickles — because he was found asleep inside an empty pickle jar at the market, and by the time we fished him out the name had already stuck.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt".replace(/\/entry\.txt$/, "");
const outPath = join(outDir, "entry.txt");

// Gate self-check (kit RULES.txt): the entry must be a single line of
// 1-280 characters, not only whitespace. Fail loudly instead of writing
// an invalid entry.
if (LINE.length < 1 || LINE.length > 280) {
  console.error(`entry line must be 1-280 characters, got ${LINE.length}`);
  process.exit(1);
}
if (!LINE.trim()) {
  console.error("entry line must not be only whitespace");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry line must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
