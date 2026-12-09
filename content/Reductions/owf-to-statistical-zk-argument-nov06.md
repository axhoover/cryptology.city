---
type: reduction
status: draft
title: Non-uniform OWF ⇒ Statistical ZK arguments for NP
aliases: []
id: red-owf-to-statistical-zk-argument-nov06
kind: implication
hypotheses: [non-uniform-owf]
conclusion: statistical-zk-argument
class: unstated
model: standard
source:
  - "[[NOV06 - Statistical Zero-Knowledge Arguments for NP from Any One-Way Function|NOV06]]"
security-loss: "polynomial"
---

# Non-uniform OWF ⇒ Statistical ZK arguments for NP

## Statement

If [[hash-function#one-wayness-against-non-uniform-adversaries|one-way functions secure against non-uniform adversaries]] exist, every language in $\classNP$ has an interactive argument that is [[zero-knowledge-proof#statistical-zero-knowledge-arguments|statistically zero-knowledge]] and computationally sound — [[NOV06 - Statistical Zero-Knowledge Arguments for NP from Any One-Way Function|NOV06]]. Computational soundness is usually required against non-uniform families of polynomial-size circuits — [[Gol08 - Computational Complexity A Conceptual Perspective|Gol08]]. It must hold on every false statement $x$, and the reduction from a prover that cheats on $x$ to the one-way function runs the verifier on $x$, so it hard-wires $x$ and needs one-wayness against non-uniform adversaries — standard ([[uniform-and-non-uniform-adversaries#relation-between-the-notions|uniform and non-uniform adversaries]]).

## Notes

- Statistically hiding commitments from one-way functions followed — [[HR07 - Statistically-hiding commitment from any one-way function|HR07]] — and give the same arguments through [[statistically-hiding-commitment-to-statistical-zk-argument-bcc88|statistically hiding COM ⇒ statistical ZK arguments]] — [[BCC88 - Minimum Disclosure Proofs of Knowledge|BCC88]].
- Computational zero-knowledge proofs for $\classNP$ follow from one-way functions secure against non-uniform adversaries ([[hash-function-to-zkp-gmw91|Non-uniform OWF ⇒ ZKP]]) — [[GMW91 - Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems|GMW91]].
