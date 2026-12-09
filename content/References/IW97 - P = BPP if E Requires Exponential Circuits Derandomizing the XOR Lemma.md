---
type: reference
status: stub
title: "IW97"
source: https://doi.org/10.1145/258533.258590
authors: Russell Impagliazzo, Avi Wigderson
venue: STOC 1997
published: 1997
aliases:
  - IW97
cryptobib_key: STOC:ImpWig97
---

# [IW97] P = BPP if E Requires Exponential Circuits: Derandomizing the XOR Lemma

**Authors:** Russell Impagliazzo, Avi Wigderson | **Venue:** STOC 1997 | [Source](https://doi.org/10.1145/258533.258590)

## Abstract

TODO — abstract of the STOC 1997 version (DOI-only); the preliminary version's abstract is under Notes.

# Notes

- The authors' preliminary version, "P=BPP unless E has sub-exponential circuits: Derandomizing the XOR Lemma (Preliminary Version)", dated November 9, 1996, is at https://cseweb.ucsd.edu/~russell/iw1.ps. Its Theorem 2.4: if there is a Boolean function $f \in \mathbf{E} = \mathbf{DTIME}(2^{O(n)})$ with $S(f_n) = 2^{\Omega(n)}$, then $\classBPP = \classP$, where $f_n$ is the restriction of $f$ to $n$-bit strings and $S(f_n)$, its worst-case circuit complexity, is the minimum number of gates of a circuit computing $f_n$ on every input (Definition 2.1).
- Abstract of the preliminary version, verbatim; the STOC 1997 abstract may differ:

  > Yao showed that the XOR of independent random instances of a somewhat hard Boolean function becomes almost completely unpredictable. In this paper we show that, in non-uniform settings, total independence is not necessary for this result to hold. We give a pseudo-random generator which produces $n$ instances of the function for which the analog of the XOR lemma holds. This is the first derandomization of a “direct product” result. Our generator is a combination of two known ones - the random walks on expander graphs of [1, 9, 19] and the nearly disjoint subsets generator of [23]. The quality of the generator is proved via a new proof of the XOR lemma, which might also be useful for other direct product results.
  >
  > Combining our generator with the approach of [25, 6] and the generator of [16] gives substantially improved results for hardness vs. randomness trade-offs. In particular, we show that if any problem in $E = DTIME(2^{O(n)})$ has circuit complexity $2^{\Omega(n)}$, then $P = BPP$.
