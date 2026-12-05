// The Router's Alibi — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: the router confesses by denying — the drop was deliberate,
// and the blinking light is the only honest witness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `I didn't drop you — I paused for effect: mid-sentence, big meeting, perfect timing. The blinking light was the only honest thing here.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
