---
type: reduction
status: draft
title: LWE with polynomial ratio ⇒ SNARG for P
aliases: []
id: red-polynomial-ratio-lwe-to-snarg-for-p-cjj21
kind: implication
hypotheses: [polynomial-ratio-lwe]
conclusion: snarg-for-p
class: unstated
model: crs
source:
  - "[[CJJ21 - SNARGs for P from LWE|CJJ21]]"
via:
  - "[[fiat-shamir-heuristic|Fiat–Shamir]]"
security-loss: "polynomial"
rationale:
  security-loss: "CJJ21 assume LWE hard only against polynomial-time adversaries, so the soundness reduction runs in polynomial time with polynomially related advantage."
  formal: "The Lean proves completeness and soundness of CJJ21's RAM delegation for $T = 2^L$ steps, built from Merkle trees, GSW-tree commitments with LWE errors bounded by $B_0$ and $4d(n'+1)km B_0 < 2^k$, and the $L$-level recursive index BARG: the soundness error of every prover is at most LWE advantages and collision advantages of fixed reductions, plus correlation-intractability errors for the PCPs' bad relations, plus the GSW leftover-hash terms: writing $\\delta = N\\sqrt{2^{N-m}}$ with $N = (n'+1)k$, each key switch costs $\\delta$ (and two LWE advantages) per GSW tree level, hence $d\\delta$ per switched commitment key, and there are $O(TL)$ key switches before the tree hybrids are expanded; the noise condition gives perfect extraction but does not control the leftover-hash terms, which are small only when $m$ exceeds $N$ by enough; the correlation-intractable hash is a hypothesis rather than built from LWE, and the verifier's cost is given as a structural count (one hash call and one PCP query generation per level) rather than a running-time bound."
formal:
  - theorem: CityCJJ.snargp_sound
    prove2me: 6b3e5e13-f9d9-56c1-899f-ff53636e1ae8
    covers: part
  - theorem: CityCJJ.snargp_complete
    prove2me: 618182ab-ad86-5996-905a-0366e79cc329
  - theorem: CityCJJ.snargp_cost
    prove2me: 588553cd-d569-5873-8f1a-6cd6e0a06698
  - theorem: CityCJJ.rdel_sound
    prove2me: 452ab4d0-6214-5b1f-a661-84cad7554592
  - theorem: CityCJJ.rdel_complete
    prove2me: c232fc68-0ad6-50b3-a2e6-de445071f5e4
  - theorem: CityCJJ.ns_nosig
    prove2me: 9637cd41-c0aa-5926-8abd-dec4b5b3897f
  - theorem: CityCJJ.ns_extErr
    prove2me: 93ccb429-d078-5a42-88fc-d2adb70c5708
  - theorem: CityCJJ.ns_keyInd
    prove2me: 04bb8a79-2f8e-54bd-b251-f750885ad9e8
  - theorem: CityCJJ.ns_complete
    prove2me: 04c961dd-cf9d-5d76-9892-c477e1f564a6
  - theorem: CityCJJ.merkle_rd
    prove2me: 06fa57f2-5e21-517c-bc9a-562022c0fd16
  - theorem: CityCJJ.merkle_wr
    prove2me: 80674e2a-5481-58d0-a7d3-a06357fa4691
  - theorem: CityCJJ.merkle_complete
    prove2me: bb9815a1-340a-5173-9374-67f828d9894a
---

# LWE with polynomial ratio ⇒ SNARG for P

## Statement

If [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE with polynomial modulus-to-noise ratio]] is hard for polynomial-time adversaries, every deterministic computation of $T$ steps has a publicly verifiable [[succinct-argument#snargs-for-p|SNARG]] in the common random string model with adaptive soundness: the common random string and the proof have size $\poly(\secpar, \log T)$, and verification takes time polylogarithmic in $T$ — [[CJJ21 - SNARGs for P from LWE|CJJ21]]. The SNARG is complete by construction, up to a negligible error over the coins of the setup and of the prover — standard. The construction goes through the first [[batch-argument|non-interactive batch argument for NP]] from LWE alone ([[polynomial-ratio-lwe-to-barg-for-np-cjj21|LWE with polynomial ratio ⇒ BARG for NP]]), obtained by instantiating the [[fiat-shamir-heuristic|Fiat–Shamir transform]] with correlation-intractable hashing — [[CJJ21 - SNARGs for P from LWE|CJJ21]].

## Notes

- Earlier SNARGs from standard assumptions covered only bounded-depth computations and needed sub-exponential hardness of LWE — [[JKKZ21 - SNARGs for bounded depth computations and PPAD hardness from sub-exponential LWE|JKKZ21]].
- A publicly verifiable, completely non-interactive delegation scheme for all polynomial-time computations in the CRS model follows from an efficiently falsifiable decisional assumption on groups with bilinear maps, by first building a scheme with a CRS polynomial in the running time, following Paneth and Rothblum, and then bootstrapping it to a short CRS — [[KPY19 - How to delegate computations publicly|KPY19]].
- From $k$-Lin or subgroup decision in pairing groups, publicly verifiable non-interactive delegation for RAM programs has a CRS sublinear in the running time — [[WW22 - Batch Arguments for NP and More from Standard Bilinear Group Assumptions|WW22]].
