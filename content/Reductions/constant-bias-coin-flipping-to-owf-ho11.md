---
type: reduction
status: draft
title: Constant-bias coin flipping ⇒ OWF
aliases: []
id: red-constant-bias-coin-flipping-to-owf-ho11
kind: implication
hypotheses: [constant-bias-coin-flipping]
conclusion: owf
class: unstated
model: standard
source:
  - "[[HO11 - Coin Flipping with Constant Bias Implies One-Way Functions|HO11]]"
  - "[[BHT14 - Coin Flipping of Any Constant Bias Implies One-Way Functions|BHT14]]"
security-loss: ""
---

# Constant-bias coin flipping ⇒ OWF

## Statement

If a two-party [[coin-flipping#coin-flipping-with-constant-bias|coin-flipping protocol]] with bias at most $(\sqrt{2} - 1)/2 - o(1) \approx 0.207$ exists, then [[hash-function#preimage-resistance-one-wayness|one-way functions]] exist — [[HO11 - Coin Flipping with Constant Bias Implies One-Way Functions|HO11]]. Any constant bias $c < 1/2$ suffices, also for weak coin flipping, in which each party only prefers one outcome — [[BHT14 - Coin Flipping of Any Constant Bias Implies One-Way Functions|BHT14]].

## Sketch

Without one-way functions, a party can efficiently sample a near-uniform continuation of the protocol consistent with the transcript so far. The biased-continuation attack samples such continuations at each of its rounds and keeps one that leads to its preferred outcome; this biases every protocol by about $0.207$, and a refined attack by any constant below $1/2$ — [[HO11 - Coin Flipping with Constant Bias Implies One-Way Functions|HO11]], [[BHT14 - Coin Flipping of Any Constant Bias Implies One-Way Functions|BHT14]].

## Notes

- The any-constant theorem does not need the honest party to output a bit when the other party aborts: its bias bounds only the probability that the common output equals a given bit — [[BHT14 - Coin Flipping of Any Constant Bias Implies One-Way Functions|BHT14]] (arXiv 2105.01400v1, §1.2 and Definition 2.9). Negligible bias is below every constant, so a perfectly correct protocol [[coin-flipping#security|secure with abort]] implies one-way functions; this negligible-bias case, also for weak coin flipping, is due to [[IL89 - One-way Functions are Essential for Complexity Based Cryptography|IL89]] — [[BHT14 - Coin Flipping of Any Constant Bias Implies One-Way Functions|BHT14]] (§1.2).
- One-way functions give coin flipping with bias $O(1/\sqrt{r})$ in $r$ rounds, by repeating [[com-to-coin-flipping-blu81|Blum's protocol]] — [[Cle86 - Limits on the security of coin flips when half the processors are faulty|Cle86]] — so coin flipping with some constant bias below $1/2$ exists iff one-way functions do — [[BHT14 - Coin Flipping of Any Constant Bias Implies One-Way Functions|BHT14]].
