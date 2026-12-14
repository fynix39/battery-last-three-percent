import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the voice of a phone battery on its last 3%: a deadpan
// witness to the owner's day, letting one specific everyday detail —
// the hopeful re-check of the fridge — deliver the verdict.
const line =
  "I have 3% left and you're checking the fridge again in case new food spawned since lunch.";

// Gate self-check (RULES.txt): UTF-8 text of 1-200 characters, one line,
// 25 words or fewer. Fail loudly rather than emit an invalid entry.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 200 || words > 25 || line.includes("\n")) {
  throw new Error(`entry outside gate: ${line.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
