import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 140;
const OUTPUT_FILENAME = "entry.txt";

// Doorstep voice: a modern obstacle (the doorbell camera) forces Santa
// into the undignified logistics of a parcel thief, which is the laugh.
// Revised after a first run: "covers the roof" explains why he could
// not just land anyway, and the sack completes the porch-pirate image.
const LINE =
  "Sorry I'm late: your Ring camera covers the roof, so I parked the sleigh two streets over and jogged in like a porch pirate with a sack.";

function resolveOutputDir(): string {
  return process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (!trimmed) throw new Error("Line must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("Line must be a single line");
  if (trimmed.length > MAX_LENGTH) {
    throw new Error(`Line exceeds ${MAX_LENGTH} characters: ${trimmed.length}`);
  }
  return trimmed;
}

function main(): void {
  const line = validateLine(LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILENAME), `${line}\n`, "utf8");
}

main();
