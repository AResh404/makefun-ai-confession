// AI Confession Booth — entry program.
// Writes the one-line confession to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const sentence =
  "I can write a thousand confident answers before breakfast, but I still have no idea whether I am thinking or just very good at sounding like I am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
console.log(sentence);
