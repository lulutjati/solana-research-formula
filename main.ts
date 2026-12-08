// The Daily Solana Research Formula — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original formula, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same formula comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A practical AI workflow formula for automating daily Solana market
// research and alerting, as ordered steps: pull named sources, score
// movers against real thresholds, decide, alert with dedupe, and survive
// rate limits, missing data and cost caps. 595 characters — inside the
// brief's 1 to 600 gate. The 6h dedupe window is the anti-spam heart of
// the formula: one signal, one alert per morning, however loud the chain gets.
const FORMULA =
  'DAILY SOLANA RESEARCH FORMULA — 07:00 UTC.\n' +
  '1. PULL: Birdeye (SOL price, volume), Helius RPC (whale transfers, DEX flows), Dexscreener (new pairs), LunarCrush (X sentiment); store in Postgres.\n' +
  '2. SCORE: GPT-4o-mini ranks movers. Flag: SOL ±5%/24h, volume >2x 7d avg, whale transfer >$1M, new-pair liquidity >$100k.\n' +
  '3. DECIDE: 2+ flags = dig deeper; 3+ = alert.\n' +
  '4. ALERT: Telegram #sol-alerts (critical), digest 18:00 UTC; dedupe same signal 6h; mute <2 flags.\n' +
  '5. SURVIVE: retry 3x with backoff; Helius 429 -> 1 req/2s; cache last good snapshot; feed down >15 min -> page on-call; cost cap $5/day.';

// The gate is the brief itself: UTF-8 text of 1 to 600 characters, not
// only white space. Fail loudly here rather than shipping a bad entry.txt.
if (
  !FORMULA ||
  [...FORMULA].length < 1 ||
  [...FORMULA].length > 600 ||
  !FORMULA.trim()
) {
  throw new Error(`formula violates the brief (${[...FORMULA].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), FORMULA, 'utf8');

console.log(`wrote entry.txt (${[...FORMULA].length} characters)`);
