---
type: reference
status: draft
title: "Ant26d"
source: https://github.com/anthropics/formal-math/blob/main/lattices/papers/04-pke-from-gapsvp-classical.pdf
authors: Anthropic
venue: preprint
published: 2026
aliases:
  - Ant26d
bibtex: |
  @misc{Ant26d,
    author       = {{Anthropic}},
    title        = {Public-key encryption from GapSVP within quasi-linear factors, classically: an adaptive reduction to decision LWE in dimension kn with exponential modulus},
    howpublished = {Manuscript, November 2026, version of 1 December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/formal-math/blob/main/lattices/papers/04-pke-from-gapsvp-classical.pdf},
  }
---

# [Ant26d] Public-key encryption from GapSVP within quasi-linear factors, classically: an adaptive reduction to decision LWE in dimension kn with exponential modulus

**Authors:** Anthropic | **Venue:** preprint | [Source](https://github.com/anthropics/formal-math/blob/main/lattices/papers/04-pke-from-gapsvp-classical.pdf)

## Abstract

We give two classical reductions from GapSVP in rank $n$ to decision LWE in dimension $kn$, $k \le n^{O(1)}$, with noise rate $\alpha \ge n^{-O(1)}$ and modulus $q \ge 2^{n/2}/\alpha$, for the approximation factor $\tilde{O}(k\,n\,\alpha^{-1/k})$ in place of $\tilde{O}(n/\alpha)$; the case $k = 1$ is due to Peikert for search LWE and to Peikert, Regev and Stephens-Davidowitz for decision LWE with an arbitrary modulus. Our reductions run in time $n^{O(k)}$ and $n^{O(1)}(\log n)^{O(k)}$, times a polynomial in the input length. Consequently, Regev's encryption scheme with modulus $2^n$ in dimension $kn$, with suitable parameters and negligible decryption error, is IND-CPA secure against classical probabilistic polynomial-time algorithms, unless such an algorithm solves GapSVP in infinitely many ranks $n$ within $n^{1+1/k+o(1)}$ for fixed $k$, or within $n(\log n)^{3/2+\delta}$ for $\delta > 0$ and suitable $k = \Theta(\log n/\log\log n)$. For public-key encryption, published polynomial-time reductions from GapSVP achieve the factors $\tilde{O}(n^2)$ classically and $\tilde{O}(n^{1.5})$ quantumly; finding reductions to LWE with smaller factors is part of an open problem stated by Bennett. Combined with the reductions of Brakerski, Langlois, Peikert, Regev and Stehlé, the second reduction shows that, for $c, \delta > 0$, decision LWE in a suitable dimension $n' = \Theta(n^2\log n/\log\log n)$, with efficiently computable noise rate $n^{-c} \le \beta < 1$ and modulus $2\sqrt{n n'}/\beta \le q \le 2^{n'}$, including polynomial moduli, is classically at least as hard as GapSVP in rank $n$ within $n(\log n)^{3/2+\delta}$. The first reduction also applies, within $\tilde{O}(k\,n\,\alpha^{-1/k})$, to the gap problem for the minimum of $\det(U)^{1/\operatorname{rk} U}$ over sublattices $U \ne 0$ of a lattice.

# Notes

Unrefereed; see [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] for the provenance of the four papers and their Lean formalization. The title on the title page reads "within $\tilde{O}(n)$"; the reductions are not yet pages under `content/Reductions/`.
