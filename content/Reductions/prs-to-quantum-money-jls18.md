---
type: reduction
status: draft
title: "PRS ⇒ QM"
aliases: []
id: red-prs-to-quantum-money-jls18
kind: implication
hypotheses: [exponential-dimension-prs]
conclusion: pure-state-quantum-money
class: unstated
model: quantum
source:
  - "[[JLS18 - Pseudorandom Quantum States|JLS18]]"
security-loss: ""
rationale:
  formal: "Proved for a fixed generator of unit vectors in $\\mathbb{C}^d$ and counterfeiters that turn $t$ banknotes into exactly $t + 1$ registers: the counterfeiting probability is at most twice the $(2t+1)$-copy PRS advantage of a fixed distinguisher plus $(t+1)/(d+t)$, Werner's optimal-cloning bound, which is proved for every ensemble that is a $(t+1)$-design. The PRS bound is stated under the hypothesis that an ensemble of pure states that is both a $(t+1)$-design and a $(2t+1)$-design exists, which is true but not formalized; correctness and counterfeiters with more output registers are not formalized."
formal:
  - theorem: CityQMoney.prs_money
    prove2me: b80346f9-e044-576b-be15-651d30470b79
    covers: part
  - theorem: CityQMoney.design_cloning
    prove2me: 1b4c637e-a00a-522b-9633-111e2544e2bf
---

# PRS ⇒ QM

## Statement

If [[pseudorandom-quantum-state#prs-with-exponential-dimension|pseudorandom quantum state generators]] $(\KeyGen, \mathsf{StateGen})$ whose output dimension $2^n$ is exponential in $\secpar$ exist, then private-key [[quantum-money#pure-money-states|quantum money with pure money states]] exists — [[JLS18 - Pseudorandom Quantum States|JLS18]]. The bank's secret key is a PRS key $k$, every banknote is $|\phi_k\rangle$, and $\Vrfy(k, \cdot)$ projects onto $|\phi_k\rangle$; the scheme is [[quantum-money#unforgeability|unforgeable]] for every polynomial number $t$ of banknotes given to the adversary. $\Vrfy(k, \cdot)$ accepts $|\phi_k\rangle$ with probability $1$, so the scheme is perfectly [[quantum-money#correctness|correct]] — standard.

## Notes

- With a Haar-random $n$-qubit state in place of $|\phi_k\rangle$, every map from $t$ copies to $t+1$ registers passes all $t+1$ projections with probability at most $\binom{2^n+t-1}{t} / \binom{2^n+t}{t+1} = (t+1)/(2^n+t)$, the ratio of the dimensions of the symmetric subspaces — [[Wer98 - Optimal Cloning of Pure States|Wer98]].
