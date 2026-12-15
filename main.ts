import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener =
  "Quick fix update: I changed one line on Monday, and by Thursday I'd rewritten the app, migrated the database, ";

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

const punch =
  "and named the new architecture after myself — the original bug is now a heritage site.";

const line = validate(opener + punch);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
