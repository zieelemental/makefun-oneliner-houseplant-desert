// Rejected: cactus teaching survival, naming last leaf. Winner: specific betrayal (fake plant watered twice) + quiet menace in 'desert you made'; week of neglect drives the joke, tight text-message voice.
// Deterministic, stdlib only, no network: writes the single chosen line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "A week without water, and you've watered the fake plant twice. I've been watching from the desert you made.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
