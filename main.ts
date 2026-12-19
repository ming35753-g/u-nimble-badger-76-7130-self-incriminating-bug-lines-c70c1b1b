// Self-Incriminating Bug Lines: The Long Comedy Jam (make.fun)
// Writes one bug-report subject line to /output/entry.txt.
// The reporter is complaining about a "burglar" who is obviously himself:
// he uses the reporter's key, feeds the reporter's cat, and even locks up
// on his way out — and the reporter still has not noticed. Each detail is
// fresh proof, and the last one lands the turn.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Security camera keeps reporting a burglar who uses my key, feeds my cat, and locks up after himself";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
