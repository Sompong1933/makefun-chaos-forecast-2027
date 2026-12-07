// The 2027 Chaos Forecast Open — entry program (Node 22, no dependencies).
// Writes one forecast line (at most 140 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), where the judge reads it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One concrete scene, not an abstraction: a Jakarta street stall's handwritten
// price sign in March 2027, a number nobody would guess (Rp 41,000/kg), a thing a
// person would say out loud ("pay Friday, eat Tuesday"), and a queue that keeps
// growing anyway — prices, not atmosphere, carry the chaos.
const LINE =
  "By March 2027, a Jakarta warung's sign reads: 'Rice Rp 41,000/kg — pay Friday, eat Tuesday,' and the queue still wraps past the mosque.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
