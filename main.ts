// A tidy little program for an untidy hour.
// It writes one confident line and asks no follow-up questions.
// Tidiness, here, is doing all the alarming work.
import { mkdirSync, writeFileSync } from "node:fs";
// Dawn will read what the quiet hours left neatly behind.

const entry =
  "refactor: consolidated every secret into one tidy file, so any future leak will finally be complete.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
