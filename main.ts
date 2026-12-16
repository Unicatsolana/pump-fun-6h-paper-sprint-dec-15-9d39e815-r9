// Pump.fun 6H Paper Sprint (Dec 15), entry e9.
//
// Wiring only. All trading decisions live in strategy.ts; this file
// hands the strategy to the kit SDK shim in vendor/makefun-bot.ts
// and does nothing else. Keeping main.ts this thin is deliberate:
// the harness replays batches through the shim, and any logic here
// would sit outside the strategy the tournament actually graded.
//
// Harness terms this bot was built against:
//   - 10 SOL of paper capital at the start of the window.
//   - At most 5 open positions at once.
//   - Each buy is capped at 1% of the coin's real SOL reserve per
//     batch, so a seed target is reached tranche by tranche over
//     many batches, never in one order.
//   - 2-slot fill latency: an order placed on this batch fills
//     against a later curve state, which is why strategy.ts sizes
//     sells under the real reserve instead of trusting the quote
//     at decision time.
//   - Scored on net PnL over a fresh 6h final window, with
//     guardrails of at least 20 round-tripped coins and max
//     drawdown at most 50%.
//
// DEFAULT_PARAMS is the e9 tournament point: e8's selective
// regime with two allocation changes from a roughly 140-variant
// sweep over axes e8 had not touched (entry gates, late sizing,
// add gates, main exits, lane fractions). Breadth seeds halved
// to 0.5% of equity and the second seed wave waits for 30 SOL
// equity instead of 27. Rolling 6h median +10.91 SOL and top
// quartile +16.72 against e8's +10.57 / +16.54, guardrails 7/7
// on four failed-tx keys, dev grade-local +85.68 against e8's
// +84.92. The e8 record below is the base this retune started
// from; TEST_RESULTS.md carries the full tournament, including
// the stronger-on-paper variant that graded worse on dev and
// was rejected for it.
//
// DEFAULT_PARAMS was the e7 tournament point. Entry 6 graded
// +82.62 SOL dev but only +0.82 SOL median on rolling 6h
// windows, under entry 5's +1.07, and the final is a fresh 6h
// window. Entry 7 therefore runs a selective regime while
// marked equity is under 21 SOL — five full-size seed coins at
// 32% of equity, a 0.66x stop, adds refused when 50-slot price
// velocity is under -20%, guardrail lane banked at 1.05x — and
// the e6 breadth set past that equity. Rolling 6h: median
// +7.84 SOL, top quartile +15.43, guardrails 7/7. Dev
// grade-local: +72.24 SOL, drawdown 0.160, 2,546 fills over 98
// coins, ex-top3 +33.72 SOL — 19.58 under the +91.82 paid-10
// dev cutoff. The trade is deliberate: dev compounding is
// worth less than the fresh-window shape the final scores.
//
// No clock, environment, randomness, or network reads anywhere in
// the entry. The same batch sequence always produces the same
// orders, which is what makes the grade-local result reproducible
// byte for byte on regrade.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
