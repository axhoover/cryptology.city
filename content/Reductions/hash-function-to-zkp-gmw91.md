---
type: reduction
status: draft
title: "Non-uniform OWF ⇒ ZKP"
aliases: []
id: red-hash-function-to-zkp-gmw91
kind: implication
hypotheses: [non-uniform-owf]
conclusion: zkp
class: unstated
model: standard
source:
  - "[[GMW91 - Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems|GMW91]]"
security-loss: "polynomial: soundness is statistical, and zero knowledge reduces to commitment hiding by a hybrid over the polynomially many unopened commitments, on top of the polynomial loss of the commitment from the one-way function"
rationale:
  class: "The protocol uses the commitment, and through HILL99 and Naor91 the one-way function, only as oracles, but the zero-knowledge reduction hard-wires the instance and a 3-coloring of it as non-uniform advice, and the vocabulary has no non-uniform class."
  formal: "Only the 3-colorability protocol is formalized, over an abstract commitment and a graph with $m \\ge 1$ edges: the honest prover with a proper coloring is accepted with probability $1$; with a perfectly binding commitment, every prover for a graph that is not 3-colorable passes $k$ sequential rounds with probability at most $(1 - 1/m)^k$; and for every verifier, distinguisher and $t \\ge 0$, a simulator making $t$ attempts, fixed before the verifier, has error at most $2(1 - 1/m)^t$ plus a multiple of the hiding advantages of two fixed reductions that hard-wire the coloring. The commitment from a one-way function, which is statistically and not perfectly binding, and the reduction of $\\classNP$ to 3-colorability are not formalized."
formal:
  - theorem: CityGMW.gmw_zk_hide
    prove2me: ce1d9fb9-ba3a-5996-a9f6-1b4b36978fa9
    covers: part
  - theorem: CityGMW.gmw_sound
    prove2me: 8f9490f8-a0e5-504b-9f93-16c342504135
  - theorem: CityGMW.gmw_complete
    prove2me: 23dd9998-55e5-5ae9-a442-db53ace35ce1
  - theorem: CityGMW.gmw_catch
    prove2me: d74f3ef0-3ac7-5011-905b-ad463be2026e
  - theorem: CityGMW.gmw_zk
    prove2me: ea31a6bf-1861-58f5-aba6-dd51d60091a8
  - theorem: CityGMW.vhide_hybrid
    prove2me: 748d8a50-5377-5eac-aa34-c9f6ebddeb25
---

# Non-uniform OWF ⇒ ZKP

## Statement

If [[hash-function#one-wayness-against-non-uniform-adversaries|one-way functions secure against non-uniform adversaries]] exist, every language in $\classNP$ has a computational [[zero-knowledge-proof|zero-knowledge proof]] — [[GMW91 - Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems|GMW91]]. The protocol proves graph 3-colorability with a statistically binding commitment, which one-way functions yield — [[Naor91 - Bit commitment using pseudorandomness|Naor91]], [[HILL99 - A Pseudorandom Generator from Any One-Way Function|HILL99]]. The zero-knowledge reduction to hiding hard-wires the instance and a 3-coloring of it, so it needs non-uniform hardness; the HILL99 and Naor91 reductions are uniform and black-box, so the commitment inherits it — standard ([[uniform-and-non-uniform-adversaries#relation-between-the-notions|uniform and non-uniform adversaries]]).

## Sketch

The prover commits to a uniformly permuted 3-coloring of the graph; the verifier picks a random edge and the prover opens its two endpoints, which must carry distinct colors. Sequential repetition drives the per-round soundness error $1 - 1/|E|$ down to a negligible one; a simulator that guesses the challenged edge and rewinds gives computational zero knowledge.
