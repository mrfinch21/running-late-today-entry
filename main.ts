import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late: my alarm hit snooze on me, then my coffee maker demanded a performance review before brewing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
