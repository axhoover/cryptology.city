---
type: reduction
status: draft
title: "PSPACE ⊆ IP"
aliases: []
id: red-pspace-to-ip-sha90
kind: inclusion
hypotheses: [pspace]
conclusion: ip
class: free
model: standard
source:
  - "[[Sha90 - IP = PSPACE|Sha90]]"
security-loss: ""
rationale:
  formal: "The Lean proves that every language in PSPACE, TQBF in particular, has a public-coin interactive proof with perfect completeness and soundness error $1/3$ via Shen's protocol, with Mathlib TM2 polynomial-space deciders bridged to complexitylib's multi-tape machines."
formal:
  - theorem: CityIP.pspace_subset_ip
    prove2me: 5f16ae60-f2ff-5c16-8505-49279218b940
    covers: statement
  - theorem: CityIP.tqbf_mem
    prove2me: 93b030da-36c0-5e7a-8542-5cca28557f19
  - theorem: CityIP.tqbf_protocol
    prove2me: 203c0971-6f62-5158-a654-785881975f15
  - theorem: CityIP.shen_sound
    prove2me: cb739e04-776f-55c6-b691-b93c2b902fc6
  - theorem: CityIP.shen_complete
    prove2me: 921a70a3-062a-5f68-8473-027c92f4aac8
  - theorem: CityIP.arith_value
    prove2me: 77e3f0fd-a972-51bb-a2e6-58d3c5ed7ad3
  - theorem: CityIP.polyTime_multitape
    prove2me: 11152bbf-2e89-5cb3-98bb-514a39e03817
---

# PSPACE ⊆ IP

## Statement

[[polynomial-space|PSPACE]] $\subseteq$ [[interactive-proof-systems|IP]]: the $\classPSPACE$-complete language TQBF of true quantified Boolean formulas has an interactive proof — [[Sha90 - IP = PSPACE|Sha90]].

## Sketch

Arithmetize the quantified formula over a large finite field and run a sum-check-style protocol, with degree reduction keeping each univariate polynomial the prover sends of low degree.

## Notes

- The converse [[ip-to-pspace-ccg-94|IP ⊆ PSPACE]] is folklore, so $\classIP = \classPSPACE$ — [[Sha90 - IP = PSPACE|Sha90]].
- The precursor $\classP^{\classsharpP} \subseteq \classIP$, by arithmetization and the sum-check protocol — [[LFKN90 - Algebraic Methods for Interactive Proof Systems|LFKN90]].
