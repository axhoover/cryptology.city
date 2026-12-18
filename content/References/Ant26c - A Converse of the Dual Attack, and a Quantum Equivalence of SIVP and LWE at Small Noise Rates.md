---
type: reference
status: draft
title: "Ant26c"
source: https://github.com/anthropics/formal-math/blob/main/lattices/papers/03-converse-of-the-dual-attack.pdf
authors: Anthropic
venue: preprint
published: 2026
aliases:
  - Ant26c
bibtex: |
  @misc{Ant26c,
    author       = {{Anthropic}},
    title        = {A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates},
    howpublished = {Manuscript, November 2026, version of 1 December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/formal-math/blob/main/lattices/papers/03-converse-of-the-dual-attack.pdf},
  }
---

# [Ant26c] A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates

**Authors:** Anthropic | **Venue:** preprint | [Source](https://github.com/anthropics/formal-math/blob/main/lattices/papers/03-converse-of-the-dual-attack.pdf)

## Abstract

This paper builds on the companion paper Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP. We prove a converse of the dual attack: given a circuit distinguishing Gaussian noise of width $\tau$ modulo a fixed rank-$n$ lattice from uniform, a quantum algorithm finds a nonzero dual vector of norm $\tilde{O}(\sqrt{n})/\tau$ (a dual vector of norm $O(\sqrt{\log n})/\tau$ yields a distinguisher), using the companion paper's version of Regev's quantum step. With the companion paper's reduction from CVP to SIS, this bases the IND-CPA security of Regev's LWE-based cryptosystem, with Regev's parameters, on the worst-case quantum hardness of search CVP within $\tilde{O}(n^{3/2})$; the same conclusion follows from that reduction and adaptations of known reductions from SIS to search LWE and from search to decision LWE. With the companion paper's reduction to random lattices, we reduce SIVP within $\tilde{O}(n^{5/4})\alpha^{-1/2}$, instead of the known $\poly(n)/\alpha$, quantumly to LWE with dimension $k$, noise rate $\alpha$ and power-of-two modulus $q \ge \tilde{O}(n^{5/2})/\alpha$, in ranks $n$ up to about $2k\log q/\log(n^{5/2}/\alpha)$. For every $\epsilon > 0$, if moreover $1/\alpha$ and $\alpha q$ exceed sufficiently large powers of $k$ and $\log q \le \poly(k)$, LWE with sufficiently many samples is quantumly equivalent to SIVP within $2^{(1\pm\epsilon)\vartheta n}$ in all ranks $n = \Theta(k \log q/\log(1/\alpha))$, where $\vartheta = (\log_2(1/\alpha))^2/(4k\log_2 q)$ and $2^\vartheta$ is the root Hermite factor at which the basic dual attack is estimated to succeed.

SIVP in rank $n$ within $O(n\sqrt{\gamma})$ reduces quantumly to search $\mathrm{SVP}_\gamma$ in rank $n + 1$. Using the companion paper's dimension-preserving reduction from SVP within $\tilde{O}(n^{3/2})\gamma^2$ to $\mathrm{SIVP}_\gamma$, we show that no polynomial-time black-box reduction to rank $n + O(1)$ that applies to all $\gamma \in [\poly(n), 2^n]$ lowers the exponent $2$ or $\frac{1}{2}$ of $\gamma$ by a constant, unless $\mathrm{SVP}_{\poly(n)}$ is solvable in quantum time $n^{O(\log n)}$. Numbers of samples are polynomial, success probabilities and advantages inverse polynomial; solvers and distinguishers are circuits without quantum advice.

# Notes

Unrefereed; see [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] for the provenance of the four papers and their Lean formalization. The reductions and the conditional barrier of the last paragraph are not yet pages under `content/Reductions/` and `content/Barriers/`.
