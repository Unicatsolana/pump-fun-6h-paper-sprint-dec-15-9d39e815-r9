# Test results — entry 9 (e9)

Cutoff being fought: live dev leaderboard, paid 10, rank 10 cutoff
**+91.82 SOL**. History on dev: e6 +82.62 (rolling 6h median
+0.82), e7 +72.24 (median +7.84), e8 +84.92 (gap -6.90, median
+10.57, top quartile +16.54, guardrails 7/7). The final is a
fresh 6h window, so e9 was scored the e8 way: seven rolling 6h
windows (3h step, fresh 10 SOL, mints created inside the window)
with the pilot local engine port, median and top quartile (6th
of 7 sorted) as targets, guardrail pass count as a constraint,
dev sim means plus official grade-local as the dev check. A
variant only shipped if its rolling median beat e8's +10.57
with dev grade-local at or above e8's +84.92. Roughly 140
variants over axes e8 had not swept: entry gates, late-regime
sizing, add gates, main stop/trail/time exits, lane fractions,
and the dormant mechanisms (velocity exit, bank-on-peak-drop,
peak-flow exit, rotation, exposure cap, drawdown exit).

## What the data said

Most entry gates do not bind at all: rMin, minTrades, minBuyers,
flowMin and launchMultMin variants reproduced e8 byte for byte,
because candidate ranking saturates before the gates bite. The
gates that do bind all hurt (dipMax 0.95 median +9.54, ret200Min
0.9 median +8.83, minBuyShare 0.6 median +3.62). Main exits are
at a local peak: every stop, trail and time-stop move cost dev
or median. The money was in allocation. Breadth seeds at 0.5%
of equity instead of 1% lift the median window on their own
(+10.57 to +10.91) because the guardrail lane already carries
the round trips breadth was paying for. Holding the second seed
wave until 30 SOL equity instead of 27 lifts dev and the top
quartile: opening five extra coins at 27 dilutes the runner
that just funded them. Together they are the shipped point.

Two stronger-looking variants were measured and rejected on
dev grade. Adding a 40%-of-reserve cost cap (reserveCapMult
0.4) won the rolling median on three of four failed-tx keys
(mean median +9.98 against e8's +9.28) and raised every dev
sim mean, then graded +84.14 on the official dev run, under
e8's +84.92. Adding an add-flow floor (addFlowMin 3) graded
+82.21. Main-seed upsizing (mainSeedMult 1.2–1.25) pushed the
median to +11.72/+12.41 and collapsed dev sim to +80.29/+71.22.
Dev sim means and the official grade disagree often enough
that the grade decides.

Dead ends measured this round, on rolling: capUse above 1
(guardrails 0/7, orders reject), addMaxMult and addDipMax
loosening (dev halves), seedFrac moves (dev down at 0.20, 0.30
and 0.35), sellChunks 7–10 (dev sim up at 10, median down),
breadthTarget 11–13 (top quartile down), guardTrades and
guardRMin tightening (dev collapse), brake tightening (median
+7.56), sniper lane earlier or off (dev down), velocity and
peak-flow exits (dev down).

## What moved (rolling 6h, fail key 11; dev sim mean, 2 keys)

| Change | Roll med | Roll q3 | Pass | Dev sim |
|---|---|---|---|---|
| Entry 8 as shipped | +10.57 | +16.54 | 7/7 | +85.60 |
| breadthFrac 0.005 alone | +10.91 | +16.60 | 7/7 | +85.44 |
| waveEquity 30 alone | +10.57 | +16.54 | 7/7 | +86.19 |
| both (shipped) | +10.91 | +16.72 | 7/7 | +86.21 |

Shipped point across failed-tx keys, rolling: key 11 med +10.91
q3 +16.72, key 22 med +9.22 q3 +17.54, key 33 med +9.06 q3
+13.93, key 44 med +6.99 q3 +18.51, guardrails 7/7 on every
key, window PnLs (key 11) +14.0, +0.3, -0.9, -1.7, +10.9,
+17.4, +16.7, trips 22–27, DD 0.10–0.38. Entry 8 on the same
keys: med +10.57 / +9.08 / +10.49 / +6.98, q3 +16.54 / +15.13 /
+13.94 / +16.25. The median beats e8 on two keys and ties the
fourth; the top quartile beats e8 on three. On six offset
windows (shifted a quarter window, never used in selection)
the median also rises, +0.62/+0.65 against e8's +0.56/+0.59 on
keys 11/22, guardrails 6/6. Dev sim shipped: 4-key mean +79.01
(worst +62.03, ex-top3 +38.70), 8-key mean +74.81 (worst
+53.87) against e8's 4-key +77.03 / 8-key +71.43.

## Official grade-local (kit CLI, process driver, worktree)

```
net PnL   85.680604907 SOL  (return 8.568060490, 90% interval 42.106323156 .. 139.604213793 SOL)
top coins 3 coins made 47% of the gains; without them net PnL is 43.30 SOL
trading   2602 fills over 111 coins, 113 round trips, win rate 0.327433628, max drawdown 0.134494872, 427 rejected, 60 failed
fees      6.452199739 SOL curve + 0.280140000 SOL tx; at 2x fees net PnL 69.504401906 SOL
guardrails met (coins ok: 111 hold a round trip of at least 0.010000000 SOL, over 113 such round trips, drawdown ok)
action_log_sha256 b8f04b2e6ba99d42e5451940d2387a96b08b37695a33eabb4b1cc82ac2ea698e
L1 regrade reproduced byte for byte
```

## Distance to cutoff, honestly

Dev: +85.68 SOL is **6.14 SOL under the +91.82 paid-10 cutoff**,
still outside the paid places on dev numbers alone, roughly
rank 11–13, but 0.76 above e8 with the rolling median and top
quartile both up. The gap narrowed from e8's -6.90 to -6.14; it
did not close. Final-window proxies: rolling median +10.91
against e8's +10.57, top quartile +16.72 against +16.54, worst
rolling window -1.74 against -1.77, guardrails 7/7 on four
failed-tx keys and 6/6 on offset windows. Predicted final
outcome: paid places if the fresh 6h window holds a runner the
36% seed lane catches, since top-quartile windows here print
+16.7 to +18.5 SOL from 10; a quiet window lands near the
+10.91 median. The open risk is the key-33/key-44 pattern: on
failed-transaction draws that break the early runner sequence
the median does not improve over e8, only the top quartile
does.
