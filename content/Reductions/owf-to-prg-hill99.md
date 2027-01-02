---
type: reduction
status: draft
title: OWF ⇒ PRG
aliases: []
id: red-owf-to-prg-hill99
kind: implication
hypotheses: [owf]
conclusion: prg
class: fully-black-box
model: standard
source:
  - "[[HILL99 - A Pseudorandom Generator from Any One-Way Function|HILL99]]"
via:
  - "[[leftover-hash-lemma|leftover hash lemma]]"
  - "[[hardcore-predicate|Goldreich–Levin]]"
security-loss: "polynomial: a distinguisher of time $T$ and advantage $\\varepsilon$ yields an inverter of time-success ratio $\\poly(n, T/\\varepsilon)$, but the seed is polynomially longer than the input length $n$ of $f$, so the generator's security at seed length $m$ rests on that of $f$ at input length $m^{\\Omega(1)}$"
rationale:
  class: "The construction calls the one-way function only as an oracle, and one fixed reduction inverts it given oracle access to any PRG distinguisher (hybrid argument plus Goldreich–Levin decoding); HRV10 treat HILL as the reference fully-black-box construction."
  security-loss: "The seed holds many independent inputs to $f$ together with the hashing keys, and the hybrid over the copies and the Goldreich–Levin decoding each lose a polynomial factor."
  formal: "Only the existential equivalence of HILL99 Theorem 6.3 is formalized: one-way functions exist iff PRGs exist, for uniform polynomial-time functions and uniform PPT adversaries. Its PRG witness need not be built from a given $f$, so it does not state the construction from each $f$ that the Statement describes, nor its fully-black-box reduction. The later entries prove the HRV10 construction from each $f$, using the VZ12 next-block pseudoentropy generator $x \\mapsto (f(x), x)$, in concrete nonuniform black-box form: the generator stretches its seed, and every distinguisher with advantage above $(\\ell - 1)(n_1 + n)(3t\\varepsilon + 7e^{-\\kappa})$ yields an explicit inverter of $f$ with success at least $\\delta$, the parameters being polynomial in $n_1 + n$, $\\kappa$ and $1/\\Delta$; the inverter's size is bounded by gate counts rather than running time."
formal:
  - theorem: HILL.PRG.theorem_6_3
    prove2me: 6b5367e0-e7e1-4977-8b6a-f8f7eaaf0203
    covers: part
  - theorem: CityHRV.owf_prg
    prove2me: c09b56c7-3708-5d2d-bccc-2504741b4e03
  - theorem: CityHRV.nbpe_prg
    prove2me: 74d5d8e3-87c7-57be-8847-834513cbe937
  - theorem: CityHRV.eq_nbpe
    prove2me: b415e9c7-2341-5de4-86e6-a74f3532d2c3
  - theorem: CityHRV.rep_min
    prove2me: f01d40bc-4ed5-51b1-97de-78600e5150b8
  - theorem: CityHRV.ext_prg
    prove2me: 0b3aea0c-f6f9-5c44-8f4a-77f171388301
  - theorem: CityHRV.bridge_nbpe
    prove2me: 238400c7-44f3-5744-a615-9a6d8851ea3a
  - theorem: CityHRV.lhl
    prove2me: b2bd0bfa-7f54-55e6-b70f-d4ba24fcf2d2
  - theorem: CityHRV.linhash_universal
    prove2me: 83905941-c3af-5a05-9383-85f36bb32f26
  - theorem: CityHRV.entropy_tail
    prove2me: aed3bff5-bc08-523b-8adf-901985a6593b
  - theorem: CityVZ.owf_nbpe
    prove2me: 328c489b-8638-5717-be24-f3d70351e3c0
  - theorem: CityVZ.kl_inversion
    prove2me: fb88d129-6f38-5b26-ab4d-ede9c09f74f6
  - theorem: CityVZ.kl_chain
    prove2me: 2c10289a-9f2a-5ac2-ae0d-df7654bd6078
  - theorem: CityVZ.shannon_pseudoentropy
    prove2me: f0203e36-4f50-5914-a474-e62b25b68652
  - theorem: CityVZ.pseudoentropy_kl
    prove2me: c83b6178-7fc6-5930-8b72-87904b6fe133
  - theorem: CityVZ.minent_pseudoentropy
    prove2me: 6685b5b4-1254-51f7-ab01-bf77523541fe
  - theorem: CityVZ.mw_regularity
    prove2me: d6f519f1-83a2-50ce-98d5-afa25f8d3002
---

# OWF ⇒ PRG

## Statement

Every unkeyed [[hash-function#preimage-resistance-one-wayness|one-way function]] $f$ yields a [[pseudorandom-generator|PRG]] — [[HILL99 - A Pseudorandom Generator from Any One-Way Function|HILL99]]. The construction extracts, by universal hashing, the computational entropy that the [[GL89 - A Hard-Core Predicate for All One-Way Functions|GL89]] hard-core predicate adds to the output of $f$.

## Sketch

Hashing $x$ down to about $\log |f^{-1}(f(x))|$ bits and appending the hard-core bit gives a false-entropy generator: its output has more computational than real entropy. Concatenating many independent copies turns that gap into a min-entropy gap, and universal hashing then extracts more pseudorandom bits than the seed holds, by the leftover hash lemma — [[HILL99 - A Pseudorandom Generator from Any One-Way Function|HILL99]].

## Notes

- For a one-way permutation $f$, $G(x, r) = (f(x), r, \langle x, r \rangle)$ already stretches by one bit — [[GL89 - A Hard-Core Predicate for All One-Way Functions|GL89]].
- Seed length $\tilde{O}(n^4)$ via next-block pseudoentropy, with a generator that is non-adaptive in $f$ and parallelizable — [[HRV10 - Efficiency Improvements in Constructing Pseudorandom Generators from One-Way Functions|HRV10]].
- Seed length $\tilde{O}(n^3)$ and a single hashing step, from a characterization of pseudoentropy by KL-hardness of sampling — [[VZ12 - Characterizing Pseudoentropy and Simplifying Pseudorandom Generator Constructions|VZ12]].
- Every black-box construction of a PRG from a one-way function on $n$ bits calls it $\Omega(n / \log n)$ times, even when the function is regular, which matches the $O(n / \log n)$-call construction from regular one-way functions — [[HS12 - Constructing a Pseudorandom Generator Requires an Almost Linear Number of Calls|HS12]], [[GKL88 - On the Existence of Pseudorandom Generators (Extended Abstract)|GKL88]].
- Conversely, every PRG is a one-way function ([[prg-to-hash-function|PRG ⇒ OWF]]), so OWF $\Leftrightarrow$ PRG — folklore.
