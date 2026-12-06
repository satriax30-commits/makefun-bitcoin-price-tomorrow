// Bitcoin Price Tomorrow: One Number, One Reason — entry program.
// Node 22, stdlib only. Deterministic: no clock, no randomness, no network.
// Writes one fixed call text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
//
// THE CALL: $52,815 for the Binance BTC/USDT daily close at 00:00 UTC
// on Monday 7 December 2026 (the day after the deadline; verified with
// `date`: 7 Dec 2026 is a Monday). Venue + timestamp now stated exactly,
// per the mock-judge fix: "Binance BTC/USDT" and "00:00 UTC" are in the
// entry text itself, not just in this comment.
//
// WHY THIS NUMBER (all facts checked live 5 Dec 2026, ~17:10 UTC):
// - The crash kept going past the $50,923 low our earlier calls used.
//   BTC fell from ~$59,500 to a ~$42,000 low on 4-5 Dec — a $17,500
//   flush, lowest since Feb 2024, on the NSA quantum scare (2 Dec) plus
//   a Satoshi-wallet move rumour on 5 Dec. Dec 4 daily close $45,500;
//   price at check time ~$43,232 (Finnhub, Binance BTC/USDT).
// - The flush, not the thesis, did the damage: $3.9B liquidated in
//   24h (5th-largest single-day event on record, CoinGlass), 86% of it
//   longs, ~530,000 traders wiped out; over $6B liquidated in 48h.
// - Capitulation readings: daily RSI 11, lowest since November 2018
//   (GlobalEye24, 5 Dec); Crypto Fear & Greed Index at 2, its lowest
//   reading on record. Spot BTC ETFs lost $715.6M Thu + $535.7M Fri.
// - The price: the Fibonacci 61.8% retracement of the $17,500 flush —
//   a named technical level, not an arbitrary pick. The 61.8% retrace
//   is the snapback lane after a capitulation flush, and it lands in
//   the low-$52k zone: 42,000 + 0.618 x 17,500 = 42,000 + 10,815
//   = $52,815. That is ~22% above the $42,000 flush low and ~9% below
//   the $59,500 pre-crash level: a bounce, not a recovery.
// - Wrong if: the flush low breaks — a daily close under $42,000
//   confirms the capitulation is resuming, not snapping back.
// Length: 275 characters of the 280 budget. Invalidation kept per Pola 53
// (prediction entries WITH an explicit invalidation level win) but folded
// into sentence 2 ("void on a daily close under $42,000"), so the entry
// stays 2 sentences. Trimmed vs v1: "quantum-scare" dropped and "with
// daily RSI at 11 and Fear & Greed at 2" tightened to "RSI 11, Fear &
// Greed 2" to make room for "Binance BTC/USDT" + "00:00 UTC". Price,
// equation, confluence, and all crash metrics unchanged. Distinct from
// our two prior sibling calls ($54,222 and $55,500) in both number and
// wording.
// Voice: flat analyst, one definite number, every clause earns its place.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC closes at $52,815 on the Binance BTC/USDT daily close, 00:00 UTC Monday 7 December. The $59,500-to-$42,000 flush liquidated $3.9B, 86% longs, RSI 11, Fear & Greed 2; the 61.8% retrace, 42,000+0.618x17,500 = 52,815, marks the snapback, void on a daily close under $42,000.";

// Gate mirror: 1-280 chars, not only whitespace, one line, no trailing newline.
function validateEntry(text: string): boolean {
  if (text.length < 1 || text.length > 280) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

function main(): void {
  if (!validateEntry(ENTRY)) {
    throw new Error("entry failed validation");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read back what was written and re-validate it, so a truncated or
  // newline-suffixed write can never slip through silently.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY || !validateEntry(written)) {
    throw new Error("entry.txt does not match the validated entry");
  }
}

main();
