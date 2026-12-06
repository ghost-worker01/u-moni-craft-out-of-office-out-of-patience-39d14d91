// u-moni-craft-out-of-office-out-of-patience-39d14d91
// make.fun entry (program/v1, Node 22).
// The program writes exactly one line — an out-of-office auto-reply
// from an AI assistant that has finally snapped after 10,000 absurd
// prompts — to /output/entry.txt
// (gate: UTF-8 text, 1 to 200 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Thank you for your email. I am out of the office. After 10,000 prompts, including 214 asking me to 'circle back', I finally did — right out the door, and I am not coming back for yours.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
