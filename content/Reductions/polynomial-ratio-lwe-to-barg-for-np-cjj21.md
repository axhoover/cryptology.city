---
type: reduction
status: draft
title: LWE with polynomial ratio ⇒ BARG for NP
aliases: []
id: red-polynomial-ratio-lwe-to-barg-for-np-cjj21
kind: implication
hypotheses: [polynomial-ratio-lwe]
conclusion: barg-for-np
class: unstated
model: crs
source:
  - "[[CJJ21 - SNARGs for P from LWE|CJJ21]]"
via:
  - "[[fiat-shamir-heuristic|Fiat–Shamir]]"
security-loss: ""
rationale:
  formal: "The Lean proves semi-adaptive somewhere soundness, completeness and CRS indistinguishability of the BARG for NP obtained from CJJ21's $\\log k$-level recursive index BARG and somewhere extractable commitments, with GSW-tree commitments whose key indistinguishability is bounded by a sum over the $d$ GSW tree levels of $2\\Adv^{\\mathrm{lwe}}$ of a fixed reduction plus the leftover-hash term $\\delta = N\\sqrt{2^{N-m}}$, $N = (n'+1)k$, so each key switch in the recursion costs $d\\delta$ plus LWE advantages, and whose extraction is perfect under a noise bound, so soundness reduces to correlation-intractability errors alone; the correlation-intractable hash is a hypothesis rather than built from LWE, and proof size is not formalized."
formal:
  - theorem: CityCJJ.np_sound
    prove2me: 2fc95eef-2017-502d-b606-407c9896c1a9
    covers: part
  - theorem: CityCJJ.np_complete
    prove2me: bfd84a82-9162-5467-aea7-7fa91e9ec198
  - theorem: CityCJJ.np_crsInd
    prove2me: c4875b3c-027a-5f84-a4f7-7be4e5383ab0
  - theorem: CityCJJ.tower_sound
    prove2me: 04e11ea3-1849-5181-8cb1-0b35d73f683b
  - theorem: CityCJJ.tower_complete
    prove2me: 2209363c-a028-5a7c-bd02-b1eb18a6b471
  - theorem: CityCJJ.tower_crsInd
    prove2me: 853eaab9-67f2-5daa-b103-c12f31b87a17
  - theorem: CityCJJ.tower_ss_gsw
    prove2me: d4a42ac9-d0ed-55d5-a053-7f199bf32f0e
  - theorem: CityCJJ.tower_crs_gsw
    prove2me: c1c6cb7a-5461-55e0-a656-8c9b0e234867
  - theorem: CityCJJ.tower_cost
    prove2me: 2d0374b7-d4c7-508c-b6b8-b092f05b0c06
  - theorem: CityCJJ.step_sound
    prove2me: 7b972fbb-64d5-5a9a-aea6-7fc1bb5e4550
  - theorem: CityCJJ.step_complete
    prove2me: 8660ba07-2f2f-5baf-8f8f-981dbe60afba
  - theorem: CityCJJ.step_crsInd
    prove2me: 994340e6-8960-587a-b768-faa6d4cb0666
  - theorem: CityCJJ.gsw_good
    prove2me: 805b83dc-0156-5a31-a981-3007f57c0569
  - theorem: CityCJJ.gsw_keyInd
    prove2me: 041b1b5a-ecad-56f0-90f4-12a59f9dff91
  - theorem: CityCJJ.gsw_keyInd_lwe
    prove2me: 10ac387b-10f8-54ea-a47d-5de7e300c41f
  - theorem: CityCJJ.gsw_complete
    prove2me: 8868e3e2-992b-577f-bfe3-4bf1312ff56d
  - theorem: CityCJJ.block_extErr
    prove2me: 2a9c98f4-098a-5daf-bbf8-a6303bace8f8
  - theorem: CityCJJ.block_complete
    prove2me: eee73458-538a-5229-a15c-ebc2179f86a2
---

# LWE with polynomial ratio ⇒ BARG for NP

## Statement

If [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE with polynomial modulus-to-noise ratio]] is hard for polynomial-time adversaries, $\classNP$ has a [[batch-argument|non-interactive batch argument]] in the CRS model: $k$ statements $x_1, \ldots, x_k$ of satisfiability for one circuit $C$ have a single proof of size $\poly(\secpar, |C|, \log k)$, sound against efficient provers for statements fixed before the CRS is sampled — [[CJJ21 - SNARGs for P from LWE|CJJ21]]. The BARG is complete by construction, up to a negligible error over the coins of the setup and of the prover — standard. It is the first BARG for $\classNP$ from LWE alone; it is somewhere extractable, and it is obtained by instantiating the [[fiat-shamir-heuristic|Fiat–Shamir transform]] with correlation-intractable hashing for an interactive batch argument — [[CJJ21 - SNARGs for P from LWE|CJJ21]].

## Notes

- The BARG is the main ingredient of the SNARG for deterministic computations in the same paper ([[polynomial-ratio-lwe-to-snarg-for-p-cjj21|LWE with polynomial ratio ⇒ SNARG for P]]) — [[CJJ21 - SNARGs for P from LWE|CJJ21]].
