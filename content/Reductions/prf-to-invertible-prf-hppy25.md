---
type: reduction
status: draft
title: PRF ⇒ iPRF
aliases: []
id: red-prf-to-invertible-prf-hppy25
kind: implication
hypotheses: [prf]
conclusion: invertible-prf
class: unstated
model: standard
source:
  - "[[HPPY25 - Plinko Single-Server PIR with Efficient Updates via Invertible PRFs|HPPY25]]"
security-loss: ""
rationale:
  formal: "Only the information-theoretic core is formalized: inversion is exact for every key, and with a uniformly random permutation and exact binomial coins the iPRF is exactly a uniformly random function; the step to a PRF-derived permutation and coins, and the running times, are not formalized."
formal:
  - theorem: Plinko.main
    prove2me: 1b552f8e-c27f-5bc7-b5b2-5fa54efb2314
    covers: part
  - theorem: Plinko.iprf_uniform
    prove2me: a4e70f87-76bc-57b5-b47d-606ced17e8a2
  - theorem: Plinko.sampler_inverse
    prove2me: 2e27f075-7a84-52d2-9277-18066b3fe309
  - theorem: Plinko.sampler_multinomial
    prove2me: f8bc17c3-2732-5b69-a6c6-efb80a2242a1
  - theorem: Plinko.perm_compose_uniform
    prove2me: fa9b00bd-dba6-5bcc-afcd-581290387e02
---

# PRF ⇒ iPRF

## Statement

Any [[pseudorandom-function|PRF]] (indeed any [[hash-function#preimage-resistance-one-wayness|one-way function]]) yields an [[pseudorandom-function#invertible-prfs|invertible PRF]] $(\KeyGen, \Eval, \Invert)$ with $\tilde{O}(1)$-time evaluation and inversion time linear in the size of the returned preimage set; the construction stays efficient and secure for arbitrary domain and range sizes, including small ones beyond the superpolynomial domains the PRF syntax requires — [[HPPY25 - Plinko Single-Server PIR with Efficient Updates via Invertible PRFs|HPPY25]].

## Sketch

The iPRF is $\Eval(k, x) = S(P(x))$, where $P$ is a [[pseudorandom-permutation#small-domain-prps|small-domain PRP]] on the domain, built from the PRF, and $S$ is a pseudorandom multinomial sampler: a binary tree over the range in which each node splits its contiguous block of inputs between the two halves of its range by a binomial sample, with success probability the left half's share of the range and PRF-derived coins. With $P$ a uniform permutation and $S$ run on true coins, $\Eval(k, \cdot)$ is a uniform function, since a uniform permutation followed by a map sending contiguous blocks of multinomially distributed sizes to the range points gives each input an independent uniform output; $\Invert(k, y)$ walks the tree to the block $S^{-1}(y)$ and applies $P^{-1}$ to each of its elements — [[HPPY25 - Plinko Single-Server PIR with Efficient Updates via Invertible PRFs|HPPY25]].

## Notes

- A [[pseudorandom-permutation|PRP]] alone is an iPRF for the forward-oracle game $\Game^{\mathrm{prf}}$ only over a domain of superpolynomial size, where the [[switching-lemma|Switching Lemma]] applies ([[prp-to-invertible-prf|PRP ⇒ iPRF]]) — folklore.
