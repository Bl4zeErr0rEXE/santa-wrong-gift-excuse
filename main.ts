// Santa's Funniest Excuse for the Wrong Gift
// Writes Santa's single excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Ho ho ho—sorry, kid: Rudolph sneezed at 30,000 feet, the labels blew off, and your new bike now belongs to Antarctica's proudest penguin.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
if (entry.trim().length === 0 || [...entry].length > 200) {
  throw new Error("entry outside the 1-200 character gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
