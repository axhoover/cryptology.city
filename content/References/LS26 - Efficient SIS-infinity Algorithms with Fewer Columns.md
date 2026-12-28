---
type: reference
status: stub
title: "LS26"
source: https://eprint.iacr.org/2026/3348
authors: Tianren Liu, Jiawei Sun
venue: ePrint 2026
published: 2026-12-13
aliases:
  - LS26
bibtex: |
  @misc{LS26,
    author       = {Tianren Liu and Jiawei Sun},
    title        = {Efficient {SIS}$^\infty$ Algorithms with Fewer Columns},
    howpublished = {Cryptology ePrint Archive, Paper 2026/3348},
    year         = {2026},
    url          = {https://eprint.iacr.org/2026/3348}
  }
---

# [LS26] Efficient SIS$^\infty$ Algorithms with Fewer Columns

**Authors:** Tianren Liu, Jiawei Sun | **Venue:** ePrint 2026 | [Source](https://eprint.iacr.org/2026/3348)

## Abstract

We study $\ell_\infty$ short integer solution (SIS) problem $\mathrm{SIS}^\infty_{n,m,q,\beta}$. Recently, there has been a sequence of progress on efficient SIS$^\infty$ algorithms in quantum (Chen-Liu-Zhandry EUROCRYPT '22) and classical (Kothari-O'Donnell-Wu STOC '26) settings. Their algorithms require $m = O_q(n^{q/2\beta})$ column vectors.

We present efficient classical deterministic algorithms for SIS$^\infty$ and its variants, which require fewer columns.

- For the worst-case SIS$^\infty$ problem and a prime modulus, our algorithm requires $m = 1+n(n\log q)^{\lceil\log(q/2\beta)\rceil}$ column vectors.
- For the worst-case subset zero-sum problem and a prime modulus, our algorithm requires $m = 1+n(n\log q)^{\lceil\log q \rceil}$ column vectors.
- For the average-case ISIS$^\infty$ problem, our algorithm requires $m = 4n(n\log q)^{\lceil\log(q/2\beta)\rceil}$ column vectors.
- For the average-case subset sum problem, our algorithm requires $m = 4n(n\log q)^{\lceil\log q \rceil}$ column vectors.

A key ingredient of our new algorithm is a novel definition of _total inhomogeneous SIS$^\infty$_. It is a variant of ISIS that guarantees solvability.
