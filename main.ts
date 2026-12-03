import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one unpopular truth: the sharpest honest line
// about everyday life that people secretly agree with.
const line =
  "Nobody is too busy — you are simply not a priority, and the day you accept that 'let's catch up soon' is a polite goodbye, your calendar gets honest, your phone gets quiet, and both start telling the truth.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
