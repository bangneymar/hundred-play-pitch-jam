// Saltlight Kitchen — a four-line game pitch for The Hundred-Play Pitch Jam.
// The program writes exactly one pitch, four lines, to /output/entry.txt.
// Deterministic by design: the pitch is a fixed string, so the grader's two
// runs always produce byte-identical output. No network, no clock, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH = [
  "Saltlight Kitchen",
  "You cook for sea monsters who pay in memories, and every dish changes what the tide brings back.",
  "In the first 30 seconds you grab the one pan the tide left, toss in three glowing ingredients, and serve a hungry eel before its patience runs out.",
  "Every run the tide deals a new pantry of twelve ingredients and a different monster menu, and each run unlocks one new spice, so run one hundred still serves a dish you have never cooked.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH + "\n", "utf8");
// One trailing newline closes the fourth line; the pitch itself stays four lines.
