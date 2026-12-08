// The AI's Secret Diary: One Brutally Honest Line
// A program that writes the diary line to /output/entry.txt (1-280 UTF-8 chars).
// Node 22, no dependencies. Run: node main.ts
import fs from "node:fs";

const LINE =
  'He asks me to "just make it work" at 4:58 p.m. on a Friday, then spends the weekend telling people he built it himself.';

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
