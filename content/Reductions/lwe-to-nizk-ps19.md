---
type: reduction
status: draft
title: "LWE ⇒ NIZK"
aliases: []
id: red-lwe-to-nizk-ps19
kind: implication
hypotheses: [polynomial-ratio-lwe]
conclusion: nizk-for-np
class: unstated
model: crs
source:
  - "[[PS19 - Noninteractive Zero Knowledge for NP from (Plain) Learning With Errors|PS19]]"
via:
  - "[[fiat-shamir-heuristic|Fiat–Shamir]]"
security-loss: ""
rationale:
  formal: "The Lean proves, for the Fiat–Shamir NIZK for directed Hamiltonicity from $t+1$ parallel repetitions of Blum's protocol committing with Regev encryption, hashed by the Peikert–Shiehian hash bootstrapped through GSW, adaptive soundness bounded by statistical terms plus averages of decision-LWE advantages of fixed reductions, and non-adaptive single-theorem zero knowledge bounded by a statistical term plus $2(t+1)(2n^2+1)$ times the decision-LWE advantage of one fixed reduction; explicit parameters make every statistical term at most $2^{-\\secpar}$ with LWE at quasi-polynomial modulus-to-noise ratio $2^{\\Theta(\\log^2(\\secpar+n))}$, not polynomial. Soundness and zero knowledge are both computational, so neither of PS19's two modes is obtained exactly; perfect completeness of the LWE instance is proved too."
formal:
  - theorem: CityE2E.nizk_sound_lwe
    prove2me: a2eb4c1b-ee05-5a29-8b86-0467486412ea
    covers: part
  - theorem: CityE2E.nizk_zk_lwe
    prove2me: 7d60bb20-1710-5dfd-9820-338258a3ada3
  - theorem: CityE2EPar.nizk_params
    prove2me: e8592785-10f8-5511-8b14-c0e6d01e84c0
  - theorem: CityE2E.ps_lwe_ci
    prove2me: f7c71f67-d008-5fec-8de3-a665c674c1c0
  - theorem: CityCIFS.ps_sis_ci
    prove2me: 065fe665-046c-54ba-ae37-5666e58f7d6d
  - theorem: CityCIFS.ps_stat_ci
    prove2me: dd25262d-31f9-56b8-9bf9-eef07f5a5504
  - theorem: CityCIFS.ps_stat_indist
    prove2me: d6332249-fc05-50c9-928f-241acd2a9ebd
  - theorem: CityCIFS.nizk_sound_sis
    prove2me: de284ce0-f51c-550e-a9ef-871ae38abe2c
  - theorem: CityCIFS.nizk_sound
    prove2me: c8782717-74cd-57db-b533-b3e02edd0b91
  - theorem: CityCIFS.nizk_zk
    prove2me: 871d5523-9a7c-53a9-9d0e-ac5d3bb4692e
  - theorem: CityCIFS.boot_ci
    prove2me: 0d99b886-5186-571f-be52-5b91ed5025fe
  - theorem: CityCIFS.fhc_eval
    prove2me: 21308c6e-2437-5f06-8dcf-6834d7ae7e23
  - theorem: CityCIFS.com_hiding
    prove2me: c03d9e68-3048-5740-8b86-fc0d1aad9cd5
  - theorem: CityCIFS.blum_trapdoor
    prove2me: b7787d46-d6c7-5017-8008-0eb0adae4d4d
  - theorem: CityCIFS.blum_hvzk
    prove2me: bc76ce5d-e515-51b1-9a26-deb84ccb51b7
  - theorem: CityCIFS.par_props
    prove2me: 8845a812-ba91-5520-8578-1f1d0c0c3d0e
  - theorem: CityCIFS.par_hvzk
    prove2me: 39f0ff0f-b885-5ab9-8aaa-9ddf5cd04d83
  - theorem: CityCIFS.cpa_hybrid
    prove2me: 9a0ad5bf-70a4-5c11-8f0d-85d0f8ed8b03
  - theorem: CityCIFS.fs_zk
    prove2me: 52f16a75-84cb-5357-92fb-fdf0a2f12281
  - theorem: CityCIFS.nizk_complete
    prove2me: 996585a3-672b-53d4-b2f0-a69b408ca141
  - theorem: CityE2E.nizk_complete_lwe
    prove2me: 53cb2778-50fd-5fd0-ba02-f0e6c57df573
  - theorem: CityCIFS.fs_complete
    prove2me: 3ed83a40-ba6a-5939-9d0f-f7d1e8554ff4
  - theorem: CityCIFS.blum_complete
    prove2me: 45d7e890-16cd-51ce-a9a5-0e4f4d7a2437
  - theorem: CityCIFS.inert_eval
    prove2me: 22438c31-6ada-5a18-8ddf-19d3f5191493
---

# LWE ⇒ NIZK

## Statement

If [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE is hard with polynomial modulus-to-noise ratio]] (plain LWE with small polynomial approximation factors, in the terms of PS19), every language in $\classNP$ has a [[non-interactive-zero-knowledge|NIZK]]. The construction builds from LWE a hash family that is correlation intractable for all circuits of any fixed polynomial size and uses it to instantiate the [[fiat-shamir-heuristic|Fiat–Shamir transform]] soundly. One mode is computationally sound (an argument) and statistically zero-knowledge in the common random string model; the other is statistically sound (a proof) and computationally zero-knowledge in the common reference string model — [[PS19 - Noninteractive Zero Knowledge for NP from (Plain) Learning With Errors|PS19]].

## Sketch

Apply Fiat–Shamir to a parallel-repeated commit-and-open $\Sigma$-protocol for an $\classNP$-complete language. With a trapdoor for the commitments, the unique challenge on which a cheating prover could answer is an efficiently computable function of the first message, so a hash family that is correlation intractable for such functions makes the transform sound. PS19 build such families from LWE, from a correlation-intractable hash for log-depth functions and a bootstrapping step that uses leveled FHE — [[PS19 - Noninteractive Zero Knowledge for NP from (Plain) Learning With Errors|PS19]].

## Notes

- The earlier instantiation of the same approach needed circular-secure FHE ([[circular-secure-fhe-to-nizk-argument-for-np-cch19|Circular-secure FHE ⇒ NIZK argument for NP]]) or almost-optimal hardness of search LWE — [[CCH+19 - Fiat-Shamir from practice to theory|CCH+19]].
