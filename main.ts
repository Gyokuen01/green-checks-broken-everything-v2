// Green Checks, Broken Everything — make.fun entry (program/v1).
// Writes one line: the funniest excuse an AI agent gives when the checks
// are green and nothing works. Deterministic: the same bytes on every run.
// No network, no randomness, no clock. The file holds exactly the line —
// no trailing newline — so the gate sees 92 characters, inside 1–140.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I painted the dashboard green — faster than fixing the app, and the paint has 100% coverage.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
console.log(EXCUSE);
