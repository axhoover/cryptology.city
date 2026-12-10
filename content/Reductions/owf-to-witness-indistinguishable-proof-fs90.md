---
type: reduction
status: draft
title: Non-uniform OWF ⇒ Constant-round WI proofs for NP (Feige–Shamir)
aliases: []
id: red-owf-to-witness-indistinguishable-proof-fs90
kind: implication
hypotheses: [non-uniform-owf]
conclusion: witness-indistinguishable-proof
class: unstated
model: standard
source:
  - "[[FS90 - Witness Indistinguishable and Witness Hiding Protocols|FS90]]"
security-loss: "polynomial: the hybrid over the parallel repetitions loses a factor of their number, on top of the commitment's loss"
rationale:
  class: "The protocol uses the commitment, and through it the one-way function, only as oracles, but the witness-indistinguishability reduction hard-wires the instance, both witnesses and the verifier's auxiliary input as non-uniform advice, and the vocabulary has no non-uniform class."
---

# Non-uniform OWF ⇒ Constant-round WI proofs for NP (Feige–Shamir)

## Statement

Every zero-knowledge proof is [[zero-knowledge-proof#witness-indistinguishable-wi-proofs|witness indistinguishable]], and witness indistinguishability is preserved under parallel composition — [[FS90 - Witness Indistinguishable and Witness Hiding Protocols|FS90]]. Hence, if [[hash-function#one-wayness-against-non-uniform-adversaries|one-way functions secure against non-uniform adversaries]] exist, the parallel repetition of the [[hash-function-to-zkp-gmw91|GMW91]] proof for an $\classNP$-complete language is a constant-round witness-indistinguishable proof for $\classNP$ with negligible soundness error — [[FS90 - Witness Indistinguishable and Witness Hiding Protocols|FS90]]. Witness indistinguishability quantifies over every instance, pair of witnesses and auxiliary input of the verifier, and the hybrid reduction hard-wires the instance, both witnesses and the auxiliary input, so it needs hardness against non-uniform adversaries — standard ([[uniform-and-non-uniform-adversaries#relation-between-the-notions|uniform and non-uniform adversaries]]). The GMW91 proof is auxiliary-input zero-knowledge under the same hypothesis — [[Gol08 - Computational Complexity A Conceptual Perspective|Gol08]].

## Sketch

Witness indistinguishability compares the verifier's views under two witnesses, and a hybrid argument switches the witness in one parallel copy at a time; the reduction plays the honest prover in every other copy, with the witness the hybrid prescribes, since it knows both. Zero knowledge does not survive this, since the simulator must handle all copies at once — [[FS90 - Witness Indistinguishable and Witness Hiding Protocols|FS90]].

## Notes

- Feige and Shamir also define witness-hiding protocols and show that witness indistinguishability with two independent witnesses gives witness hiding — [[FS90 - Witness Indistinguishable and Witness Hiding Protocols|FS90]].
- Two messages suffice given NIZK proofs: [[nizk-to-zap-dn00|NIZK ⇒ zaps]] — [[DN00 - Zaps and Their Applications|DN00]].
