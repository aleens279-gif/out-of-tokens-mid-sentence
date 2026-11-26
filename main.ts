// Out of Tokens, Mid-Sentence — writes one line to /output/entry.txt
// Gate: 110 chars (max 140), one line, no trailing newline. Verified by running node main.ts.
// Twist: the error message itself runs out of tokens while explaining the outage.
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "Error: out of tokens",
  "mid-sentence. This message",
  "was supposed to explain",
  "what happened, but it",
  "also ran out of—",
];

const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
