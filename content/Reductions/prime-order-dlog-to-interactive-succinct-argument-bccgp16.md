---
type: reduction
status: draft
title: DLOG ⇒ Succinct arguments for NP (Bootle et al.)
aliases: []
id: red-prime-order-dlog-to-interactive-succinct-argument-bccgp16
kind: implication
hypotheses: [prime-order-dlog]
conclusion: interactive-succinct-argument
class: fully-black-box
model: crs
source:
  - "[[BCCGP16 - Efficient Zero-Knowledge Arguments for Arithmetic Circuits in the Discrete Log Setting|BCCGP16]]"
security-loss: ""
rationale:
  class: "One fixed construction uses the group only through group operations on the public generators, and the extractor runs the prover only as an oracle, rewinding it over a tree of challenges and turning two distinct openings into a nontrivial discrete-log relation among the generators."
  model: "The public parameters are uniformly random group elements sampled by the setup, and soundness needs that no party knows discrete-logarithm relations among them."
  formal: "The Lean proves, for the Bulletproofs variant of the recursive inner-product argument over a group of prime order $p$ with $2^k$-dimensional vectors, perfect completeness and knowledge soundness with knowledge error $\\kappa = ((p-1)^k - (p-7)^k)/(p-1)^k$: an extractor making at most $7^k$ prover queries in expectation outputs a witness or a non-trivial discrete-log relation with probability $P$ satisfying $\\varepsilon \\le \\kappa + (1-\\kappa)P$, and the discrete-log relation assumption reduces to DLOG; zero knowledge, the argument for arithmetic circuit satisfiability and its communication and computation costs are not formalized."
formal:
  - theorem: CityIPAX.ipa_ks_eff
    prove2me: 79b61411-c1f6-5a37-af4a-84ed30f639e7
    covers: part
  - theorem: CityIPAX.ipa_sound_eff_dl
    prove2me: 7454944d-7cef-5426-b3fc-eeb9d491b26c
  - theorem: CityIPA.ipa_ks
    prove2me: f4366def-d501-55ab-a696-cfebc8b22a33
  - theorem: CityIPA.ipa_sound_dl
    prove2me: a8ea5277-3167-5ef2-ad4a-5d74f208f5a0
  - theorem: CityIPA.ipa_complete
    prove2me: f8415091-089f-5fd9-97c1-5c8686706b72
  - theorem: CityIPA.round_extract
    prove2me: 1c4917ce-44d5-5f9b-b7e3-4e3771e002dd
  - theorem: CityIPA.ipa_extract
    prove2me: 3edc9d72-791c-59b7-8de2-923122cf1945
  - theorem: CityIPA.tree_density
    prove2me: c0c86c0e-184b-5867-a22d-37f6bea1f1a9
  - theorem: CityIPA.dlr_dlog
    prove2me: 78cab138-327c-5aef-84cd-47b3d8a755ea
  - theorem: CityIPA.verify_multiexp
    prove2me: 0373bdc1-8415-5d93-8f90-711b5ed127d5
  - theorem: CityIPAX.ipa_find_success
    prove2me: 8d11466d-8a48-5158-b6f1-43cd45bd0437
  - theorem: CityIPAX.ipa_find_cost
    prove2me: 14b9b0dc-3beb-5c2c-bb01-8ecbbe05ab67
  - theorem: CityIPAX.ipa_find_tree
    prove2me: 9500c53f-cd58-535d-a0a8-c63abd51a473
  - theorem: CityIPAX.dlr_dlog_r
    prove2me: 3e2dc028-3b40-51a4-8488-b3292efea3ac
---

# DLOG ⇒ Succinct arguments for NP (Bootle et al.)

## Statement

If [[discrete-logarithm#dlog-in-prime-order-groups|DLOG is hard in prime-order groups]], arithmetic circuit satisfiability has a public-coin zero-knowledge [[succinct-argument#interactive-succinct-arguments|interactive argument]] with $O(\log N)$ rounds and $O(\log N)$ group and field elements of communication for circuits with $N$ fan-in-2 gates, in which prover and verifier computation is linear in $N$; its public parameters are uniformly random group elements, the generators of a Pedersen multicommitment — [[BCCGP16 - Efficient Zero-Knowledge Arguments for Arithmetic Circuits in the Discrete Log Setting|BCCGP16]]. Its core is a zero-knowledge argument of knowledge of openings of two Pedersen multicommitments satisfying an inner-product relation, with logarithmic communication and interaction and linear computation for prover and verifier — [[BCCGP16 - Efficient Zero-Knowledge Arguments for Arithmetic Circuits in the Discrete Log Setting|BCCGP16]]. The argument is perfectly complete by construction — standard.

## Notes

- [[fiat-shamir-heuristic|Fiat–Shamir]] leaves the verifier's running time unchanged, so the non-interactive argument it gives in the random-oracle model has logarithmic proofs and a linear-time verifier — standard.
- Bulletproofs shorten the inner-product argument, giving range proofs of $2 \log_2 n + 9$ group and field elements for $n$-bit ranges, aggregation of $m$ range proofs at an additive $O(\log m)$ group elements, and logarithmic-size proofs for general arithmetic circuits, from DLOG with no trusted setup and linear-time verification — [[BBB+18 - Bulletproofs Short Proofs for Confidential Transactions and More|BBB+18]].
- BCCGP16 also give a commitment to a polynomial with verifiable evaluation at any point, which gives an optimized version of Groth's constant-round argument with square-root communication — [[BCCGP16 - Efficient Zero-Knowledge Arguments for Arithmetic Circuits in the Discrete Log Setting|BCCGP16]]. Committing to the coefficient vector with a Pedersen multicommitment and proving evaluations with the inner-product argument gives a transparent polynomial commitment scheme with logarithmic openings: [[dlog-to-pcs|DLOG ⇒ PCS]] — [[BCMS20 - Recursive Proof Composition from Accumulation Schemes|BCMS20]].
