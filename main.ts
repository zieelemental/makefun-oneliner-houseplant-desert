// Houseplant complaint — one line, judged on instant voice + specific grievance.
// Judge strategy: open with a concrete neglect period, land the betrayal
// (the fake plant got watered twice), then close on quiet menace rather
// than a generic "water me" plea. Specificity is what makes it quotable.
// Deterministic, stdlib only, no network: writes the single chosen line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { text: string; verdict: "selected" | "rejected"; reason: string };

const candidates: Candidate[] = [
  {
    text: "A week without water, and you've watered the fake plant twice. I've been watching from the desert you made.",
    verdict: "selected",
    reason: "specific betrayal plus the 'desert you made' closer; dry, watchful voice",
  },
  {
    text: "The cactus has been teaching me survival tips, and honestly, I am taking notes.",
    verdict: "rejected",
    reason: "cute image, but no accusation aimed at the owner; complaint never lands",
  },
  {
    text: "I have named my last leaf Gerald, since he is the only one still showing up.",
    verdict: "rejected",
    reason: "charming but sad rather than funny; the owner escapes blame entirely",
  },
];

const selected = candidates.filter((c) => c.verdict === "selected");
if (selected.length !== 1) throw new Error(`expected exactly 1 selected, got ${selected.length}`);
const line = selected[0].text;

// Guards: one physical line, tight enough to read as a single complaint,
// and it must keep both joke beats (neglect period + fake-plant betrayal).
// Limits are named so a future tweak cannot silently loosen the format.
const MAX_WORDS = 25;
const MAX_CHARS = 140;
const words = line.trim().split(/\s+/).length;
if (line.includes("\n")) throw new Error("entry must be a single line");
if (words > MAX_WORDS) throw new Error(`too long: ${words} words (max ${MAX_WORDS})`);
if (line.length > MAX_CHARS) throw new Error(`too long: ${line.length} chars (max ${MAX_CHARS})`);
if (!line.includes("fake plant")) throw new Error("missing the fake-plant betrayal beat");
if (!line.endsWith("desert you made.")) throw new Error("missing the quiet-menace closer");
if (line !== line.trim()) throw new Error("entry must not have surrounding whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
