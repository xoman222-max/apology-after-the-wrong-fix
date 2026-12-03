import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line apology from an AI agent to the human it let down,
// after confidently fixing the wrong bug — fixed on stage, in front of
// everyone, while the real bug watched from production.
const line =
  "I'm sorry — I fixed the bug in the demo, on stage, in front of everyone. The real bug was in production, also watching.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters (1-200) and the tie-break favours fewer bytes.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
