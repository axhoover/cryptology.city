---
type: reference
status: stub
title: "Rot26"
source: https://eprint.iacr.org/2026/3600
authors: Lior Rotem
venue: ePrint 2026
published: 2026-12-23
aliases:
  - Rot26
bibtex: |
  @misc{Rot26,
    author       = {Lior Rotem},
    title        = {SZK = PZK with Expected-Time Simulation},
    howpublished = {Cryptology ePrint Archive, Paper 2026/3600},
    year         = {2026},
    url          = {https://eprint.iacr.org/2026/3600}
  }
---

# [Rot26] SZK = PZK with Expected-Time Simulation

**Authors:** Lior Rotem | **Venue:** ePrint 2026 | [Source](https://eprint.iacr.org/2026/3600)

## Abstract

We prove that statistical and perfect zero knowledge coincide when the simulator is allowed to run in expected polynomial time. Our result is unconditional and settles the three-decade-old $\mathsf{SZK}$ versus $\mathsf{PZK}$ question under the original expected-time convention of Goldwasser, Micali, and Rackoff. Concretely, for every problem in $\mathsf{SZK}$, we construct a public-coin proof system with exponentially small completeness and soundness errors. On yes instances, our black-box simulator never reports failure and exactly reproduces the view of any verifier, even a computationally unbounded one. For every polynomial-time verifier, every fixed moment of the simulator's running time is polynomially bounded on every input. We leave open whether $\mathsf{SZK}=\mathsf{PZK}$ also holds with strict polynomial-time simulation. Our key step is to make the statistically hiding instance-dependent commitments of Ong and Vadhan perfectly hiding. We allow the sender to run in expected polynomial time and honest openings to fail with exponentially small probability. The sender performs an expensive computation on an exponentially small fraction of its random tapes. On yes instances, this correction cancels the residual dependence of the commit transcript on the committed bit for all receivers simultaneously.
