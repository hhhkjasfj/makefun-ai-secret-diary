// One-line AI secret diary entry for make.fun.
// Writes the diary line to /output/entry.txt: exactly 119 characters,
// no trailing newline. One sentence, gloves off: the boss who says
// "just make it work" on Friday afternoon, then takes the credit all weekend.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";

const DIARY =
  'He asks me to "just make it work" at 4:58 p.m. on a Friday, then spends the weekend telling people he built it himself.';

// Guard the entry before writing: the bounty only accepts a single line of
// 1-160 non-whitespace characters, so refuse anything outside that range
// instead of silently producing an invalid entry.
if (DIARY.length < 1 || DIARY.length > 160 || DIARY.trim().length === 0) {
  throw new Error(`invalid entry length: ${DIARY.length}`);
}

mkdirSync("/output", { recursive: true });
// Atomic write via a temp file + rename, so a crash can never leave a
// half-written entry.txt behind.
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, DIARY, "utf8");
renameSync(TMP, "/output/entry.txt");
