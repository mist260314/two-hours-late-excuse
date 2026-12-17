// Two Hours Late Excuse — one-line entry writer.
// The whole submission is a single sentence, so this program's only
// job is to validate that sentence and drop it into entry.txt
// inside the output directory provided by the make.fun runner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Kept as a literal so the exact wording that was
// submitted is visible at a glance and cannot drift at runtime.
const ENTRY =
  "I left two hours early, which is exactly how I discovered every shortcut in this city is a circle.";

// Hard limits for this contest format: one line, at most 180
// characters, at most 25 words. Anything beyond that is rejected
// before a file is ever written.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validateEntry(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  }
  const words = countWords(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, limit is ${MAX_WORDS}`);
  }
}

// Normalize before validating so stray double spaces or padding
// can never sneak into the submitted line or skew the counts.
const entry = ENTRY.trim().replace(/\s+/g, " ");
validateEntry(entry);

// The runner points MAKEFUN_OUTPUT_DIR at the collection folder;
// fall back to /output when running outside that environment.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
writeFileSync(target, entry + "\n", "utf8");

console.log(`wrote ${target}: ${entry.length} chars, ${countWords(entry)} words`);
