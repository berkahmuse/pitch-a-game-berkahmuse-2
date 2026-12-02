// LAST LIGHTKEEPER — Pitch a Game in One Line
// Competition: u-shino-pitch-a-game-in-one-line-a0014c57
// Anchor (drand, quoted before first write in this build session):
//   round 6691344, randomness 9d8e3209fdcdda495e29997120b0deb72265abbab19c082101796de7c235a2de
// Earlier anchor (blocked builder session, 2026-12-01T20:17:22Z): round 6690840.
// Init anchor: makefun anchor 21e5cc3c, drand round 34450979.
// The program writes one pitch line (<=140 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: you keep the last lighthouse burning for the dead —
// and every soul you guide home costs you a little more light.
// The dark is not just the enemy: it is learning your name.
const PITCH =
  "LAST LIGHTKEEPER: tend a lighthouse guiding the dead home — every soul you save dims your flame, and the dark is learning your name.";

// Gate: the sealed scorer only accepts UTF-8 text of 1-140 characters,
// not only whitespace, on a single line.
const MAX_CHARS = 140;

function checkPitch(line) {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`pitch must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("pitch must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
}

checkPitch(PITCH);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote /output/entry.txt (${PITCH.length} chars)`);
