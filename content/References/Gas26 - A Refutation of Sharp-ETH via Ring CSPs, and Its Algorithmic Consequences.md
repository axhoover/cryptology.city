---
type: reference
status: stub
title: "Gas26"
source: https://arxiv.org/abs/2612.34699
authors: Serge Gaspers
venue: arXiv 2026
published: 2026-12-21
aliases:
  - Gas26
bibtex: |
  @misc{Gas26,
    author       = {Serge Gaspers},
    title        = {A Refutation of \#ETH via Ring CSPs, and Its Algorithmic Consequences},
    howpublished = {arXiv:2612.34699},
    year         = {2026},
    url          = {https://arxiv.org/abs/2612.34699}
  }
---

# [Gas26] A Refutation of #ETH via Ring CSPs, and Its Algorithmic Consequences

**Authors:** Serge Gaspers | **Venue:** arXiv 2026 | [Source](https://arxiv.org/abs/2612.34699)

## Abstract

We generalize recent subexponential-time algorithms for #$k$-SAT to Ring CSPs. We start with a short proof that refutes #ETH, then recover the running times of the original algorithms, and analyse the consequences for simplicity and generality. A Ring CSP gives every constraint a function into a commutative ring, and its partition function sums their product over all assignments. Our fastest algorithm computes the partition function of an instance whose constraint widths (logarithms of their numbers of assignments) are at most $B$ and sum to $L$ using $2^{O(L/\sqrt{\log(2+L/B)})}$ operations in polynomial space, with a division-free decomposition of the crossing test. This decomposition also writes the product of two sums of $N$ squares as a sum of $N^{\sqrt2+o(1)}$ products of two bilinear forms with integer coefficients, an identity that holds over every commutative ring. A toolkit of reductions to Ring CSPs, often simpler than to CNF formulas, computes the chromatic number in time subexponential in the number of edges. For integer weights, we give deterministic algorithms whose running times are polynomial in the largest weight: for Weighted $k$-Set Cover, in the running time previously known without weights; for TSP on digraphs of any density, in time subexponential in the number of vertices; and for Maximum-Weight $d$-Set Packing, in time subexponential in the solution size and in polynomial space, partially answering an open question of Kundu, Panolan, Saurabh and Zehavi. Finally, we compute the amplitudes of quantum circuits with $m$ gates, each acting on a bounded number of qubits, exactly for gate entries in a fixed number field, and within any additive error $\varepsilon$ for gates of operator norm at most 1 with efficiently approximable entries, in time $2^{O(m/\sqrt{\log m})}$ times a polynomial in the input size and $\log(1/\varepsilon)$.
