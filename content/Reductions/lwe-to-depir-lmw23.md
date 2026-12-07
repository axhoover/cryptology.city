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
  formal: "Proved with explicit parameters and no running times. For prime $d$, $N \\le d^m$, an algebraic somewhat homomorphic encryption scheme correct for $d^m$ terms and total degree $D > m(d-1)$, and a correct preprocessing scheme for polynomial evaluation reading at most $t$ cells, the DEPIR of Algorithm 4.3 is perfectly correct, each answer depends on at most $t$ cells, and the $k$-query advantage of an adaptive adversary equals $k$ times the CPA advantage of a fixed reduction. With the Brakerski–Vaikuntanathan scheme over $\\ZZ_q[Z]/(Z^n + 1)$, a $\\beta$-bounded error distribution and $2 d^{m+1} (dn(\\beta+1))^D < q$, the advantage is at most $k$ times the sum of two Ring-LWE advantages. The preprocessing data structure and the bounds on preprocessing and query time are not formalized."
formal:
  - theorem: CityLMW.depir_rlwe
    prove2me: 1f0c350b-125e-5fd0-9dd0-93ea1b0381bc
    covers: part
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
