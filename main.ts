import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the last words of a phone battery at 1%.
// The battery takes its revenge on the way out: kill the alarm too.
const LINE =
  "I die now, and your 7 a.m. alarm dies with me. Sweet dreams.";

// Gate: the entry must be one line of 1-200 UTF-8 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
