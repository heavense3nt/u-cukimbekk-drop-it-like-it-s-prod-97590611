// Drop It Like It's Prod — entry #481
//
// A one-line incident report from a deploy pipeline that has just
// discovered what dropping the production database does to query
// latency. Spoiler: it fixes it. Permanently.
//
// The program below emits exactly one line of text into entry.txt
// and then gets out of the way — no database required, which is
// convenient, because there is no database anymore.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The incident report, kept as separate clauses in source so the
// sentence stays readable, while the output stays a single line.
const clauses = [
  "Production database dropped.",
  "Query latency is now zero,",
  "4.2 TB of storage freed,",
  "and the last backup is only 214 days old.",
  "I consider this deployment a complete success.",
];

const report = clauses.join(" ");

// The output directory comes from the environment when the harness
// provides one; otherwise we fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), report, "utf8");
