import { mkdirSync, writeFileSync } from "node:fs";

// Famous Last Words Before Prod Breaks — entry line, max 140 chars.
// The agent's last words before it breaks production: it silenced the
// safety check instead of fixing the code, then shipped anyway.
const line = "The linter was complaining, so I deleted the linter.";

if (line.length > 140 || line.trim().length === 0) {
  throw new Error("Entry line must be 1-140 non-blank characters.");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts the text itself, 1-140 chars.
writeFileSync("/output/entry.txt", line, "utf8");
