---
type: reference
status: draft
title: "Ant26"
source: https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf
authors: Anthropic
venue: preprint
published: 2026
aliases:
  - Ant26
bibtex: |
  @misc{Ant26,
    author       = {{Anthropic}},
    title        = {Galactic quasi-polynomial quantum algorithms for integral and module lattices},
    howpublished = {Manuscript, November 2026, version of 1 December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf},
  }
---

# [Ant26] Galactic quasi-polynomial quantum algorithms for integral and module lattices

**Authors:** Anthropic | **Venue:** preprint | [Source](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

## Abstract

We give quasi-polynomial-time quantum algorithms for several lattice problems. The main tool samples discrete Gaussians, at widths down to $O(\sqrt{m})$, on the dual of any integral lattice of rank $m$. With this sampler and the method behind it we find an orthonormal basis of any rotation of $\ZZ^m$, decompose lattices into indecomposable orthogonal summands, and approximate shortest vectors in ideals of cyclotomic fields within polynomial factors.

For module lattices of polylogarithmic rank over power-of-two cyclotomic rings, we approximate SVP, SIVP and CVP within a factor linear in the dimension. In this setting we also solve random instances of search Module-LWE with short secret and error, for suitable moduli of polynomial size, and for NTRU lattices modulo $q$ with a key of norm below $\sqrt{q}$ we find the densest rank-one submodule, which contains the key.

The algorithms are galactic: the bounds on their running times are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA.

# Notes

The manuscript is unrefereed, and its results were found by a model, not by human authors. It is the first of four lattice papers released together; the others give reductions rather than algorithms — [[Ant26b - Approximate Search SVP Reduces to SIS and SIVP and, Quantumly, to LWE and GapSVP|Ant26b]], [[Ant26c - A Converse of the Dual Attack, and a Quantum Equivalence of SIVP and LWE at Small Noise Rates|Ant26c]], [[Ant26d - Public-Key Encryption from GapSVP within Quasi-Linear Factors, Classically|Ant26d]].

The main theorems of the four papers, 132 statements, are machine-checked in Lean 4 in the [same repository](https://github.com/anthropics/formal-math/tree/main/lattices), together with 190 further statements and the cited results their proofs use; algorithms are programs of a quantum word RAM and time is its number of steps, so some Lean bounds differ from the printed ones by logarithmic factors (`docs/departures.md` lists the differences). The formalization was written by AI models and is not on [prove2.me](https://prove2.me), so the pages citing it carry no `formal` entry.

Theorem and section numbers cited on the wiki are those of the version of 1 December 2026. Hypothesis (Sampler), assumed by Theorems A to D, is the Gaussian sampler of Corollary 1.5.
