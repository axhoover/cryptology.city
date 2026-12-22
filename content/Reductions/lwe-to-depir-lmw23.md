---
type: reduction
status: draft
title: "Ring-LWE with quasi-polynomial factors ⇒ Unkeyed DEPIR"
aliases: []
id: red-lwe-to-depir-lmw23
kind: implication
hypotheses: [ring-lwe-quasi-polynomial-approximation]
conclusion: unkeyed-depir
class: unstated
model: standard
source:
  - "[[LMW23 - Doubly Efficient Private Information Retrieval and Fully Homomorphic RAM Computation from Ring LWE|LMW23]]"
security-loss: ""
rationale:
  class: "The conclusion carries an efficiency requirement, sublinear server time after preprocessing, that lies outside the RTV04 axes."
  formal: "Proved end to end, with the Brakerski–Vaikuntanathan scheme over $\\ZZ_q[Z]/(Z^n + 1)$ and a two-round Kedlaya–Umans preprocessing data structure, in a cell-probe model that counts cells, cell contents and probes but not running time: for every $\\varepsilon > 0$ there are constants $C, N_0$ such that every $N \\ge N_0$ has parameters $d$ (prime), $m$ and $D$, with $d, D \\le C \\log^C N$, for which, for every $n \\ge 1$, every $q$ coprime to $d$ with $2d^{m+1}(dn(\\beta + 1))^D < q$ and $n + \\log q \\le N$, and every $\\beta$-bounded error distribution, the DEPIR is perfectly correct, stores at most $C N^{1+\\varepsilon} L^C$ cells, each holding a number at most $C \\log^C N$, reads at most $C L^C$ cells per query, sends queries of $mDn\\log q \\le C L^C$ bits, with $L = n + \\log q + \\log N$, and has $k$-query advantage at most $k$ times the sum of two Ring-LWE advantages of fixed reductions; such a $q$ exists whenever $2n \\le N$ and $\\beta \\le N$. Preprocessing and query running times, and the step from these Ring-LWE advantages to hardness with quasi-polynomial approximation factors, are not formalized."
formal:
  - theorem: CityDEPIR.depir_asymptotic
    prove2me: 7c86d4a7-ee58-5e99-a759-610a294a2f81
    covers: part
  - theorem: CityDEPIR.depir_concrete
    prove2me: 2e2a14f2-efbf-562c-a653-281cba12226d
  - theorem: CityDEPIR.params
    prove2me: 4a07f55a-f8e2-53d2-b723-c8d2c303f073
  - theorem: CityDEPIR.lmwDS_correct
    prove2me: 4d2b4f3b-68b9-53fa-b42c-d82546da6871
  - theorem: CityDEPIR.lmwDS_local
    prove2me: d46540b2-a72a-536b-97b5-2a66bec5433e
  - theorem: CityDEPIR.lmwDS_cost
    prove2me: 0541b4ef-f998-5518-93c7-36d91c5c4429
  - theorem: CityDEPIR.kuZ_eval
    prove2me: fa590ea1-2dc5-5082-8e6e-96d82ee43cef
  - theorem: CityDEPIR.kuZ_local
    prove2me: 0d5138e6-21e3-579e-9284-54bc69b98bf4
  - theorem: CityDEPIR.kuExt_eval
    prove2me: 96559faf-5499-5756-8841-7e721a1b4207
  - theorem: CityDEPIR.kuExt_correct
    prove2me: d0fdd5f5-69d4-5115-9938-b42cdf9f02e6
  - theorem: CityDEPIR.toPolyPrep_correct
    prove2me: 7022d16b-ee75-5fb8-923b-414a14a98056
  - theorem: CityDEPIR.rlwe_scaled
    prove2me: 681adcbf-f067-5e08-8183-ddabe6b2679a
  - theorem: CityLMW.depir_rlwe
    prove2me: 1f0c350b-125e-5fd0-9dd0-93ea1b0381bc
  - theorem: CityLMW.depir_main
    prove2me: c08362b9-bb39-5c32-af2c-9de0d714000b
  - theorem: CityLMW.depir_correct
    prove2me: dcc25985-51e7-571a-8ed8-c242c37f5281
  - theorem: CityLMW.depir_secure
    prove2me: 722176ec-eb48-5eaa-af28-c9fb30dcd26e
  - theorem: CityLMW.depir_hybrid
    prove2me: 9a3f48d7-b613-5a4e-afb3-00c29ff82bb2
  - theorem: CityLMW.bv_correct
    prove2me: 26692cd3-022f-50bb-a0e0-db959a0a7c10
  - theorem: CityLMW.bv_secure
    prove2me: e3cd7570-6ffe-5aae-8d36-2a1cd8670625
  - theorem: CityLMW.interp_spec
    prove2me: fa636159-6211-5024-8474-385896838df2
  - theorem: CityLMW.to_poly
    prove2me: eb11c04a-c64a-57af-ba8f-888e69690625
  - theorem: CityLMW.option_a
    prove2me: 03b0b51e-5964-5650-8f3e-3ce786d52ab3
  - theorem: CityLMW.negacyclic_norm
    prove2me: 6587b57d-bd80-5926-8590-22cf2aaa0192
---

# Ring-LWE with quasi-polynomial factors ⇒ Unkeyed DEPIR

## Statement

If [[learning-with-errors#ring-lwe-with-quasi-polynomial-approximation-factors|Ring-LWE with quasi-polynomial approximation factors]] is hard, then for every constant $\varepsilon > 0$ there is an [[doubly-efficient-pir#unkeyed-depir|unkeyed DEPIR]] in which the server deterministically preprocesses a database of size $N$ in time and space $O(N^{1+\varepsilon}) \cdot \poly(\secpar, \log N)$, after which each query has query time and communication $\poly(\secpar, \log N)$, and is perfectly correct (Definition 4.1, Theorem 4.4) — [[LMW23 - Doubly Efficient Private Information Retrieval and Fully Homomorphic RAM Computation from Ring LWE|LMW23]].

## Notes

- Under Ring-LWE with sub-sub-exponential approximation factors, preprocessing time and storage drop to $N^{1+o(1)} \cdot \poly(\secpar)$ at query cost $N^{o(1)} \cdot \poly(\secpar)$ (Theorem 4.4), and an updatable variant updates the preprocessed database in time $O(N^{\varepsilon})$ — [[LMW23 - Doubly Efficient Private Information Retrieval and Fully Homomorphic RAM Computation from Ring LWE|LMW23]].

- On top of this DEPIR, LMW23 construct fully homomorphic encryption for RAM programs under Ring-LWE with circular security, with homomorphic evaluation time $T^{1+\varepsilon} \cdot \polylog(|x| + |y|)$ for a RAM program of worst-case run-time $T$ on client input $x$ and preprocessed server input $y$ — [[LMW23 - Doubly Efficient Private Information Retrieval and Fully Homomorphic RAM Computation from Ring LWE|LMW23]].
