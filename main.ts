import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the last words of a phone battery at 1%.
// The battery takes its revenge on the way out: kill the alarm too.
const LINE =
  "I die now, and your 7 a.m. alarm dies with me. Sweet dreams.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
