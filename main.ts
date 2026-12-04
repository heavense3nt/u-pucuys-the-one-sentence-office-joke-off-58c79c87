import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// One original office-life joke, exactly one sentence.
// Setup leans on the tired "we're a family here" line every boss
// recites; the twist answers it with the one family punishment
// nobody expects at work.
const joke =
  "My boss said we're a family, so I asked for a raise and he grounded me.";

// Self-check against the gate before writing: exactly one sentence,
// 1-199 characters, not only whitespace. Fail loudly instead of
// shipping an invalid entry.
const trimmed = joke.trim();
const sentenceEnders = (trimmed.match(/[.!?]/g) ?? []).length;
if (
  trimmed.length < 1 ||
  trimmed.length > 199 ||
  sentenceEnders !== 1 ||
  !trimmed.endsWith(".")
) {
  throw new Error(`joke fails gate: ${JSON.stringify(joke)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
