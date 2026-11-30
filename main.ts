// One-Line Language Roast — make.fun bounty u-kiencx-one-line-language-roast-2f3f1500.
//
// A deterministic program (Node 22, stdlib only, no network, no clock) that
// writes exactly one roast line about a programming language to
// /output/entry.txt. The line is a single line of at most 160 characters:
// it names the language up front, lands a fresh joke about a quirk every
// TypeScript developer recognises, and packs the punch into the last words.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Two runs write the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: one line, 83 characters. TypeScript sells itself as JavaScript
// made safe by a strict type system — then `any` lets any value slip past
// the whole contract, so the 400-page prenup never actually binds anything.
// The line was counted by the program itself on every run (83, within 1-160).
const ROAST =
  "TypeScript is JavaScript with a 400-page prenup that still lets `any` cheat on you.";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const line = ROAST;
  if (line.length < 1 || line.length > 160) {
    fail(`roast must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    fail("roast must be a single non-blank line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
