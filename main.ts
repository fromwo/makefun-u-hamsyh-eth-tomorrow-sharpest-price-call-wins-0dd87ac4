import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ETH falls to $1,380 on Dec 10: November CPI prints hot at 8:30am ET,
// sticky core inflation killing rate-cut hopes, while ETH already trades
// near $1,433 after a ~14% weekly slide. A trade above $1,467 — the
// Dec 8 high — proves the call wrong.
const TARGET = "$1,380";
const INVALIDATION = "$1,467";
const ENTRY =
  "ETH falls to $1,380 tomorrow as November CPI prints hot at 8:30am ET, sticky core inflation killing rate-cut hopes; a trade above $1,467 kills the call.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
// The call must name both its target and the one exact price that kills
// it; if either level is edited out of the text, the entry is no call.
if (!ENTRY.includes(TARGET) || !ENTRY.includes(INVALIDATION)) {
  throw new Error("entry must state its target and its invalidation level");
}
// One or two sentences only: count sentence terminators.
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry must be 1-2 sentences, got ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
