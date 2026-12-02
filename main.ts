// Sell Sunscreen to a Vampire — make.fun one-liner entry.
//
// Writes a single pitch line (at most 199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: no input, no network,
// no randomness, no clock — the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a direct sales line to the vampire. The coffin misses him,
// the beach does not have to — SPF 100 buys back daylight, and the
// payoff flips a tan line against a flatline.
const LINE =
  "Your coffin called \u2014 it misses you, but the beach doesn't have to. " +
  "SPF 100: daylight, minus the dying. Finally, a tan line instead of a flatline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed scorer only accepts 1–199 characters of non-blank UTF-8
// text, so refuse to write anything that would fail the gate.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-199 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
