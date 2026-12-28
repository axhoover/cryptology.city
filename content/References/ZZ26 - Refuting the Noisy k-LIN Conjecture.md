---
type: reference
status: stub
title: "ZZ26"
source: https://eprint.iacr.org/2026/3564
authors: Zihan Zhang, Jiaqing Zhu
venue: ePrint 2026
published: 2026-12-23
aliases:
  - ZZ26
bibtex: |
  @misc{ZZ26,
    author       = {Zihan Zhang and Jiaqing Zhu},
    title        = {Refuting the Noisy k-LIN Conjecture},
    howpublished = {Cryptology ePrint Archive, Paper 2026/3564},
    year         = {2026},
    url          = {https://eprint.iacr.org/2026/3564}
  }
---

# [ZZ26] Refuting the Noisy k-LIN Conjecture

**Authors:** Zihan Zhang, Jiaqing Zhu | **Venue:** ePrint 2026 | [Source](https://eprint.iacr.org/2026/3564)

## Abstract

We refute both the decisional and search noisy $k$-LIN conjectures of Ghosal, Hair, Jain, and Sahai (STOC 2025) over large prime fields. For any fixed $\varepsilon,\delta>0$ and infinitely many $n$, we construct supports with $n$ variables and $n<m=O(n^{1+\delta})$ equations, each involving exactly $k=\Theta(\log n)$ variables. Every set of $t\le n^{\Omega(1)}$ equations involves at least $(1-o(1))kt$ distinct variables. At noise rate $(\log n)^{-1-\varepsilon}$, a deterministic polynomial-time algorithm distinguishes noisy answers from uniform with negligible error for every assignment of nonzero coefficients over $\mathbb F_p$, where $p=n^{\Omega(1)}$. Moreover, under independent uniform nonzero coefficients, we recover the entire secret in deterministic polynomial time with high probability.
