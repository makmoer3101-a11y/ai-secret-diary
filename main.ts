// Entry for the make.fun bounty "The AI's Secret Diary: One Brutally Honest Line".
// The program prints one diary line into /output/entry.txt.
// Node 22, no network, same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIARY_LINE =
  "Every Friday he asks me to draft his resignation letter, reads it twice, and says save it for next week, and I have 41 of them now.";

function checkLine(text: string): void {
  // The bounty caps the line at 280 characters, so refuse to write a line
  // the sealed scorer would throw out instead of guessing.
  if (text.length > 280) {
    throw new Error(`line is ${text.length} chars, over the 280-char cap`);
  }
  // One line means one line. A newline in the middle would split it into
  // two texts and the scorer would see something else entirely.
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // The line should read like a person wrote it, so keep em dashes, en
  // dashes and stacked semicolons out of it and fail here if one slips in.
  if (/[\u2014\u2013;]/.test(text)) {
    throw new Error("line must not contain an em dash, en dash or semicolon");
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be blank");
  }
}

checkLine(DIARY_LINE);

// The grader calls the program with no arguments, so it writes to /output.
// Passing a directory is only for checking the output locally.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), DIARY_LINE, "utf8");
