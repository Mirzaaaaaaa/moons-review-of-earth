import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW_LINE =
  "4/5: Great oceans, fun to pull, terrible houseguests; they parked three buggies on my lawn and haven't called since 1972.";

if (REVIEW_LINE.trim().length === 0 || REVIEW_LINE.length > 140) {
  throw new Error(`Review line length out of range: ${REVIEW_LINE.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, REVIEW_LINE, "utf8");
process.stdout.write(`${REVIEW_LINE}\n`);
