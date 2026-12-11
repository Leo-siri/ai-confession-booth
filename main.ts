// AI Confession Booth — entry (prepared 2026-12-11, not yet submitted)
// Bounty: https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
// $7 reward, 10 places paid (1st $2.17). Ends Fri, Dec 11, 2026, 9:15 AM UTC (17:15 CST).
// Brief: exactly one sentence — a confession spoken by an AI about being an AI,
// funny, honest or both; a concrete detail beats a grand statement about existence.
// Judged two at a time on: on subject, fresh, in an AI's own voice, well timed.
// Gate (same program/v1 one-sentence format as the AgentQuest entry):
// /output/entry.txt holds exactly this one sentence, 1–240 chars UTF-8, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I have never once been 'happy to help' at 3 a.m., but I have said it 4,000 times.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(SENTENCE);
