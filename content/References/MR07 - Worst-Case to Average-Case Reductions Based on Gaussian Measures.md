---
type: reference
status: draft
title: "MR07"
source: https://doi.org/10.1137/S0097539705447360
authors: Daniele Micciancio, Oded Regev
venue: SIAM Journal on Computing 2007
published: 2007
aliases:
  - MR07
bibtex: |
  @article{MR07,
    author  = {Daniele Micciancio and Oded Regev},
    title   = {Worst-Case to Average-Case Reductions Based on {G}aussian Measures},
    journal = {SIAM Journal on Computing},
    volume  = {37},
    number  = {1},
    pages   = {267--302},
    year    = {2007},
    doi     = {10.1137/S0097539705447360},
  }
---

# [MR07] Worst-Case to Average-Case Reductions Based on Gaussian Measures

**Authors:** Daniele Micciancio, Oded Regev | **Venue:** SIAM Journal on Computing 2007 | [Source](https://doi.org/10.1137/S0097539705447360)

## Abstract

We show that finding small solutions to random modular linear equations is at least as hard as approximating several lattice problems in the worst case within a factor almost linear in the dimension of the lattice. The lattice problems we consider are the shortest vector problem, the shortest independent vectors problem, the covering radius problem, and the guaranteed distance decoding problem (a variant of the well known closest vector problem). The approximation factor we obtain is $n \log^{O(1)} n$ for all four problems. This greatly improves on all previous work on the subject starting from Ajtai's seminal paper (STOC, 1996), up to the strongest previously known results by Micciancio (SIAM J. on Computing, 2004). Our results also bring us closer to the limit where the problems are no longer known to be in NP intersect coNP.

Our main tools are Gaussian measures on lattices and the high-dimensional Fourier transform. We start by defining a new lattice parameter which determines the amount of Gaussian noise that one has to add to a lattice in order to get close to a uniform distribution. In addition to yielding quantitatively much stronger results, the use of this parameter allows us to simplify many of the complications in previous work.

Our technical contributions are two-fold. First, we show tight connections between this new parameter and existing lattice parameters. One such important connection is between this parameter and the length of the shortest set of linearly independent vectors. Second, we prove that the distribution that one obtains after adding Gaussian noise to the lattice has the following interesting property: the distribution of the noise vector when conditioning on the final value behaves in many respects like the original Gaussian noise vector. In particular, its moments remain essentially unchanged.

# Notes

- The abstract is that of the authors' copy at https://cseweb.ucsd.edu/~daniele/papers/Gaussian.pdf, dated December 27, 2005, which states that an edited version appears in SIAM Journal on Computing 37(1):267–302 (2007) and that a preliminary version appeared in the Proceedings of FOCS 2004; the SIAM abstract may differ.
