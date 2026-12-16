// Momentum pullback bot, Dec 15 pump.fun paper sprint, entry e8.
//
// One constraint shapes the whole design: a buy in a single batch
// spends at most 1% of the coin's real SOL reserve. Nobody opens
// at full size here. A position gets built tranche by tranche
// over many batches, and it only reaches real size if the move
// stays alive long enough to keep feeding it. Capital is 10 SOL
// and the score is net PnL, so a large number needs one coin
// that runs hard, a seed inside it early, and banked profit from
// that same coin recycled into a bigger cost basis. Thin
// positions across many quiet coins never compound; the batch
// cap starves each one before it matters.
//
// The entry filter asks for violence first, then a small
// give-back. Price must sit at least 120% over its level roughly
// 200 slots back, and 8-15% under the peak print at the same
// time. Paying the peak tick means buying the top of the first
// wave and eating the first pullback at full seed. Waiting for
// a deeper dip reads safer and grades worse: past roughly 15%
// under peak on a bonding curve, the coin is usually dumping,
// and deep-dip forward returns on this tape are negative. The
// band stays narrow on purpose. Most batches qualify nothing.
//
// Why breadth is timed to equity, in one paragraph: the opening
// 10 SOL can fund about ten full-ladder seed coins before the
// batch cap and the five-position limit turn every extra entry
// into dilution. Entry 5 stopped there, and on the dev tape it
// then sat on banked cash for most of the window — average open
// positions measured 0.13 — while later runners printed without
// it. Entry 6 spends banked profit on breadth instead: a second
// seed wave once marked equity reaches 27 SOL, and a tiny sniper
// lane on young curves once it reaches 60 SOL. Both gates matter
// more than the lanes behind them. The same sniper lane without
// its equity gate graded +37.8 SOL sim mean against +84.6 gated,
// because an early tiny position in a coin marks it held-before
// and bars it from the seed ladder when it later qualifies; the
// bot ends up owning slivers of its own future seed coins. A
// third seed wave, a bigger second wave, and guardrail-lane
// waves all graded worse for the mirror reason: past the second
// wave, extra breadth spends the runner's banked profit on coins
// that never run, and the equity that should pyramid the next
// violent setup is already committed at seed size elsewhere.
// The harvest pair is coupled the same way. Banks at 40% per
// rung with a 20% skim every 3 slots graded +88.6 sim mean;
// either half alone, at entry 5's other setting, graded under
// entry 5. Heavy banks recycle cash into the wave and sniper
// lanes while the lighter, faster skim keeps a stub riding
// without dribbling the position away between rungs. Adds
// demanding 2 SOL of decayed inflow belong to the same picture:
// tranche buying at the 1% batch cap is slow, so each tranche
// has to be spent where live demand is still arriving, not where
// a mark merely stayed high after the flow left.
//
// Four mechanisms support that core:
//   * seed-lane entries in the first 10 merely-active coins,
//     built to full ladder size — on this tape that lane, not
//     the violent-momentum filter (14 qualifying mints in 24h),
//     is where the money is — plus a tiny guardrail lane that
//     racks up the remaining round trips for the 20-coin
//     guardrail a 6h final demands;
//   * winner tiers that raise a held coin's cost target, as a
//     fraction of marked equity, each time its best mark crosses
//     a rung — size follows payoff already shown, not hoped for;
//   * partial banks at mark rungs and a light skim between them,
//     recycling cash toward the next seed while a stub rides;
//   * exits for losers (stop versus cost, reserve collapse, flow
//     reversal, stale tape, time stop) and a trailing exit that
//     arms only after the position has proven itself.
//
// When marked equity falls well under its running peak, a brake
// shrinks every cost target. It never forces a sale. The trough
// is usually marks plunging on open positions, and selling into
// it locks in the loss the trailing exit exists to sidestep.
//
// Entry e7 changes what the bot optimizes. Entry 6 graded
// +82.62 SOL on the 24h dev window but its rolling 6h median
// was +0.82 SOL, under entry 5's +1.07, and the final is a
// fresh 6h window, so dev compounding was measuring the wrong
// thing. In a fresh window the equity gates rarely open and
// full-size breadth into the first merely-active coins dilutes
// before any runner can compound. So while marked equity is
// under 21 SOL the bot runs a selective early regime: five
// full-size seed coins instead of ten, sized at 32% of equity
// instead of 25%, cut at 0.66x cost instead of 0.62x, and adds
// refused when price velocity over 50 slots is under -20% —
// tranches follow a price still moving, not only flow still
// arriving. The tiny guardrail lane (banked at 1.05x now)
// carries the round-trip count and promotes its runners into
// the ladder, which keeps the option on a violent coin without
// paying full seed size for every active mint. Past 21 SOL
// equity the e6 breadth set takes over unchanged. Measured on
// seven rolling 6h windows: median +7.84 SOL, top quartile
// +15.43, guardrails 7/7, against e6's +0.82 / +6.96 and e5's
// +1.07 median. The cost is dev: +72.24 SOL grade-local,
// 19.58 under the +91.82 paid-10 cutoff and under e5's +74.89,
// because the selective regime gives up some 24h compounding.
// TEST_RESULTS.md carries both sets of numbers.
//
// Entry e8 keeps the e7 regime and retunes its allocation on
// the same rolling measurement, roughly 110 variants over axes
// e7 had not swept: guardrail promotion threshold and sizing,
// skim and bank timing, mint age at entry, breadth ranking, and
// a window-age floor under the regime. Four changes survived
// multi-key confirmation. Early seeds size at 36% of equity
// instead of 32% (0.37 collapses the median, 0.34 leaves money
// on the median window); the guardrail lane banks at 1.06x
// instead of 1.05x; the selective regime also holds for the
// first 33,585 elapsed slots (about the first third of a 6h
// window) even if equity crosses 21 SOL early, because a fast
// first runner is exactly when switching to ten-coin breadth
// dilutes the compounding that runner just funded; and the
// skim runs every 4 slots instead of 3. Rolling 6h, key 11:
// median +10.57 SOL, top quartile +16.54, guardrails 7/7,
// against e7's +7.84 / +15.43; across four failed-tx keys the
// median and top quartile each beat e7 on three keys. Dev
// sim means also rise (4-key +77.03 against e7's +75.47,
// 8-key +71.43 against +67.32), so this time the rolling gain
// does not cost dev. Dead ends measured this round: mint-age
// caps and breadth ranking modes (no effect — candidates do
// not compete for the same slot), breadth momentum gates
// (median halves), guardrail targets past 22 (dev collapses),
// and tier marks raised (one key's median falls to +3.78).
// One mechanical fix rides along: exit sells are not queued
// when the curve's real reserve is under 0.005 SOL, because a
// collapsed-reserve dust position otherwise re-queues its exit
// every batch — 265k rejected sells on dev before the fix, 437
// after, with the rolling numbers unchanged or better.
// TEST_RESULTS.md carries the tournament record.
//
// Sells are chunked so the quoted SOL out stays under the coin's
// real reserve; the harness rejects a sell whose quote exceeds it.
// Decisions read batch slots and events only — no clock, no
// environment, no randomness, no network — so a replay of the same
// batches always produces the same orders.

import type { Batch, BotState, OrderInput } from './vendor/makefun-bot.ts';

export interface Params {
  // Main entry filter. Sentinels: maxAge 0 = no age limit,
  // ret50Min / ret200Min / flowRMin at -9 = that check is off.
  rMin: number;
  rMax: number;
  minTrades: number;
  minBuyers: number;
  minBuyShare: number;
  flowMin: number;
  flowHalfLife: number;
  maxAge: number;
  launchMultMin: number;
  dipMin: number;
  dipMax: number;
  ret50Min: number;
  ret200Min: number;
  flowRMin: number;
  maxPositions: number;
  reentryCooldown: number;
  // Position sizing. A new position aims at seedFrac of marked
  // equity, never under seedFloor SOL. Each tier replaces that
  // fraction once the best mark multiple reaches its rung, so a
  // coin that doubled gets sized like a coin that doubled.
  seedFrac: number;
  seedFloor: number;
  tierMarks: number[];
  tierFracs: number[];
  capUse: number;
  buyEvery: number;
  addMaxMult: number;
  addFlowMin: number;
  addDipMax: number;
  cashReserveFrac: number;
  // Harvest settings. Crossing a bankMarks rung sells bankFrac
  // of the position; with bankRepeat on, the same rung sells
  // again after price pushes bankRepeatMult past the last bank,
  // at least bankRepeatEvery slots later. The skim sells
  // skimFrac every skimEvery slots while the mark holds over
  // skimArmMult and skimPct over cost.
  bankMarks: number[];
  bankFrac: number;
  skimPct: number;
  skimArmMult: number;
  skimFrac: number;
  skimEvery: number;
  bankRepeat: number;
  bankRepeatMult: number;
  bankRepeatEvery: number;
  // Exits.
  stopMult: number;
  trailArmMult: number;
  trailDrop: number;
  rExit: number;
  flowExit: number;
  staleSlots: number;
  timeStop: number;
  timeStopMult: number;
  // Breadth lane for the round-trip guardrail. breadthScoreFlow 1
  // ranks breadth candidates by flow instead of sending them last.
  breadthTarget: number;
  breadthFrac: number;
  breadthFlow: number;
  breadthTrades: number;
  breadthBuyers: number;
  breadthRMin: number;
  breadthRMax: number;
  breadthAge: number;
  breadthScoreFlow: number;
  // Drawdown brake: cost targets scale by brakeF1 once equity
  // drawdown passes brakeDd1, by brakeF2 past brakeDd2. New entries
  // stop entirely past entryDdStop (9 = never).
  brakeDd1: number;
  brakeF1: number;
  brakeDd2: number;
  brakeF2: number;
  entryDdStop: number;
  // e5 method switches. Every default below reproduces e4 exactly;
  // the tournament turns them on one family at a time.
  // useMarks: 1 reads only the order caps (buy cap, sellable cap)
  // from the batch marks for held or pending mints; 2 also reads
  // price, reserve, and sell quotes from marks. Marks carry the
  // harness's own-fill offset; raw event reserves do not, which is
  // why e4 ate 286 buy rejects for max_order_size on dev. Mode 2
  // grades worse: offset-inflated marks fire tiers and banks on
  // paper gains the raw curve has not paid yet.
  useMarks: number;
  minBuyAmt: number;
  sellCapFrac: number;
  sellChunks: number;
  // Breadth-lane redesign: cap a breadth position's cost target
  // until its mark proves a tier, exit it faster, reserve slots
  // for the main lane, rank or filter it by momentum, and let it
  // re-enter after cooldown. 0 / -9 / 9 sentinels keep e4.
  breadthCapFrac: number;
  breadthTimeStop: number;
  breadthStopMult: number;
  breadthSlots: number;
  breadthRet200Min: number;
  breadthRet50Min: number;
  breadthScoreMode: number;
  breadthReentry: number;
  // A coin that already proved a 1.8x mark waits only cooldownWin
  // slots before qualifying again (0 = same as reentryCooldown
  // when set equal; default keeps e4's single cooldown).
  cooldownWin: number;
  // Extreme momentum may be bought nearer the peak: ret200 at or
  // over extremeRet relaxes the dip ceiling to extremeDipMax.
  extremeRet: number;
  extremeDipMax: number;
  // Adds may bypass the average-cost cap on a real dip from peak.
  addDipBypass: number;
  // Cost target never exceeds reserveCapMult times real reserve.
  reserveCapMult: number;
  // Guardrail lane (lane 3): tiny quick-cycle positions whose only
  // job is the 20-coin round-trip guardrail in a 6h final, where
  // the seed lane alone round-trips 11-15 coins. It enters only
  // while total round trips plus committed positions sit under
  // guardTarget, caps cost at guardCapFrac of equity, and exits
  // on a small bank, a tight stop, or a short clock. 0 = off.
  guardTarget: number;
  guardCapFrac: number;
  guardTimeStop: number;
  guardStopMult: number;
  guardBankMult: number;
  guardSlots: number;
  guardRMin: number;
  guardTrades: number;
  guardBuyers: number;
  guardFlow: number;
  // Total open cost may not pass exposureCap times equity
  // (0 = off), and past ddExit equity drawdown losing positions
  // are sold instead of merely shrinking future targets (0 = off).
  exposureCap: number;
  ddExit: number;
  // Second seed wave: once marked equity reaches waveEquity SOL,
  // the seed lane may open waveExtra more coins past breadthTarget.
  // Early breadth dilutes; breadth bought with banked profit is a
  // different trade. 0 = off.
  waveExtra: number;
  waveEquity: number;
  // A guardrail position whose mark reaches guardPromoteMult is
  // promoted to the seed lane instead of banked out tiny. 0 = off.
  guardPromoteMult: number;
  // e6 mechanisms, all default-off in DEFAULT_PARAMS comments below;
  // the e6 tournament turns them on one family at a time.
  adaptiveChunks: number;
  capMode: number;
  rotateArm: number;
  rotateMaxMark: number;
  rotateMinAge: number;
  rotateCashFrac: number;
  timeStopBest: number;
  addPriority: number;
  mainReserveSlots: number;
  skimReload: number;
  trailMarkDrop: number;
  addStrongFlow: number;
  trailWiden: number;
  waveSeedFrac: number;
  bankPeakDrop: number;
  bankPeakFrac: number;
  staleFlatAge: number;
  staleFlatMark: number;
  staleFlatFlow: number;
  // Sniper lane (lane 4): tiny early entries on young curves,
  // quick bank/stop/clock exits, promotion of runners to the
  // seed lane. snipTarget 0 = off.
  snipTarget: number;
  snipCapFrac: number;
  snipSlots: number;
  snipRMin: number;
  snipRMax: number;
  snipTrades: number;
  snipBuyers: number;
  snipFlow: number;
  snipBankMult: number;
  snipStopMult: number;
  snipTimeStop: number;
  snipPromoteMult: number;
  snipAge: number;
  snipEquityMin: number;
  snipMaxCommitted: number;
  wave2Equity: number;
  wave2Extra: number;
  wave3Equity: number;
  wave3Extra: number;
  guardWaveEquity: number;
  guardWaveExtra: number;
  reentryAfterSmall: number;
  mainSeedMult: number;
  rExitHigh: number;
  peakFlowExitFrac: number;
  // e7 regime switch: while marked equity is under regimeEquity
  // (or elapsed slots under regimeSlots), the bot runs the
  // selective early set — fewer full-size seed coins, a tighter
  // stop, bigger seed fraction — because in a fresh 6h window
  // full-size breadth into merely-active coins dilutes before
  // any runner can compound, while the tiny guardrail lane plus
  // promotion keeps the option on runners. Once equity proves
  // itself, the e6 breadth set takes over for compounding.
  // 0 = off (pure e6).
  regimeEquity: number;
  regimeSlots: number;
  earlyBreadthTarget: number;
  earlyStopMult: number;
  earlySeedFrac: number;
  // Velocity-decay exit: a proven position (best mark over
  // velArmMult) exits when its price velocity over velHorizon
  // slots falls to -velDrop or worse, whatever the level versus
  // peak says. 0 = off.
  velArmMult: number;
  velHorizon: number;
  velDrop: number;
  // Adds also require price velocity over 50 slots of at least
  // addVelMin (-9 = off): tranches follow a price still moving,
  // not only flow still arriving.
  addVelMin: number;
  // Early-regime-only variants of the velocity add gate, trail
  // arm, and time stop. -9 / 0 = use the global setting.
  earlyAddVelMin: number;
  earlyTrailArmMult: number;
  earlyTimeStop: number;
  // Exit sells on a curve whose real reserve is under this many
  // SOL are not queued at all: the reserve has collapsed and the
  // sell can only reject, batch after batch (one mint produced
  // 265k rejected sells on dev). The dust position stays open
  // either way. 0 = always queue.
  dustExitSkip: number;
}

export const DEFAULT_PARAMS: Params = {
  // Entry band: violent momentum bought 8-15% under peak, on a
  // curve holding 4-60 SOL of real reserve. Under 4 SOL the 1%
  // batch cap makes tranches too small to matter; over 60 the
  // move has usually matured and the easy multiple is gone.
  rMin: 4,
  rMax: 60,
  minTrades: 25,
  minBuyers: 15,
  minBuyShare: 0.5,
  flowMin: 0.8,
  flowHalfLife: 250,
  maxAge: 3000,
  launchMultMin: 1,
  dipMin: 0.85,
  dipMax: 0.92,
  ret50Min: -9,
  ret200Min: 1.2,
  flowRMin: -9,
  maxPositions: 5,
  reentryCooldown: 400,
  // Seed target is a quarter of marked equity, floored at 1.25
  // SOL: e4's 2 SOL floor forced full-size seeds into the first
  // coins of a fresh window, and the rolling 6h windows that
  // broke the 50% drawdown guardrail all started that way. A
  // runner that keeps proving itself may reach 180% of equity in
  // cost, capped at 30% of the coin's real reserve so the exit
  // quote can actually be paid. Adds stop once price passes 1.4x
  // the position's average cost and need strong live inflow
  // (1.5 SOL decayed) behind them, not merely a high mark.
  seedFrac: 0.25,
  seedFloor: 1.25,
  tierMarks: [1.4, 2.0, 3.0, 4.5],
  tierFracs: [0.12, 0.35, 0.9, 1.8],
  capUse: 1.0,
  buyEvery: 1,
  addMaxMult: 1.4,
  addFlowMin: 2,
  addDipMax: 0.7,
  cashReserveFrac: 0.03,
  // Banks sell 30% at every rung from 1.5x upward, and the skim
  // between rungs sells 30% every 6 slots past a 1.8x mark. That
  // heavy skim only pays because sells are chunked (below): in
  // e4 one sell order per batch dribbled out under the reserve
  // cap, so harvesting late was harvesting never.
  bankMarks: [1.5, 2, 3, 5, 8],
  bankFrac: 0.4,
  skimPct: 0.1,
  skimArmMult: 1.8,
  skimFrac: 0.2,
  skimEvery: 4,
  bankRepeat: 1,
  bankRepeatMult: 1.25,
  bankRepeatEvery: 20,
  // Losers get cut at 0.68x cost. The trail sits 25% under peak
  // price and arms only after a 1.8x best mark, because entries
  // start below the peak by design: a tighter or earlier trail
  // reads an ordinary second pullback as a reversal and exits
  // runners that were merely pausing.
  stopMult: 0.62,
  trailArmMult: 1.8,
  trailDrop: 0.25,
  rExit: 1.2,
  flowExit: -8,
  staleSlots: 3000,
  timeStop: 350,
  timeStopMult: 1.05,
  // The seed lane opens only 10 merely-active coins at full
  // ladder size; e4's 24 diluted equity across coins that never
  // ran and doubled drawdown. The guardrail lane below racks up
  // the remaining round trips at tiny size instead. Breadth
  // seeds halved to 0.5% of equity in e9: at 1% they taxed
  // the median rolling window without buying trips the
  // guardrail lane was not already carrying, and 0.25% gave
  // the dev gain back.
  breadthTarget: 10,
  breadthFrac: 0.005,
  breadthFlow: 0.8,
  breadthTrades: 25,
  breadthBuyers: 15,
  breadthRMin: 4,
  breadthRMax: 60,
  breadthAge: 3000,
  breadthScoreFlow: 0,
  brakeDd1: 0.2,
  brakeF1: 0.4,
  brakeDd2: 0.32,
  brakeF2: 0.2,
  entryDdStop: 9,
  useMarks: 0,
  // Tranches under 0.03 SOL mostly die as zero-amount rejects or
  // pay tx fees to move nothing; skipping them grades higher.
  minBuyAmt: 0.03,
  sellCapFrac: 0.92,
  // Six sell orders per exit or harvest, each under the reserve
  // cap, in the same batch. This is the single biggest e5 change:
  // e4's one-order sells took many batches to leave a position
  // whose quote exceeded the cap, at whatever price remained.
  sellChunks: 6,
  breadthCapFrac: 0,
  breadthTimeStop: 0,
  breadthStopMult: 0,
  breadthSlots: 9,
  breadthRet200Min: -9,
  breadthRet50Min: -9,
  breadthScoreMode: 0,
  breadthReentry: 0,
  cooldownWin: 400,
  extremeRet: 99,
  extremeDipMax: 0.92,
  addDipBypass: 0,
  reserveCapMult: 0.6,
  // Guardrail lane on, with the same entry gates as the seed
  // lane: looser gates let it snipe future seed coins at tiny
  // size before they qualified for the ladder, which cost more
  // than the guardrail is worth. Same gates make it pure
  // overflow once the seed lane's 10 are spoken for.
  guardTarget: 22,
  guardCapFrac: 0.03,
  guardTimeStop: 80,
  guardStopMult: 0.85,
  guardBankMult: 1.06,
  guardSlots: 3,
  guardRMin: 4,
  guardTrades: 25,
  guardBuyers: 15,
  guardFlow: 0.8,
  exposureCap: 0,
  ddExit: 0,
  waveExtra: 5,
  // e9: the second seed wave waits for 30 SOL of marked
  // equity instead of 27. Opening five extra coins at 27
  // diluted the runner that had just funded them; at 30 the
  // same wave lifts dev PnL and the top-quartile rolling
  // windows. 28 and 32 both grade worse on dev, so 30 is
  // the measured point.
  waveEquity: 30,
  guardPromoteMult: 1.5,
  adaptiveChunks: 0,
  capMode: 0,
  rotateArm: 0,
  rotateMaxMark: 1.05,
  rotateMinAge: 120,
  rotateCashFrac: 0.15,
  timeStopBest: 0,
  addPriority: 0,
  mainReserveSlots: 0,
  skimReload: 0,
  trailMarkDrop: 0,
  addStrongFlow: 0,
  trailWiden: 0,
  waveSeedFrac: 0,
  bankPeakDrop: 0,
  bankPeakFrac: 0.5,
  staleFlatAge: 0,
  staleFlatMark: 1.0,
  staleFlatFlow: 0.2,
  snipTarget: 120,
  snipCapFrac: 0.01,
  snipSlots: 2,
  snipRMin: 0.5,
  snipRMax: 6,
  snipTrades: 3,
  snipBuyers: 3,
  snipFlow: 0.2,
  snipBankMult: 1.15,
  snipStopMult: 0.7,
  snipTimeStop: 120,
  snipPromoteMult: 1.8,
  snipAge: 600,
  snipEquityMin: 60,
  snipMaxCommitted: 5,
  wave2Equity: 1e9,
  wave2Extra: 0,
  wave3Equity: 1e9,
  wave3Extra: 0,
  guardWaveEquity: 1e9,
  guardWaveExtra: 0,
  reentryAfterSmall: 0,
  mainSeedMult: 1,
  rExitHigh: 0,
  peakFlowExitFrac: 0,
  regimeEquity: 21,
  regimeSlots: 33585,
  earlyBreadthTarget: 5,
  earlyStopMult: 0.66,
  earlySeedFrac: 0.36,
  velArmMult: 0,
  velHorizon: 30,
  velDrop: 0,
  addVelMin: -9,
  earlyAddVelMin: -0.2,
  earlyTrailArmMult: 0,
  earlyTimeStop: 0,
  dustExitSkip: 0.005,
};

const LAMPORTS = 1e9;
const NEVER = -1e9;

// Everything the bot remembers about one mint across batches.
interface CoinTrack {
  bornSlot: number;
  launchPx: number;
  tradeCount: number;
  buyCount: number;
  buyerSet: Set<string>;
  // Signed SOL flow, exponentially decayed toward the slot it was
  // last updated at; read it through flowAt() for the current slot.
  flowSol: number;
  flowAtSlot: number;
  peakPx: number;
  lastTradeAt: number;
  // Position bookkeeping, reset each time a fresh entry is opened.
  enteredAt: number;
  lastBuyAt: number;
  lastSkimAt: number;
  exitedAt: number;
  heldBefore: boolean;
  // Which lane opened the current position: 1 main, 2 breadth.
  lane: number;
  bestMarkMult: number;
  bankedRungs: Set<number>;
  lastBankPx: number;
  lastBankAt: number;
  lastPeakBankAt: number;
  peakFlow: number;
  cooldownSlots: number;
  // Recent trade prices for lookback returns. pxHist[histStart..]
  // is the live window; older entries are pruned lazily.
  pxHist: { slot: number; price: number }[];
  histStart: number;
}

function freshTrack(slot: number): CoinTrack {
  return {
    bornSlot: slot,
    launchPx: 0,
    tradeCount: 0,
    buyCount: 0,
    buyerSet: new Set(),
    flowSol: 0,
    flowAtSlot: slot,
    peakPx: 0,
    lastTradeAt: slot,
    enteredAt: -1,
    lastBuyAt: NEVER,
    lastSkimAt: NEVER,
    exitedAt: NEVER,
    heldBefore: false,
    lane: 0,
    bestMarkMult: 0,
    bankedRungs: new Set(),
    lastBankPx: 0,
    lastBankAt: NEVER,
    lastPeakBankAt: NEVER,
    peakFlow: 0,
    cooldownSlots: 400,
    pxHist: [],
    histStart: 0,
  };
}

// Return of `price` against the last trade at or before
// slot-horizon, or -9 when the tape does not reach that far back.
function lookbackReturn(t: CoinTrack, slot: number, horizon: number, price: number): number {
  const target = slot - horizon;
  let lo = t.histStart;
  let hi = t.pxHist.length - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (t.pxHist[mid]!.slot <= target) {
      found = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  if (found < 0) return -9;
  const base = t.pxHist[found]!.price;
  return base > 0 ? price / base - 1 : -9;
}

export function createStrategy(p: Params) {
  const tracks = new Map<string, CoinTrack>();
  const roundTripped = new Set<string>();
  const guardTripped = new Set<string>();
  const snipTripped = new Set<string>();
  let peakEquity = 10;
  let firstSlot = -1;

  function track(mint: string, slot: number): CoinTrack {
    let t = tracks.get(mint);
    if (!t) {
      t = freshTrack(slot);
      tracks.set(mint, t);
    }
    return t;
  }

  return (state: BotState, batch: Batch): OrderInput[] => {
    const slot = batch.slot;
    if (firstSlot < 0) firstSlot = slot;
    const orders: OrderInput[] = [];
    const txFee = Number(state.txFeeLamports()) / LAMPORTS;

    // Fold this batch's events into the per-coin tracks. Only mints
    // that actually traded in this batch can become entry
    // candidates later: a setup that qualified a few batches ago
    // and went quiet is stale, because the live flow that justified
    // it is gone even if the lookback numbers still pass.
    const tradedNow: string[] = [];
    for (const e of batch.events) {
      const t = track(e.mint, slot);
      if (e.event === 'CreateEvent') {
        t.bornSlot = slot;
        const vt = Number(BigInt(e.virtual_token_reserves));
        t.launchPx = vt > 0 ? Number(BigInt(e.virtual_quote_reserves)) / vt : 0;
        continue;
      }
      if (e.event !== 'TradeEvent') continue;
      tradedNow.push(e.mint);
      const amt = Number(BigInt(e.quote_amount)) / LAMPORTS;
      t.flowSol =
        t.flowSol * Math.pow(0.5, (slot - t.flowAtSlot) / p.flowHalfLife) +
        (e.is_buy ? amt : -amt);
      t.flowAtSlot = slot;
      t.tradeCount += 1;
      if (e.is_buy) {
        t.buyCount += 1;
        t.buyerSet.add(e.user);
      }
      t.lastTradeAt = slot;
      const vt = Number(BigInt(e.virtual_token_reserves));
      const px = vt > 0 ? Number(BigInt(e.virtual_quote_reserves)) / vt : 0;
      if (px > t.peakPx) t.peakPx = px;
      t.pxHist.push({ slot, price: px });
      while (t.histStart < t.pxHist.length && t.pxHist[t.histStart]!.slot < slot - 400) {
        t.histStart += 1;
      }
      if (t.histStart > 512) {
        t.pxHist.splice(0, t.histStart);
        t.histStart = 0;
      }
    }
    for (const f of batch.fills) {
      if (f.side === 'sell' && f.status === 'filled' && !state.positions.has(f.mint)) {
        roundTripped.add(f.mint);
        if (tracks.get(f.mint)?.lane === 3) guardTripped.add(f.mint);
        if (tracks.get(f.mint)?.lane === 4) snipTripped.add(f.mint);
      }
    }

    // Readers over the curve state. Spot price is virtual quote
    // reserves divided by virtual token reserves; the reserve
    // figure is real SOL actually sitting in the curve, which is
    // what caps both buys and sell quotes. With useMarks on, held
    // and pending mints read the batch marks instead: marks carry
    // the offset of this bot's own fills, raw event reserves do
    // not, and the harness caps orders against the offset figure.
    const markMap = new Map<string, (typeof batch.marks)[number]>();
    if (p.useMarks >= 1 || p.capMode > 0) for (const m of batch.marks) markMap.set(m.mint, m);
    const priceOf = (mint: string): number => {
      const mk = p.useMarks === 2 ? markMap.get(mint) : undefined;
      if (mk) {
        const vt = Number(BigInt(mk.virtual_token_reserves));
        return vt > 0 ? Number(BigInt(mk.virtual_quote_reserves)) / vt : 0;
      }
      const c = state.curves.get(mint);
      if (!c || c.virtual_token_reserves === 0n) return 0;
      return Number(c.virtual_quote_reserves) / Number(c.virtual_token_reserves);
    };
    const reserveOf = (mint: string): number => {
      const mk = p.useMarks === 2 ? markMap.get(mint) : undefined;
      if (mk) return Number(BigInt(mk.real_quote_reserves)) / LAMPORTS;
      const c = state.curves.get(mint);
      return c ? Number(c.real_quote_reserves) / LAMPORTS : 0;
    };
    // What the curve would actually pay for `tokens`, net of its
    // 1.25% fee. Marks use this quote, never spot times tokens:
    // spot flatters a large position on a thin curve, and tier
    // targets sized off that fiction would chase money the curve
    // cannot pay out.
    const sellQuote = (mint: string, tokens: bigint): number => {
      const mk = p.useMarks === 2 ? markMap.get(mint) : undefined;
      const c = state.curves.get(mint);
      if (!mk && !c) return 0;
      const vq =
        Number(mk ? BigInt(mk.virtual_quote_reserves) : c!.virtual_quote_reserves) / LAMPORTS;
      const vt = Number(mk ? BigInt(mk.virtual_token_reserves) : c!.virtual_token_reserves);
      const n = Number(tokens);
      if (vt <= 0 || n <= 0) return 0;
      return ((n * vq) / (vt + n)) * 0.9875;
    };
    // Largest token amount whose quote stays under sellCapFrac of
    // the real reserve, so a chunked sell is never rejected for
    // quoting more SOL than the curve holds.
    const sellableTokens = (mint: string, tokens: bigint): bigint => {
      const mk = markMap.get(mint);
      const c = state.curves.get(mint);
      if (!mk && !c) return tokens;
      const vq =
        Number(mk ? BigInt(mk.virtual_quote_reserves) : c!.virtual_quote_reserves) / LAMPORTS;
      const vt = Number(mk ? BigInt(mk.virtual_token_reserves) : c!.virtual_token_reserves);
      const capQ =
        p.sellCapFrac *
        (Number(mk ? BigInt(mk.real_quote_reserves) : c!.real_quote_reserves) / LAMPORTS);
      if (vq <= capQ) return tokens;
      const tMax = (capQ * vt) / (vq - capQ);
      return tMax >= Number(tokens) ? tokens : BigInt(Math.max(0, Math.floor(tMax)));
    };
    const flowAt = (t: CoinTrack): number =>
      t.flowSol * Math.pow(0.5, (slot - t.flowAtSlot) / p.flowHalfLife);

    // Marked equity and the drawdown brake. peakEquity only
    // ratchets up inside a run, matching the peak the drawdown
    // guardrail measures from.
    let equity = Number(state.cash) / LAMPORTS;
    for (const [mint, h] of state.positions) equity += sellQuote(mint, h.token_amount);
    if (equity > peakEquity) peakEquity = equity;
    const dd = peakEquity > 0 ? 1 - equity / peakEquity : 0;
    const brake = dd > p.brakeDd2 ? p.brakeF2 : dd > p.brakeDd1 ? p.brakeF1 : 1;
    const earlyRegime =
      (p.regimeEquity > 0 && equity < p.regimeEquity) ||
      (p.regimeSlots > 0 && slot - firstSlot <= p.regimeSlots);
    const effBreadthTarget =
      earlyRegime && p.earlyBreadthTarget > 0 ? p.earlyBreadthTarget : p.breadthTarget;
    const effStopMult = earlyRegime && p.earlyStopMult > 0 ? p.earlyStopMult : p.stopMult;
    const effSeedFrac = earlyRegime && p.earlySeedFrac > 0 ? p.earlySeedFrac : p.seedFrac;
    const effAddVelMin = earlyRegime && p.earlyAddVelMin > -9 ? p.earlyAddVelMin : p.addVelMin;
    const effTrailArm =
      earlyRegime && p.earlyTrailArmMult > 0 ? p.earlyTrailArmMult : p.trailArmMult;
    const effTimeStop = earlyRegime && p.earlyTimeStop > 0 ? p.earlyTimeStop : p.timeStop;

    // Free cash and slot commitments, counting orders still in
    // flight. A pending buy has already spent its SOL and taken
    // its position slot; a pending sell blocks queueing another
    // sell on the same mint this batch.
    let free = Number(state.freeCashLamports()) / LAMPORTS;
    const pendingBuySol = new Map<string, number>();
    const pendingSell = new Set<string>();
    for (const pend of state.pending.values()) {
      if (pend.order.side === 'buy') {
        pendingBuySol.set(
          pend.order.mint,
          (pendingBuySol.get(pend.order.mint) ?? 0) +
            Number(BigInt(pend.order.quote_lamports)) / LAMPORTS,
        );
      } else {
        pendingSell.add(pend.order.mint);
      }
    }
    const committed = new Set<string>([...state.positions.keys(), ...pendingBuySol.keys()]);
    let totalCost = 0;
    for (const h of state.positions.values()) totalCost += Number(h.cost_lamports) / LAMPORTS;
    for (const v of pendingBuySol.values()) totalCost += v;
    const exposureOk = p.exposureCap === 0 || totalCost < p.exposureCap * equity;

    const lastSellFrac = new Map<string, number>();
    const queueSell = (mint: string, tokens: bigint): boolean => {
      if (tokens <= 0n || orders.length >= 16) return false;
      const n = sellableTokens(mint, tokens);
      if (n <= 0n) return false;
      const heldTokens = state.positions.get(mint)?.token_amount ?? 0n;
      if (heldTokens > 0n) lastSellFrac.set(mint, Number(n) / Number(heldTokens));
      // sellChunks splits one exit into several orders in the same
      // batch, each under the reserve cap, instead of dribbling
      // out over later batches at whatever price is left.
      let chunkWant = p.sellChunks;
      if (p.adaptiveChunks > 0) {
        const rq = reserveOf(mint);
        const quote = sellQuote(mint, n);
        if (rq > 0) chunkWant = Math.max(1, Math.min(p.sellChunks, Math.ceil(quote / (p.sellCapFrac * rq))));
      }
      const chunks = Math.max(1, Math.min(chunkWant, 16 - orders.length));
      let left = n;
      for (let i = 0; i < chunks && left > 0n; i++) {
        const part = i === chunks - 1 ? left : n / BigInt(chunks);
        if (part <= 0n) break;
        orders.push({ side: 'sell', mint, token_amount: part, max_slippage_bps: 10_000 });
        left -= part;
      }
      pendingSell.add(mint);
      return true;
    };
    const queueBuy = (mint: string, wantSol: number, lane = 0): boolean => {
      if (orders.length >= 16) return false;
      const mk = markMap.get(mint);
      const rawCap = Number(state.maxBuyLamports(mint)) / LAMPORTS;
      const markCap = mk ? (Number(BigInt(mk.real_quote_reserves)) / LAMPORTS) * 0.01 : rawCap;
      const cap =
        p.capMode === 2 ? Math.max(rawCap, markCap)
        : p.capMode === 3 ? Math.min(rawCap, markCap)
        : p.capMode === 1 ? markCap
        : mk && p.useMarks >= 1 ? markCap : rawCap;
      const amt = Math.min(wantSol, cap * p.capUse, free - txFee);
      if (amt < p.minBuyAmt) return false;
      orders.push({
        side: 'buy',
        mint,
        quote_lamports: BigInt(Math.floor(amt * LAMPORTS)),
        max_slippage_bps: 10_000,
      });
      free -= amt + txFee;
      const t = track(mint, slot);
      t.lastBuyAt = slot;
      if (!committed.has(mint)) {
        // Fresh entry: the mark ladder and bank rungs start over.
        t.enteredAt = slot;
        t.bestMarkMult = 0;
        t.bankedRungs.clear();
        if (lane !== 0) t.lane = lane;
      }
      t.heldBefore = true;
      committed.add(mint);
      return true;
    };

    // Held positions get handled before any new entry, each in
    // the same order: exit check, then bank or skim, then the
    // pyramid add. A stopped-out position must not bank or add
    // in the batch that kills it. Adds read cash after queued
    // sells, so a banked rung can fund its own next tranche.
    const free0 = free;
    const anyRunner =
      p.rotateArm > 0 &&
      [...state.positions.keys()].some((m) => (tracks.get(m)?.bestMarkMult ?? 0) >= p.rotateArm);
    const heldList = [...state.positions.entries()];
    if (p.addPriority > 0)
      heldList.sort((a, b) => (tracks.get(b[0])?.bestMarkMult ?? 0) - (tracks.get(a[0])?.bestMarkMult ?? 0));
    for (const [mint, h] of heldList) {
      const t = track(mint, slot);
      const c = state.curves.get(mint);
      if (!c || c.complete) continue;
      const price = priceOf(mint);
      const cost = Number(h.cost_lamports) / LAMPORTS;
      const mark = sellQuote(mint, h.token_amount);
      const markMult = cost > 0 ? mark / cost : 0;
      // The best mark only ratchets up: tier unlocks and the trail
      // arm latch on what the position has proven, so a pullback
      // does not un-prove a runner that already doubled.
      if (markMult > t.bestMarkMult) t.bestMarkMult = markMult;
      const avgPx = h.token_amount > 0n ? (cost * LAMPORTS) / Number(h.token_amount) : 0;
      const reserve = reserveOf(mint);
      const flow = flowAt(t);
      if (flow > t.peakFlow) t.peakFlow = flow;

      // Flow exit needs both deeply negative decayed flow and price
      // well under peak; flow alone dips on every quiet batch and
      // would shake out positions that are merely pausing.
      const trailDropEff = p.trailDrop + p.trailWiden * Math.log(Math.max(1, t.bestMarkMult));
      const trailHit =
        (t.bestMarkMult >= effTrailArm &&
          t.peakPx > 0 &&
          price <= t.peakPx * (1 - trailDropEff)) ||
        (p.trailMarkDrop > 0 &&
          t.bestMarkMult >= p.trailArmMult &&
          markMult <= t.bestMarkMult * (1 - p.trailMarkDrop));
      const stopMult =
        t.lane === 2 && p.breadthStopMult > 0 ? p.breadthStopMult : effStopMult;
      const timeStop =
        t.lane === 2 && p.breadthTimeStop > 0 ? p.breadthTimeStop : effTimeStop;
      if (
        t.lane === 3 &&
        p.guardPromoteMult > 0 &&
        markMult >= p.guardPromoteMult
      ) {
        t.lane = 2;
      }
      if (t.lane === 4 && p.snipPromoteMult > 0 && markMult >= p.snipPromoteMult) {
        t.lane = 2;
      }
      const guardExit =
        (t.lane === 3 &&
          (markMult >= p.guardBankMult ||
            mark <= cost * p.guardStopMult ||
            (t.enteredAt > 0 && slot - t.enteredAt > p.guardTimeStop))) ||
        (t.lane === 4 &&
          (markMult >= p.snipBankMult ||
            mark <= cost * p.snipStopMult ||
            (t.enteredAt > 0 && slot - t.enteredAt > p.snipTimeStop)));
      const rotateExit =
        anyRunner &&
        t.bestMarkMult < p.rotateArm &&
        markMult <= p.rotateMaxMark &&
        t.enteredAt > 0 &&
        slot - t.enteredAt >= p.rotateMinAge &&
        free0 < equity * p.rotateCashFrac;
      const staleFlatExit =
        p.staleFlatAge > 0 &&
        t.enteredAt > 0 &&
        slot - t.enteredAt > p.staleFlatAge &&
        markMult < p.staleFlatMark &&
        flow < p.staleFlatFlow;
      const shouldExit =
        rotateExit ||
        staleFlatExit ||
        guardExit ||
        (p.ddExit > 0 && dd > p.ddExit && markMult < 1) ||
        mark <= cost * stopMult ||
        trailHit ||
        (p.rExitHigh > 0 && reserve >= p.rExitHigh) ||
        (p.velArmMult > 0 &&
          t.bestMarkMult >= p.velArmMult &&
          lookbackReturn(t, slot, p.velHorizon, price) <= -p.velDrop) ||
        (p.peakFlowExitFrac > 0 &&
          t.peakFlow > 2 &&
          flow < t.peakFlow * p.peakFlowExitFrac &&
          markMult >= 1.2) ||
        reserve < p.rExit ||
        (flow < p.flowExit && price < t.peakPx * 0.85) ||
        slot - t.lastTradeAt > p.staleSlots ||
        (timeStop > 0 &&
          t.enteredAt > 0 &&
          slot - t.enteredAt > timeStop &&
          mark < cost * p.timeStopMult &&
          !(p.timeStopBest > 0 && t.bestMarkMult >= p.timeStopBest));
      if (shouldExit) {
        if (
          !pendingSell.has(mint) &&
          reserve >= p.dustExitSkip &&
          queueSell(mint, h.token_amount)
        ) {
          t.exitedAt = slot;
          t.enteredAt = -1;
          // A proven runner may come back sooner than a stopped
          // loser; cooldownWin is the winner's wait.
          t.cooldownSlots =
            t.bestMarkMult >= p.trailArmMult ? p.cooldownWin : p.reentryCooldown;
        }
        continue;
      }

      // Harvesting. One rung banks per batch at most: the lowest
      // rung the mark has crossed that has not banked yet, or a
      // repeat of an old rung after a further 25% push. A bank
      // suppresses that batch's skim; the rung takes the larger
      // piece, and stacking both sells the runner down twice.
      if (!pendingSell.has(mint)) {
        let banked = false;
        if (
          p.bankPeakDrop > 0 &&
          t.bestMarkMult >= p.trailArmMult &&
          t.peakPx > 0 &&
          price <= t.peakPx * (1 - p.bankPeakDrop) &&
          slot - t.lastPeakBankAt >= 50
        ) {
          const n = BigInt(Math.floor(Number(h.token_amount) * p.bankPeakFrac));
          if (n > 0n && queueSell(mint, n)) {
            t.lastPeakBankAt = slot;
            t.lastSkimAt = slot;
            banked = true;
          }
        }
        for (let i = 0; i < p.bankMarks.length; i++) {
          const repeatOk =
            p.bankRepeat === 1 &&
            t.bankedRungs.has(i) &&
            slot - t.lastBankAt >= p.bankRepeatEvery &&
            (t.lastBankPx === 0 || price >= t.lastBankPx * p.bankRepeatMult);
          if (markMult >= p.bankMarks[i]! && (!t.bankedRungs.has(i) || repeatOk)) {
            const n = BigInt(Math.floor(Number(h.token_amount) * p.bankFrac));
            if (n > 0n && queueSell(mint, n)) {
              t.bankedRungs.add(i);
              t.lastSkimAt = slot;
              t.lastBankPx = price;
              t.lastBankAt = slot;
              banked = true;
            }
            break;
          }
        }
        if (
          !banked &&
          markMult >= p.skimArmMult &&
          mark >= cost * (1 + p.skimPct) &&
          slot - t.lastSkimAt >= p.skimEvery
        ) {
          const n = BigInt(Math.floor(Number(h.token_amount) * p.skimFrac));
          if (n > 0n && sellQuote(mint, n) > 0.02 && queueSell(mint, n)) {
            t.lastSkimAt = slot;
          }
        }
      }

      // The add chases whichever tier target the best mark has
      // unlocked; the highest matching rung wins. Before any rung
      // the target is the seed fraction itself, and that same
      // path builds a breadth seed up to full size, tranche by
      // tranche, if its coin starts running. Adds stop at 1.4x
      // average cost in e4: at e3's 1.65x cap the last tranches
      // sat underwater whenever the trailing exit fired.
      const seedFracEff =
        (p.waveSeedFrac > 0 && equity >= p.waveEquity ? p.waveSeedFrac : effSeedFrac) *
        (t.lane === 1 ? p.mainSeedMult : 1);
      let targetFrac = seedFracEff;
      for (let i = 0; i < p.tierMarks.length; i++) {
        if (t.bestMarkMult >= p.tierMarks[i]!) targetFrac = p.tierFracs[i]!;
      }
      let target = Math.max(p.seedFloor, targetFrac * brake * equity);
      // A breadth seed stays small until its mark proves the first
      // tier; only then does it earn the full ladder. Without the
      // cap every breadth coin builds to seed size and five of
      // them eat the equity the main lane needs.
      if (
        t.lane === 2 &&
        p.breadthCapFrac > 0 &&
        t.bestMarkMult < (p.tierMarks[0] ?? 1.4)
      ) {
        target = Math.min(target, Math.max(0.05, p.breadthCapFrac * brake * equity));
      }
      if (t.lane === 3) {
        target = Math.min(target, Math.max(0.05, p.guardCapFrac * equity));
      }
      if (t.lane === 4) {
        target = Math.min(target, Math.max(0.03, p.snipCapFrac * equity));
      }
      if (p.reserveCapMult > 0) target = Math.min(target, p.reserveCapMult * reserve);
      const inFlight = pendingBuySol.get(mint) ?? 0;
      const costEff = p.skimReload > 0 ? cost * (1 - (lastSellFrac.get(mint) ?? 0)) : cost;
      if (
        costEff + inFlight < target &&
        slot - t.lastBuyAt >= p.buyEvery &&
        flow >= p.addFlowMin &&
        (effAddVelMin <= -9 || lookbackReturn(t, slot, 50, price) >= effAddVelMin) &&
        (avgPx === 0 ||
          price <= avgPx * p.addMaxMult ||
          (p.addStrongFlow > 0 && flow >= p.addStrongFlow) ||
          (p.addDipBypass > 0 && t.peakPx > 0 && price <= t.peakPx * p.addDipBypass)) &&
        (t.peakPx === 0 || price >= t.peakPx * p.addDipMax) &&
        free > equity * p.cashReserveFrac &&
        (exposureOk || t.lane === 3 || t.lane === 4)
      ) {
        queueBuy(mint, target - costEff - inFlight);
      }
    }

    // Entries come only from mints that traded in this batch,
    // strongest first. The score multiplies decayed flow by the
    // square root of reserve. Flow ranks live demand; reserve
    // ranks how much size the 1% batch cap admits, since a
    // violent coin on a 4 SOL reserve absorbs 0.04 SOL a batch
    // and dies before reaching seed target. The square root
    // keeps reserve a tiebreak, so a big sleepy curve cannot
    // outrank a smaller one with buyers actually arriving.
    // Breadth candidates carry negative scores and sort last:
    // they fill leftover slots, never a slot a momentum setup
    // wanted. After an exit, the same mint waits out its
    // cooldown before qualifying again. A coin that just stopped
    // us out and bounces is the same knife with a fresh print.
    const seen = new Set<string>();
    const candidates: { mint: string; score: number }[] = [];
    // Seed-lane counting excludes guardrail-lane trips and slots,
    // so the guard lane cannot starve the lane that makes money.
    let committedNonGuard = 0;
    for (const mint of committed) if ((tracks.get(mint)?.lane ?? 0) < 3) committedNonGuard++;
    const seedTrips = roundTripped.size - guardTripped.size - snipTripped.size;
    for (const mint of tradedNow) {
      if (seen.has(mint) || committed.has(mint)) continue;
      seen.add(mint);
      const t = tracks.get(mint)!;
      const c = state.curves.get(mint);
      if (!c || c.complete) continue;
      const reserve = reserveOf(mint);
      const price = priceOf(mint);
      const flow = flowAt(t);
      const ret200 = lookbackReturn(t, slot, 200, price);
      const dipCeil = ret200 >= p.extremeRet ? p.extremeDipMax : p.dipMax;
      const mainLane =
        reserve >= p.rMin &&
        reserve <= p.rMax &&
        t.tradeCount >= p.minTrades &&
        t.buyerSet.size >= p.minBuyers &&
        t.tradeCount > 0 &&
        t.buyCount / t.tradeCount >= p.minBuyShare &&
        flow >= p.flowMin &&
        (p.maxAge === 0 || slot - t.bornSlot <= p.maxAge) &&
        (t.launchPx === 0 || price >= t.launchPx * p.launchMultMin) &&
        (t.peakPx === 0 ||
          (price <= t.peakPx * dipCeil && price >= t.peakPx * p.dipMin)) &&
        (p.ret50Min <= -9 || lookbackReturn(t, slot, 50, price) >= p.ret50Min) &&
        (p.ret200Min <= -9 || ret200 >= p.ret200Min) &&
        (p.flowRMin <= -9 || (reserve > 0 && flow / reserve >= p.flowRMin)) &&
        slot - t.exitedAt > t.cooldownSlots;
      if (mainLane) {
        candidates.push({ mint, score: flow * Math.sqrt(reserve) });
      } else if (
        seedTrips + committedNonGuard <
          effBreadthTarget +
            (equity >= p.waveEquity ? p.waveExtra : 0) +
            (equity >= p.wave2Equity ? p.wave2Extra : 0) +
            (equity >= p.wave3Equity ? p.wave3Extra : 0) &&
        committed.size < p.breadthSlots &&
        committed.size < p.maxPositions - p.mainReserveSlots &&
        (!t.heldBefore ||
          (p.breadthReentry === 1 && slot - t.exitedAt > t.cooldownSlots) ||
          (p.reentryAfterSmall === 1 &&
            (t.lane === 3 || t.lane === 4) &&
            slot - t.exitedAt > 50)) &&
        reserve >= p.breadthRMin &&
        reserve <= p.breadthRMax &&
        t.tradeCount >= p.breadthTrades &&
        t.buyerSet.size >= p.breadthBuyers &&
        flow >= p.breadthFlow &&
        slot - t.bornSlot <= p.breadthAge &&
        (p.breadthRet200Min <= -9 || ret200 >= p.breadthRet200Min) &&
        (p.breadthRet50Min <= -9 ||
          lookbackReturn(t, slot, 50, price) >= p.breadthRet50Min)
      ) {
        // Breadth scores stay under every main-lane score. Modes:
        // 0 first-come, 1 flow, 2 ret200, 3 flow per reserve,
        // 4 ret50. Ranking only matters when several breadth
        // candidates compete for the same slot and cash.
        let rank = 0;
        if (p.breadthScoreMode === 1) rank = Math.min(0.8, flow * Math.sqrt(reserve) * 0.01);
        else if (p.breadthScoreMode === 2) rank = Math.min(0.8, Math.max(0, ret200) * 0.2);
        else if (p.breadthScoreMode === 3)
          rank = Math.min(0.8, reserve > 0 ? (flow / reserve) * 0.5 : 0);
        else if (p.breadthScoreMode === 4)
          rank = Math.min(0.8, Math.max(0, lookbackReturn(t, slot, 50, price)) * 0.4);
        else if (p.breadthScoreFlow === 1)
          rank = Math.min(0.8, flow * Math.sqrt(reserve) * 0.01);
        candidates.push({ mint, score: -0.9 + rank });
      } else if (
        p.guardTarget > 0 &&
        roundTripped.size + committed.size <
          p.guardTarget + (equity >= p.guardWaveEquity ? p.guardWaveExtra : 0) &&
        committed.size < p.guardSlots &&
        committed.size < p.maxPositions - p.mainReserveSlots &&
        !t.heldBefore &&
        reserve >= p.guardRMin &&
        reserve <= p.breadthRMax &&
        t.tradeCount >= p.guardTrades &&
        t.buyerSet.size >= p.guardBuyers &&
        flow >= p.guardFlow &&
        slot - t.bornSlot <= p.breadthAge
      ) {
        candidates.push({ mint, score: -2 });
      } else if (
        p.snipTarget > 0 &&
        snipTripped.size + committed.size < p.snipTarget &&
        equity >= p.snipEquityMin &&
        committed.size < p.snipMaxCommitted &&
        !t.heldBefore &&
        reserve >= p.snipRMin &&
        reserve <= p.snipRMax &&
        t.tradeCount >= p.snipTrades &&
        t.buyerSet.size >= p.snipBuyers &&
        flow >= p.snipFlow &&
        slot - t.bornSlot <= p.snipAge
      ) {
        candidates.push({ mint, score: -3 });
      }
    }
    candidates.sort((a, b) => b.score - a.score);
    for (const cand of candidates) {
      if (dd > p.entryDdStop) break;
      if (committed.size >= p.maxPositions) break;
      if (free <= equity * p.cashReserveFrac) break;
      const lane = cand.score >= 0 ? 1 : cand.score >= -1.5 ? 2 : cand.score >= -2.5 ? 3 : 4;
      if (!exposureOk && lane < 3) continue;
      const want =
        lane === 4
          ? Math.max(0.03, p.snipCapFrac * equity)
          : lane === 3
            ? Math.max(0.05, p.guardCapFrac * equity)
          : lane === 2
            ? Math.max(0.05, p.breadthFrac * equity)
            : Math.max(p.seedFloor, effSeedFrac * p.mainSeedMult * brake * equity);
      queueBuy(cand.mint, want, lane);
    }

    return orders;
  };
}
