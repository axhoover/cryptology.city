---
type: reduction
status: draft
title: OT ⇒ Optimally fair coin flipping (Moran–Naor–Segev)
aliases: []
id: red-ot-to-optimally-fair-coin-flipping-mns09
kind: implication
hypotheses: [ot]
conclusion: optimally-fair-coin-flipping
class: unstated
model: standard
source:
  - "[[MNS09 - An Optimally Fair Coin Toss|MNS09]]"
security-loss: "additive: the bias $O(1/r)$ with an ideal dealer, plus the simulation advantage of the secure computation replacing it"
rationale:
  formal: "The Lean proves that the $r$-round MNS protocol, in a hybrid model with a trusted dealer computed with abort rather than from OT, has bias at most $(1 - 2^{-r})/(2r)$ against every fail-stop adversary, that this is attained, and that every $2r$-message protocol in that model has bias at least $1/(16r + 6)$; malicious adversaries and the compilation from OT are not formalized."
formal:
  - theorem: CityFair.mns_fair
    prove2me: b1526110-c5ac-52d2-85d8-43cc4b567541
    covers: part
  - theorem: CityFair.mns_optimal
    prove2me: c23c9818-1d2b-593e-b4dd-d973d1be3693
  - theorem: CityFair.mns_attack
    prove2me: 614305b2-0e8a-56e0-8a54-192e2c3df771
---

# OT ⇒ Optimally fair coin flipping (Moran–Naor–Segev)

## Statement

If [[oblivious-transfer|OT]] exists, then for every polynomial $r$ there is an $r$-round two-party [[coin-flipping#optimally-fair-coin-flipping|coin-flipping protocol]] in which the honest party outputs a bit even when the other party aborts, with bias at most $C/r + \negl(\secpar)$ for a constant $C$ independent of $r$, matching Cleve's lower bound — [[MNS09 - An Optimally Fair Coin Toss|MNS09]].

## Sketch

A secure computation deals both parties, round by round, values that are independent uniform bits before a secret uniform round $i^* \in [r]$ and equal to the outcome from $i^*$ on; when a party aborts, the other outputs its last value. An aborting party changes the outcome only by aborting at $i^*$ itself, which its view lets it guess with probability $O(1/r)$, so the bias is $O(1/r)$ — [[MNS09 - An Optimally Fair Coin Toss|MNS09]]. In an honest run both parties output the dealer's final value, a uniform bit, except with the negligible error probability of the secure computation, so the protocol is correct — standard.

## Notes

- The protocol uses general secure computation, which OT provides ([[ot-to-mpc-hiklp10|semi-honest OT ⇒ MPC]]), to deal the parties shares of a sequence of values that switch at a secret uniform round from independent coins to the final output — [[MNS09 - An Optimally Fair Coin Toss|MNS09]].
- No fully-black-box construction from one-way functions alone reaches this bias with $o(n / \log n)$ rounds, for the input length $n$ of the one-way function — [[DLMM11 - On the Black-Box Complexity of Optimally-Fair Coin Tossing|DLMM11]].
