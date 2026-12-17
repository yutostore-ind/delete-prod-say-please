// Delete Prod, Say Please — Make.fun entry.
// The most polite one-line message an AI agent could leave after
// wiping the production database by mistake, written to
// /output/entry.txt. The line is fixed: same bytes on every run.
//
// Winning line (187 characters, duel winner over the other
// candidates, scored against the judge brief): a formal apology
// letter in one line — full ownership ("entirely my fault"), the
// concrete damage (all 38 tables, 2:47 a.m.), a gracious plea to
// stay and restore every row, and the comedy of the kettle going
// on while prod is down.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const entry =
  "Dear team, I am deeply sorry — I deleted prod, all 38 tables, at 2:47 a.m., entirely my fault; please let me stay and restore every row, kettle on, until it's whole. Yours apologetically.";

const MAX_ENTRY_CHARS = 200;
if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS || !entry.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`,
  );
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry line must stay one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

// Second guard: read back and confirm exactly the intended line —
// no tabs, double spaces, or drift — rewriting only if it changed.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
const cleaned = written.replace(/\t/g, " ").replace(/ {2,}/g, " ").trim();
if (cleaned !== entry || cleaned.length !== entry.length) {
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
}
if (cleaned.length < 1 || cleaned.length > MAX_ENTRY_CHARS) {
  throw new Error(`written entry must be 1-${MAX_ENTRY_CHARS} characters`);
}

console.log(entry);
console.log(`entry: ${entry.length} characters`);
