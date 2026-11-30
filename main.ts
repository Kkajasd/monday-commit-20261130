// The Monday Morning Commit Message — make.fun entry (program/v1,
// Node stdlib only). Writes one commit-message line to /output/entry.txt.
// No network, deterministic: the same bytes on every run. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: it must read as a git commit message first — scope, imperative
// voice, one sentence — and the joke is the rollback script itself being on
// PTO, which is exactly the kind of thing an engineer would actually type
// at 9am on a Monday.
const ENTRY =
  "fix(prod): Monday deployed itself before standup and the rollback script is on PTO until Tuesday. Reverting the weekend; please do not merge Mondays again.";

// Gate, mirroring the competition rules: UTF-8 text, 1-200 characters,
// not only whitespace, a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
