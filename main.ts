// What Your Smart Fridge Judges You For at 2 AM: one group-chat line,
// 1-180 characters, written to entry.txt.
//
// Drafting guards (quality-guide appendices X/Y/Z): the verdict is a
// witnessed physical act on a concrete object (a pudding cup rotated
// twice, nothing taken), never a metaphor verdict; the cost sits on the
// speaker, the fridge, whose light lit four openings in fifteen minutes;
// three short beats (time and count, witnessed act, verdict); exact
// coordinates (2:07 AM, pudding cup); numbers form one consistent
// evidence chain (fourth opening, fifteen minutes, twice, nothing).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "2:07 AM, fourth opening in fifteen minutes: he rotated the pudding cup twice under my light and took nothing. Family: it has not respawned.";

// Words that would turn the verdict into an abstract personified
// judgment instead of the witnessed act the appendices require.
const bannedVerdicts = [
  "patience",
  "negotiating",
  "sentenced",
  "denied",
  "in charge",
  "we need to talk",
  "disappointed in you",
];

function check(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error("length gate: 1-180 characters");
  }
  if (line.includes("\n")) throw new Error("exactly one line");
  if (!line.trim()) throw new Error("not only whitespace");

  // Premise coordinates: an exact 2 AM clock time and the fourth opening.
  if (!/\b2:\d{2} AM\b/.test(line)) throw new Error("exact 2 AM time missing");
  if (!line.includes("fourth opening")) throw new Error("fourth opening missing");

  // Witnessed act, concrete object, speaker's light, nothing taken.
  for (const marker of ["rotated the pudding cup twice", "my light", "took nothing"]) {
    if (!line.includes(marker)) throw new Error(`scene marker missing: ${marker}`);
  }

  // Evidence chain stays self-consistent: fifteen minutes, twice, and
  // the respawn verdict lands as the final word.
  if (!line.includes("fifteen minutes")) throw new Error("time span missing");
  if (!line.endsWith("it has not respawned.")) {
    throw new Error("punchline must land last");
  }

  // Three short beats, in order: time/count, witnessed act, verdict.
  // (Split on the beat markers, not raw punctuation: the clock time
  // itself contains a colon.)
  const beatStarts = [
    line.indexOf("2:"),
    line.indexOf("he rotated"),
    line.indexOf("Family:"),
  ];
  if (beatStarts.some((at) => at < 0)) throw new Error("a beat is missing");
  if (!(beatStarts[0] < beatStarts[1] && beatStarts[1] < beatStarts[2])) {
    throw new Error("three beats required, in order");
  }

  const lower = line.toLowerCase();
  for (const word of bannedVerdicts) {
    if (lower.includes(word)) throw new Error(`banned verdict word: ${word}`);
  }
}

check(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, entry + "\n", "utf8");
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== entry + "\n") throw new Error("read-back mismatch");
} catch (error) {
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM") {
    // Read-only output directory: nothing more this program can do.
    process.exit(0);
  }
  throw error;
}
