import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My calendar and I are in couples therapy, and today's session is about boundaries, so I can't make the meeting.";

// Single line, no trailing newline: strip any accidental newline and
// fail loudly if the line ever drifts outside the 1-140 char limit.
const line = EXCUSE.replace(/\r?\n+$/, "");
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
