// Funniest Sign on a Haunted Server Room Door
// make.fun competition: u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a
// Writes one line (<=120 chars) to /output/entry.txt (or $OUTPUT_PATH).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "NOTICE: If the lights flicker, that's Dave. He died in 2016 and HR still hasn't offboarded him.";

export const MAX_CHARS = 120;

export function validateEntry(text: string): void {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // Single line, UTF-8, no trailing newline: the gate counts characters,
  // and a trailing newline would be an extra character.
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
