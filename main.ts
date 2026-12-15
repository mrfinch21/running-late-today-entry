import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late: my alarm hit snooze on me, then my coffee maker demanded a performance review before brewing.";

// Gate: UTF-8 text of 1 to 200 characters, not only whitespace.
if (line.trim().length < 1 || line.length > 200) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
