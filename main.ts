import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A 3am text from the fridge: dry, needy, and fixated on the one box
// nobody has replaced since it moved in. No light jokes, no leftovers.
const entry =
  "quick question: the baking soda from 2022 — is it absorbing odors, or is it the odor now? asking at 3am because i live here.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validate(text: string): void {
  const chars = [...text].length; // count code points, as the gate does
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.includes("\n") || text.includes("  ")) {
    throw new Error("entry must be one clean single line");
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
