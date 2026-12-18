---
type: reference
status: draft
title: "Ant26b"
source: https://github.com/anthropics/formal-math/blob/main/lattices/papers/02-search-svp-to-sis-and-lwe.pdf
authors: Anthropic
venue: preprint
published: 2026
aliases:
  - Ant26b
bibtex: |
  @misc{Ant26b,
    author       = {{Anthropic}},
    title        = {Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP},
    howpublished = {Manuscript, November 2026, version of 1 December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/formal-math/blob/main/lattices/papers/02-search-svp-to-sis-and-lwe.pdf},
  }
---

# [Ant26b] Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP

**Authors:** Anthropic | **Venue:** preprint | [Source](https://github.com/anthropics/formal-math/blob/main/lattices/papers/02-search-svp-to-sis-and-lwe.pdf)

## Abstract

The worst-case to average-case reductions of Ajtai to the short integer solution problem (SIS) and of Regev to learning with errors (LWE) are extended to Gaussian widths below the smoothing parameter. The search versions of the shortest and closest vector problems (SVP, CVP) in ranks $n$ and $n - 1$, respectively, within a factor $\tilde{O}(\beta\sqrt{n})$, reduce classically to SIS with $n$ rows, norm bound $\beta \le \poly(n)$ and modulus $q \ge \tilde{O}(\beta\sqrt{n})$. Search SVP within $\tilde{O}(n/\alpha)$ reduces quantumly to search and decision LWE in dimension $n$ with noise rate $\alpha$ and $\alpha q \ge 2\sqrt{n}$, the parameters of Regev's theorem. This answers a question of Lyubashevsky and Micciancio for SIS-based primitives and, quantumly, for encryption; reductions from approximate search SVP were known for special lattices, such as those with $\lambda_2 \ge \poly(n)\,\lambda_1$. For encryption based on search CVP, see the companion paper A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates.

In rank $n$, search SVP within $\tilde{O}(n^{3/2})\gamma^2$ reduces classically to the shortest independent vectors problem (SIVP) within $\gamma$ in rank $n$, and search SVP within $\tilde{O}(n^{3/2})\gamma$ quantumly to its decision version GapSVP within $\gamma \le n^c$ in rank $O_c(n)$. SIVP within $O(\sqrt{n}\,g)$ and search SVP within $\tilde{O}(n^{3/2})g^2$ reduce classically to Hermite-SVP within $g$ on random integer lattices of rank $n$. Numbers of columns and samples are polynomial, success probabilities and advantages inverse polynomial, and quantum reductions receive the given algorithm as a circuit.

# Notes

Unrefereed; see [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] for the provenance of the four papers and their Lean formalization. The reductions here are not yet pages under `content/Reductions/`.
