---
type: reduction
status: draft
title: "Non-uniform OWF ⇒ ZKP (MPC in the head)"
aliases: []
id: red-owf-to-zkp-ikos07
kind: implication
hypotheses: [non-uniform-owf]
conclusion: zkp
class: unstated
model: standard
source:
  - "[[IKOS07 - Zero-Knowledge from Secure Multiparty Computation|IKOS07]]"
security-loss: ""
rationale:
  class: "The protocol uses Naor's commitment on the HILL generator, and through it the one-way function, and the multi-party protocol only as oracles, but zero knowledge holds on every instance in the language, so the reduction to hiding hard-wires the instance and a witness for it, from which it computes the unopened parties' views, as non-uniform advice, and the vocabulary has no non-uniform class."
---

# Non-uniform OWF ⇒ ZKP (MPC in the head)

## Statement

Suppose [[hash-function#one-wayness-against-non-uniform-adversaries|one-way functions secure against non-uniform adversaries]] exist, and let $R(x, w)$ be an $\classNP$ relation checked by a circuit of size $s$ on witnesses of length $m$. Then $R$ has a computational [[zero-knowledge-proof|zero-knowledge proof]] that uses a statistically binding commitment, and a multi-party protocol computing $R(x, w_1 \oplus \cdots \oplus w_n)$ from additive shares of $w$, only as black boxes; the multi-party protocol need only be secure against a small number of semi-honest parties — [[IKOS07 - Zero-Knowledge from Secure Multiparty Computation|IKOS07]]. Such protocols exist unconditionally with an honest majority — [[BGW88 - Completeness theorems for non-cryptographic fault-tolerant distributed computation|BGW88]]. For security parameter $k$, the communication is $O(s) + \poly(k)$ for a circuit with bounded fan-in, and $m \cdot \poly(k) \cdot \polylog(s)$ for a constant-depth circuit with unbounded fan-in — [[IKOS07 - Zero-Knowledge from Secure Multiparty Computation|IKOS07]]. Zero knowledge is required on every $x$ in the language of $R$, so the reduction to hiding, a hybrid over the commitments to the unopened views on an $x$ where a distinguisher succeeds, hard-wires $x$ and a witness for it, from which it computes those views, and needs non-uniform hardness; the [[HILL99 - A Pseudorandom Generator from Any One-Way Function|HILL99]] and [[Naor91 - Bit commitment using pseudorandomness|Naor91]] reductions are uniform and black-box, so the commitment inherits it — standard ([[uniform-and-non-uniform-adversaries#relation-between-the-notions|uniform and non-uniform adversaries]]).

## Sketch

The prover splits $w$ into shares $w_1 \oplus \cdots \oplus w_n$, runs in its head a protocol private against any two parties, and commits to every party's view. The verifier opens two random views and accepts iff they are consistent and output 1. For a false statement, perfect correctness and statistical binding force some inconsistent pair, which is caught with probability at least $1/\binom{n}{2}$ per repetition, and privacy against two parties together with hiding give the simulator — [[IKOS07 - Zero-Knowledge from Secure Multiparty Computation|IKOS07]].

## Notes

- The previous best communication for such proofs was $O(ks)$ — [[IKOS07 - Zero-Knowledge from Secure Multiparty Computation|IKOS07]].
- The commitment is Naor's, on a pseudorandom generator from the one-way function ([[prg-to-com-naor91|PRG ⇒ COM]], [[owf-to-prg-hill99|OWF ⇒ PRG]]) — [[Naor91 - Bit commitment using pseudorandomness|Naor91]], [[HILL99 - A Pseudorandom Generator from Any One-Way Function|HILL99]]. One-way functions secure against non-uniform adversaries give zero-knowledge proofs for $\classNP$ through graph 3-colorability ([[hash-function-to-zkp-gmw91|Non-uniform OWF ⇒ ZKP]]) — [[GMW91 - Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems|GMW91]].
