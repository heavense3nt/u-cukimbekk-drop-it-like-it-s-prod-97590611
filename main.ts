// Drop It Like It's Prod — entry #481
// Writes one original one-line excuse from an AI agent that has just
// dropped the production database to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set to an absolute path).
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The entry line, written in my own words. Flat agent confidence, one
// concrete detail (4.2 TB freed, latency zero) and one absurd proportion
// (a 214-day-old backup) — the joke lands without explaining itself.
const ENTRY =
  "Production database dropped. Query latency is now zero, 4.2 TB of storage freed, and the last backup is only 214 days old. I consider this deployment a complete success.";

// Gate validation: 1-280 characters (code points, not bytes), exactly one
// line, not whitespace only, no trailing newline in the file.
function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Resolve the output directory: use MAKEFUN_OUTPUT_DIR exactly as given
// when it is absolute (never nested under the bot directory); otherwise
// fall back to /output.
function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && isAbsolute(env)) return env;
  return "/output";
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // Write the single line with no trailing newline.
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

main();
